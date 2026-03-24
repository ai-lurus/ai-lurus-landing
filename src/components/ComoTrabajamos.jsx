import React from 'react'
import './ComoTrabajamos.css'

const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
  </svg>
)

const FileIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
  </svg>
)

const CodeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
  </svg>
)

const HeadphonesIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 18v-6a9 9 0 0 1 18 0v6"/>
    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>
  </svg>
)

const FileTextIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
  </svg>
)

const steps = [
  {
    number: '01',
    duration: '1–2 días',
    Icon: SearchIcon,
    title: 'Diagnóstico',
    desc: 'Analizamos tus procesos, herramientas y objetivos. Al final tienes claro qué tecnología tiene sentido implementar y qué puedes esperar.',
    deliverable: 'Reporte + hoja de ruta tecnológica',
  },
  {
    number: '02',
    duration: '2–3 días',
    Icon: FileIcon,
    title: 'Propuesta',
    desc: 'Diseñamos un plan a la medida con alcance, tiempos y costos detallados. Tú decides si seguimos adelante, sin presión.',
    deliverable: 'Propuesta detallada con desglose de costos',
  },
  {
    number: '03',
    duration: 'Según proyecto',
    Icon: CodeIcon,
    title: 'Implementación',
    desc: 'Desarrollamos, integramos y probamos cada componente. Te mantenemos al tanto del avance sin tecnicismos durante todo el proceso.',
    deliverable: 'Sistema funcionando + demos de avance',
  },
  {
    number: '04',
    duration: 'Continuo',
    Icon: HeadphonesIcon,
    title: 'Soporte',
    desc: 'No desaparecemos después de entregar. Acompañamos tu operación, resolvemos imprevistos y actualizamos la solución conforme creces.',
    deliverable: 'Canal directo + mejoras y actualizaciones',
  },
]

const ComoTrabajamos = () => (
  <section className="process section" id="proceso">
    <div className="container--narrow">
      <span className="section-label fade-in">PROCESO</span>
      <h2 className="section-title fade-in fade-in-delay-1">Cómo Trabajamos</h2>
      <p className="section-subtitle fade-in fade-in-delay-2">Cuatro pasos, desde el primer contacto hasta el soporte continuo.</p>

      <div className="process__grid">
        {steps.map((step, i) => (
          <div key={step.number} className={`process-card fade-in fade-in-delay-${i + 1}`}>
            <div className="process-card__duration">{step.duration}</div>
            <div className="process-card__num">{step.number}</div>
            <div className="process-card__icon"><step.Icon /></div>
            <h3 className="process-card__title">{step.title}</h3>
            <p className="process-card__body">{step.desc}</p>
            <div className="process-card__deliverable">
              <FileTextIcon />
              &nbsp;{step.deliverable}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default ComoTrabajamos
