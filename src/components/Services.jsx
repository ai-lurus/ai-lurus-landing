import React from 'react'
import './Services.css'

const BotIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="11" width="18" height="10" rx="2"/>
    <path d="M12 11V7"/>
    <circle cx="12" cy="5" r="2"/>
    <path d="M8 15h.01M12 15h.01M16 15h.01"/>
  </svg>
)

const WorkflowIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="6" height="6" rx="1"/>
    <rect x="15" y="3" width="6" height="6" rx="1"/>
    <rect x="9" y="15" width="6" height="6" rx="1"/>
    <path d="M6 9v3a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V9"/>
    <path d="M12 12v3"/>
  </svg>
)

const LayersIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polygon points="12 2 2 7 12 12 22 7 12 2"/>
    <polyline points="2 17 12 22 22 17"/>
    <polyline points="2 12 12 17 22 12"/>
  </svg>
)

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="check-icon" aria-hidden="true">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
)

const CheckCircleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
)

const StarIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1" aria-hidden="true">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
)

const CalendarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
)

const MessageCircleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
  </svg>
)

const services = [
  {
    Icon: BotIcon,
    tagline: 'Tu negocio respondiendo clientes las 24 horas.',
    title: 'Asistentes con IA',
    body: 'Atiende clientes, responde preguntas y captura oportunidades sin depender del horario de tu equipo. Asistentes entrenados con la información real de tu negocio para web, WhatsApp y más.',
    features: [
      'Atención 24/7 para clientes y prospectos',
      'Respuestas basadas en info de tu negocio',
      'Captura automática de leads y consultas',
      'Panel de conversaciones y reportes',
    ],
    price: <><strong>Desde $4,900 MXN</strong> + mensualidad operativa</>,
  },
  {
    Icon: WorkflowIcon,
    tagline: 'Tu equipo enfocado en crecer, no en capturar datos.',
    title: 'Automatización de Procesos',
    body: 'Haz que tus herramientas trabajen juntas y elimina tareas manuales que consumen tiempo. Si hoy tu operación depende de copiar datos o perseguir pendientes, aquí es donde más valor puedes recuperar.',
    features: [
      'Integración con CRM y herramientas actuales',
      'Seguimiento automático de leads',
      'Notificaciones, alertas y reportes en vivo',
      'Flujos diseñados para tu operación',
    ],
    price: <><strong>Desde $19,900 MXN</strong> + mensualidad operativa</>,
  },
  {
    Icon: LayersIcon,
    tagline: 'Sistemas que crecen contigo, hechos a tu medida.',
    title: 'Soluciones a la Medida',
    body: 'Cuando tu empresa necesita algo más que una automatización puntual, diseñamos la solución completa: sistemas, agentes de IA y plataformas web para operaciones complejas.',
    features: [
      'Agentes de IA para operaciones internas',
      'Sistemas y plataformas web a la medida',
      'Integraciones avanzadas multi-herramienta',
      'Preparadas para escalar con tu empresa',
    ],
    price: <><strong>Desde $45,000 MXN</strong> · Cotización según alcance</>,
  },
]

const Services = ({ onOpenChat }) => (
  <section className="services section" id="servicios">
    <div className="container">
      <div className="services__header">
        <span className="section-label fade-in">SERVICIOS</span>
        <h2 className="services__title fade-in">¿Qué podemos construir para tu empresa?</h2>
        <p className="section-subtitle fade-in fade-in-delay-1">
          Hacemos que la inteligencia artificial trabaje para tu negocio, sin que tengas que ser experto en tecnología.{' '}
          <a href="#contacto" style={{ color: 'var(--color-primary)', fontWeight: 500 }}>¿No sabes por dónde empezar? Hablemos.</a>
        </p>
      </div>
      <div className="services__grid">
        {services.map((s, i) => (
          <div key={s.title} className={`service-card fade-in fade-in-delay-${i + 1}`}>
            <div className="service-card__icon"><s.Icon /></div>
            <div className="service-card__tagline">{s.tagline}</div>
            <h3 className="service-card__title">{s.title}</h3>
            <p className="service-card__body">{s.body}</p>
            <ul className="service-card__features">
              {s.features.map((f) => (
                <li key={f}><CheckIcon /> {f}</li>
              ))}
            </ul>
            <div className="service-card__price">{s.price}</div>
          </div>
        ))}

        <div className="diagnostic-card fade-in">
          <div>
            <div className="diag-badge"><StarIcon />&nbsp;Recomendado para empezar</div>
            <h3 className="diag-title">Diagnóstico Gratuito</h3>
            <p className="diag-sub">¿No sabes por dónde empezar?</p>
            <p className="diag-body">Revisamos tu operación, entendemos el proceso que quieres mejorar y te decimos qué tiene sentido automatizar primero. Sales con claridad sobre el problema, la prioridad y la mejor ruta para avanzar.</p>
            <ul className="diag-features">
              <li><CheckCircleIcon /> Llamada de diagnóstico de 30 minutos</li>
              <li><CheckCircleIcon /> Revisión de proceso, herramientas y objetivo</li>
              <li><CheckCircleIcon /> Recomendación clara del siguiente paso</li>
            </ul>
          </div>
          <div className="diag-ctas">
            <div className="diag-price"><strong>Sin costo</strong>100% gratuito</div>
            <a href="#contacto" className="btn btn-primary"><CalendarIcon />&nbsp;Agendar diagnóstico</a>
            <button className="btn btn-ghost" onClick={() => onOpenChat('')}><MessageCircleIcon />&nbsp;Hablar con nosotros</button>
          </div>
        </div>
      </div>
    </div>
  </section>
)

export default Services
