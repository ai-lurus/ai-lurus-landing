/**
 * Web Vitals monitoring using native PerformanceObserver.
 * Logs to console in dev; extend sendToAnalytics() for production.
 */

const isDev = import.meta.env.DEV

function sendToAnalytics(metric) {
  if (isDev) {
    console.info(`[Web Vitals] ${metric.name}:`, metric.value.toFixed(2), metric.rating)
  }
  // TODO: replace with your analytics provider in production
  // e.g. gtag('event', metric.name, { value: metric.value })
}

function getRating(name, value) {
  const thresholds = {
    LCP:  [2500, 4000],
    CLS:  [0.1,  0.25],
    INP:  [200,  500],
    FCP:  [1800, 3000],
    TTFB: [800,  1800],
  }
  const [good, poor] = thresholds[name] ?? [Infinity, Infinity]
  if (value <= good) return 'good'
  if (value <= poor) return 'needs-improvement'
  return 'poor'
}

function observe(type, callback) {
  try {
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        callback(entry)
      }
    })
    observer.observe({ type, buffered: true })
    return observer
  } catch {
    // PerformanceObserver not supported — silently skip
  }
}

export function measureWebVitals() {
  // Largest Contentful Paint
  observe('largest-contentful-paint', (entry) => {
    const value = entry.startTime
    sendToAnalytics({ name: 'LCP', value, rating: getRating('LCP', value) })
  })

  // Cumulative Layout Shift
  let clsValue = 0
  observe('layout-shift', (entry) => {
    if (!entry.hadRecentInput) {
      clsValue += entry.value
      sendToAnalytics({ name: 'CLS', value: clsValue, rating: getRating('CLS', clsValue) })
    }
  })

  // Interaction to Next Paint (replaces FID)
  observe('event', (entry) => {
    if (entry.interactionId) {
      const value = entry.duration
      sendToAnalytics({ name: 'INP', value, rating: getRating('INP', value) })
    }
  })

  // First Contentful Paint
  observe('paint', (entry) => {
    if (entry.name === 'first-contentful-paint') {
      sendToAnalytics({ name: 'FCP', value: entry.startTime, rating: getRating('FCP', entry.startTime) })
    }
  })

  // Time to First Byte
  observe('navigation', (entry) => {
    const value = entry.responseStart
    sendToAnalytics({ name: 'TTFB', value, rating: getRating('TTFB', value) })
  })
}
