import React from 'react'
import './AboutUs.css'

const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
  </svg>
)

const CodeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
  </svg>
)

const RefreshIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/>
    <path d="M21 3v5h-5"/>
    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/>
    <path d="M8 16H3v5"/>
  </svg>
)

const pillars = [
  {
    Icon: SearchIcon,
    title: 'Diagnóstico primero',
    body: 'Antes de proponer cualquier solución, entendemos tu operación: qué herramientas usas, dónde se pierde tiempo y qué tiene sentido automatizar.',
  },
  {
    Icon: CodeIcon,
    title: 'Implementación directa',
    body: 'El equipo que diseña la solución también la construye. Sin intermediarios entre la idea y el resultado.',
  },
  {
    Icon: RefreshIcon,
    title: 'Disponibilidad continua',
    body: 'Seguimos disponibles después de entregar. Si algo cambia en tu operación, ajustamos la solución.',
  },
]

const AboutUs = () => (
  <section className="section" id="nosotros">
    <div className="container">
      <div className="about__inner">
        <div>
          <span className="section-label fade-in">SOBRE AI-LURUS</span>
          <h2 className="about__title fade-in fade-in-delay-1">Quiénes somos</h2>
          <p className="about__lead fade-in fade-in-delay-2">
            Somos un equipo de Guadalajara especializado en automatización, IA y desarrollo web. No vendemos software enlatado — analizamos tu operación, identificamos dónde se pierde tiempo y construimos exactamente lo que tu negocio necesita.
          </p>
          <p className="about__lead fade-in fade-in-delay-3" style={{ fontSize: 'var(--text-base)' }}>
            Trabajamos directo con los líderes de cada empresa, sin intermediarios ni capas de gestión entre la idea y el resultado.
          </p>
          <blockquote className="about__quote fade-in fade-in-delay-4">
            "Hacemos que la inteligencia artificial trabaje para tu negocio, sin que tengas que ser experto en tecnología."
          </blockquote>
        </div>
        <div>
          {pillars.map((p, i) => (
            <div key={p.title} className={`pillar fade-in fade-in-delay-${i + 1}`}>
              <div className="pillar__icon"><p.Icon /></div>
              <div>
                <div className="pillar__title">{p.title}</div>
                <p className="pillar__body">{p.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
)

export default AboutUs
