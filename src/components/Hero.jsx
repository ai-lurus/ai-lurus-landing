import React, { useState, useEffect, useRef } from 'react'
import './Hero.css'

const PHRASES = [
  '¿Qué te está robando más tiempo en tu operación?',
  '¿Qué proceso te gustaría dejar de hacer a mano?',
  '¿Tus herramientas no se comunican entre sí?',
  '¿Necesitas atender clientes fuera de tu horario?',
  '¿Tu equipo lleva el control en Excel?',
  'Escribe tu problema y lo analizamos juntos.',
]

const CheckIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
)

const ArrowRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
)

const Hero = ({ onOpenChat }) => {
  const [query, setQuery] = useState('')
  const [placeholder, setPlaceholder] = useState('')
  const phraseRef = useRef({ pi: 0, ci: 0, del: false, timer: null })

  useEffect(() => {
    const state = phraseRef.current

    const tick = () => {
      const phrase = PHRASES[state.pi]
      if (!state.del) {
        state.ci++
        setPlaceholder(phrase.slice(0, state.ci))
        if (state.ci === phrase.length) {
          state.del = true
          state.timer = setTimeout(tick, 2200)
        } else {
          state.timer = setTimeout(tick, 45)
        }
      } else {
        state.ci--
        setPlaceholder(phrase.slice(0, state.ci))
        if (state.ci === 0) {
          state.del = false
          state.pi = (state.pi + 1) % PHRASES.length
          state.timer = setTimeout(tick, 400)
        } else {
          state.timer = setTimeout(tick, 22)
        }
      }
    }

    state.timer = setTimeout(tick, 900)
    return () => clearTimeout(state.timer)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    onOpenChat(query.trim() || '')
    setQuery('')
  }

  return (
    <section className="hero" id="inicio">
      <div className="hero__bg" aria-hidden="true" />
      <div className="hero__gradient" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />

      <div className="container">
        <div className="hero__content">

          <div className="hero__badge fade-in">
            <div className="hero__badge-dot" />
            Automatización · IA · Desarrollo Web
          </div>

          <h1 className="hero__title fade-in fade-in-delay-1">
            Tu empresa,<br /><span className="hero__title-accent">digitalizada</span> y automatizada.
          </h1>

          <p className="hero__subtitle fade-in fade-in-delay-2">
            Conectamos tus herramientas, automatizamos procesos y construimos sistemas con IA a la medida para tu negocio.
          </p>

          <div className="fade-in fade-in-delay-3">
            <form className="hero__input-wrap" onSubmit={handleSubmit}>
              <input
                type="text"
                className="hero__input"
                placeholder={placeholder}
                value={query}
                onChange={e => setQuery(e.target.value)}
                aria-label="Describe tu problema"
                autoComplete="off"
              />
              <button type="submit" className="btn btn-primary">
                Descubre qué necesitas
                <ArrowRightIcon />
              </button>
            </form>
            <p className="hero__microcopy">Describe tu problema — agenda un diagnóstico gratuito.</p>
          </div>

          <div className="hero__ctas fade-in fade-in-delay-4">
            <a href="#servicios" className="btn btn-ghost">Ver servicios</a>
            <a href="#proceso" className="btn btn-ghost">Cómo trabajamos</a>
          </div>

          <div className="hero__chips fade-in fade-in-delay-4">
            <div className="chip"><CheckIcon /> Resultados en semanas</div>
            <div className="chip"><CheckIcon /> Sin jerga técnica</div>
            <div className="chip"><CheckIcon /> Soporte continuo</div>
            <div className="chip"><CheckIcon /> Diagnóstico gratuito</div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero
