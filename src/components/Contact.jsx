import React from 'react'
import './Contact.css'

const MailIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
)

const MessageCircleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
  </svg>
)

const ArrowRightIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
)

const ClockIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
)

const ZapIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
)

const Contact = ({ onOpenChat }) => (
  <section className="section" id="contacto">
    <div className="container">
      <div className="contact__header">
        <span className="section-label fade-in">CONTACTO</span>
        <h2 className="section-title fade-in fade-in-delay-1">¿Hablamos?</h2>
        <p className="section-subtitle fade-in fade-in-delay-2">Elige cómo prefieres contactarnos. Respondemos en menos de 24 horas.</p>
      </div>
      <div className="contact__grid">
        <div className="contact-card fade-in fade-in-delay-1">
          <div className="cc-icon"><MailIcon /></div>
          <h3 className="cc-title">Email</h3>
          <p className="cc-body">Para proyectos, presupuestos o cualquier consulta formal. Te respondemos con detalle.</p>
          <a href="mailto:contacto@ai-lurus.com" className="cc-link">
            contacto@ai-lurus.com
            <ArrowRightIcon />
          </a>
          <div className="cc-rt"><ClockIcon /> Respuesta en menos de 24 horas</div>
        </div>
        <div className="contact-card contact-card--featured fade-in fade-in-delay-2">
          <div className="cc-icon"><MessageCircleIcon /></div>
          <h3 className="cc-title">Consulta con IA</h3>
          <p className="cc-body">¿No sabes por dónde empezar? Nuestra IA te ayuda a identificar qué solución necesita tu empresa.</p>
          <button className="btn btn-primary" style={{ marginTop: 'var(--space-2)', border: 'none' }} onClick={() => onOpenChat('')} type="button">
            Iniciar consulta
            <ArrowRightIcon />
          </button>
          <div className="resp-badge">
            <ZapIcon />
            Respuesta inmediata
          </div>
        </div>
      </div>
    </div>
  </section>
)

export default Contact
