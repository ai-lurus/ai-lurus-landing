import React from 'react'
import './Services.css'

const AutoIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M17 2l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3 11V9a4 4 0 0 1 4-4h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M7 22l-4-4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M21 13v2a4 4 0 0 1-4 4H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
)

const AIIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="9" cy="11" r="1" fill="currentColor"/>
    <circle cx="12" cy="11" r="1" fill="currentColor"/>
    <circle cx="15" cy="11" r="1" fill="currentColor"/>
  </svg>
)

const DevIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="2" y="3" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
    <path d="M8 21h8M12 17v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M9 8l-2 3 2 3M15 8l2 3-2 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const CompassIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
    <path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const catalog = [
  {
    id: 'automatizacion',
    label: 'Automatización',
    title: 'Automatización de Procesos',
    tagline: 'Más resultados, menos trabajo manual',
    description: 'Conectamos las herramientas que ya usas para que trabajen solas. Desde flujos simples hasta pipelines completos, diseñamos soluciones que se adaptan a tu operación actual.',
    services: [
      'Integración de herramientas y sistemas existentes',
      'Flujos de seguimiento, notificaciones y reportes automáticos',
      'Dashboards e indicadores de negocio en tiempo real',
    ],
    Icon: AutoIcon,
    chatPrompt: 'Me interesa automatizar procesos en mi empresa, ¿qué soluciones tienen?',
  },
  {
    id: 'ia-conversacional',
    label: 'IA Conversacional',
    title: 'Asistentes con Inteligencia Artificial',
    tagline: 'Texto o voz, en el canal que elijas',
    description: 'Diseñamos agentes de IA que atienden, orientan y resuelven — por texto o por voz, en los canales que tu empresa ya usa o necesita. Desde atención al cliente hasta asistentes internos para tu equipo.',
    services: [
      'Asistentes de texto y voz para atención al cliente',
      'Agentes internos entrenados con el conocimiento de tu empresa',
      'Integración con cualquier plataforma o canal de comunicación',
    ],
    Icon: AIIcon,
    chatPrompt: 'Me interesa un asistente con IA para mi empresa, ¿qué opciones tienen?',
  },
]

const Services = ({ onOpenChat }) => {
  const handleConsultar = (prompt) => {
    onOpenChat(prompt)
  }

  return (
    <section className="services" id="servicios">
      <div className="services-container">
        <div className="services-header">
          <span className="services-eyebrow">Catálogo de Servicios</span>
          <h2 className="services-title">¿Qué podemos construir para tu empresa?</h2>
          <p className="services-subtitle">
            Nuestra IA puede ayudarte a identificar qué necesitas.{' '}
            <button className="services-chat-link" onClick={() => onOpenChat('')}>
              Pregúntale directamente.
            </button>
          </p>
        </div>

        {/* Quick-win services */}
        <div className="catalog-grid">
          {catalog.map((item) => (
            <div key={item.id} className="catalog-card">
              <div className="catalog-card-top">
                <div className="catalog-icon">
                  <item.Icon />
                </div>
                <span className="catalog-label">{item.label}</span>
              </div>
              <h3 className="catalog-title">{item.title}</h3>
              <p className="catalog-tagline">{item.tagline}</p>
              <p className="catalog-description">{item.description}</p>
              <ul className="catalog-services">
                {item.services.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Custom development — featured full-width card */}
        <div className="dev-card">
          <div className="dev-card-left">
            <div className="dev-card-top">
              <div className="catalog-icon catalog-icon--light">
                <DevIcon />
              </div>
              <span className="catalog-label catalog-label--light">Desarrollo a la Medida</span>
            </div>
            <h3 className="dev-card-title">Desarrollo Digital a la Medida</h3>
            <p className="dev-card-tagline">Web, apps, webapps y sistemas con IA integrada</p>
            <p className="dev-card-description">
              Construimos desde una landing page hasta una plataforma completa. Sitios web, aplicaciones, webapps y sistemas internos diseñados exactamente para lo que tu empresa necesita, con la tecnología que corresponde a cada caso.
            </p>
            <ul className="dev-card-services">
              <li>Sitios web, landing pages y portales de cliente o proveedor</li>
              <li>Aplicaciones web y webapps a medida</li>
              <li>Sistemas internos con inteligencia artificial integrada</li>
            </ul>
          </div>
          <div className="dev-card-right">
            <a href="mailto:contacto@ai-lurus.com" className="dev-cta-primary">
              Agendar una llamada
            </a>
          </div>
        </div>

        {/* Diagnóstico Digital — entry point */}
        <div className="diagnostico-card">
          <div className="diagnostico-badge">
            <CompassIcon />
            Recomendado para empezar
          </div>
          <div className="diagnostico-content">
            <div className="diagnostico-text">
              <h3 className="diagnostico-title">Diagnóstico Digital</h3>
              <p className="diagnostico-tagline">¿No sabes por dónde empezar?</p>
              <p className="diagnostico-description">
                Una sesión de 2 a 3 horas con los socios de tu empresa para mapear procesos, identificar cuellos de botella y diseñar una hoja de ruta tecnológica concreta. El costo puede descontarse si contratan un servicio mayor.
              </p>
            </div>
            <div className="diagnostico-actions">
              <button
                className="diagnostico-cta-primary"
                onClick={() => handleConsultar('Me interesa el Diagnóstico Digital, ¿cómo funciona y qué incluye?')}
              >
                Consultar con IA
              </button>
              <a href="mailto:contacto@ai-lurus.com" className="diagnostico-cta-secondary">
                Agendar por email
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services
