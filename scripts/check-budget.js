#!/usr/bin/env node
/**
 * Performance budget checker.
 * Reads dist/ after `npm run build` and validates against performance-budget.json.
 * Exits with code 1 if any threshold is exceeded.
 */

import { readFileSync, readdirSync, statSync } from 'fs'
import { createGzip } from 'zlib'
import { createReadStream } from 'fs'
import { pipeline } from 'stream/promises'
import { Writable } from 'stream'
import { join, extname, basename } from 'path'
import { fileURLToPath } from 'url'
import { dirname } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')
const DIST = join(ROOT, 'dist')
const BUDGET_FILE = join(ROOT, 'performance-budget.json')

const GREEN  = '\x1b[32m'
const RED    = '\x1b[31m'
const YELLOW = '\x1b[33m'
const CYAN   = '\x1b[36m'
const RESET  = '\x1b[0m'
const BOLD   = '\x1b[1m'

function kb(bytes) {
  return (bytes / 1024).toFixed(1) + ' kB'
}

function pass(label, actual, max) {
  console.log(`  ${GREEN}✓${RESET} ${label}: ${kb(actual)} / ${kb(max)}`)
}

function fail(label, actual, max) {
  console.log(`  ${RED}✗${RESET} ${BOLD}${label}: ${kb(actual)} > limit ${kb(max)}${RESET} ${RED}(+${kb(actual - max)} over budget)${RESET}`)
}

async function gzipSize(filePath) {
  let size = 0
  const dest = new Writable({
    write(chunk, _enc, cb) {
      size += chunk.length
      cb()
    },
  })
  await pipeline(createReadStream(filePath), createGzip(), dest)
  return size
}

function getFiles(dir, ext) {
  try {
    return readdirSync(dir)
      .filter((f) => f.endsWith(ext))
      .map((f) => ({ name: f, path: join(dir, f), size: statSync(join(dir, f)).size }))
  } catch {
    return []
  }
}

async function run() {
  const budget = JSON.parse(readFileSync(BUDGET_FILE, 'utf8'))
  const assetsDir = join(DIST, 'assets')

  console.log(`\n${BOLD}${CYAN}Performance Budget Check${RESET}`)
  console.log(`${'─'.repeat(50)}\n`)

  let passed = 0
  let failed = 0

  // ── JS Bundles ──────────────────────────────────────
  console.log(`${BOLD}JS Chunks${RESET}`)
  const jsFiles = getFiles(assetsDir, '.js')

  let initialJsSize = 0
  let initialJsGzip = 0

  for (const file of jsFiles) {
    const chunkName = Object.keys(budget.bundles).find((k) => file.name.startsWith(k))
    if (!chunkName) continue

    const limits = budget.bundles[chunkName]
    const gzip = await gzipSize(file.path)

    const rawOk  = file.size <= limits.maxSize
    const gzipOk = gzip      <= limits.maxGzip

    const label = `${chunkName}.js (raw)`
    rawOk  ? pass(label, file.size, limits.maxSize)           : fail(label, file.size, limits.maxSize)
    const gzipLabel = `${chunkName}.js (gzip)`
    gzipOk ? pass(gzipLabel, gzip, limits.maxGzip)            : fail(gzipLabel, gzip, limits.maxGzip)

    rawOk && gzipOk ? passed += 2 : failed += (rawOk ? 1 : 0) + (gzipOk ? 1 : 0) + (!rawOk ? 1 : 0) + (!gzipOk ? 1 : 0)

    if (chunkName === 'vendor' || chunkName === 'index') {
      initialJsSize += file.size
      initialJsGzip += gzip
    }
  }

  // Initial JS total
  console.log()
  console.log(`${BOLD}Initial JS Total (vendor + index)${RESET}`)
  const totalRawOk  = initialJsSize <= budget.totals.maxInitialJs
  const totalGzipOk = initialJsGzip <= budget.totals.maxInitialJsGzip
  totalRawOk  ? pass('total (raw)',  initialJsSize, budget.totals.maxInitialJs)     : fail('total (raw)',  initialJsSize, budget.totals.maxInitialJs)
  totalGzipOk ? pass('total (gzip)', initialJsGzip, budget.totals.maxInitialJsGzip) : fail('total (gzip)', initialJsGzip, budget.totals.maxInitialJsGzip)
  totalRawOk  ? passed++ : failed++
  totalGzipOk ? passed++ : failed++

  // ── CSS ──────────────────────────────────────────────
  console.log()
  console.log(`${BOLD}CSS${RESET}`)
  const cssFiles = getFiles(assetsDir, '.css')
  const totalCssSize = cssFiles.reduce((s, f) => s + f.size, 0)
  let totalCssGzip = 0
  for (const f of cssFiles) totalCssGzip += await gzipSize(f.path)

  const cssRawOk  = totalCssSize <= budget.css.maxTotalSize
  const cssGzipOk = totalCssGzip <= budget.css.maxTotalGzip
  cssRawOk  ? pass('all CSS (raw)',  totalCssSize, budget.css.maxTotalSize)  : fail('all CSS (raw)',  totalCssSize, budget.css.maxTotalSize)
  cssGzipOk ? pass('all CSS (gzip)', totalCssGzip, budget.css.maxTotalGzip) : fail('all CSS (gzip)', totalCssGzip, budget.css.maxTotalGzip)
  cssRawOk  ? passed++ : failed++
  cssGzipOk ? passed++ : failed++

  // ── Images ───────────────────────────────────────────
  console.log()
  console.log(`${BOLD}Images${RESET}`)
  const imgExtensions = ['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg']
  const imgDirs = [join(DIST, 'images'), join(DIST, 'assets')]

  for (const dir of imgDirs) {
    try {
      const files = readdirSync(dir).filter((f) => imgExtensions.includes(extname(f).toLowerCase()))
      for (const f of files) {
        const filePath = join(dir, f)
        const size = statSync(filePath).size
        const ok = size <= budget.images.maxPerFile
        ok ? pass(f, size, budget.images.maxPerFile) : fail(f, size, budget.images.maxPerFile)
        ok ? passed++ : failed++
      }
    } catch {
      // directory may not exist
    }
  }

  // ── Summary ──────────────────────────────────────────
  console.log()
  console.log('─'.repeat(50))
  if (failed === 0) {
    console.log(`${BOLD}${GREEN}All ${passed} checks passed ✓${RESET}\n`)
    process.exit(0)
  } else {
    console.log(`${BOLD}${RED}${failed} check(s) failed, ${passed} passed${RESET}\n`)
    process.exit(1)
  }
}

run().catch((err) => {
  console.error('Budget check error:', err.message)
  process.exit(1)
})
