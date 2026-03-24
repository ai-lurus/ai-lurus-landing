import React from 'react'
import './Footer.css'

const MapPinIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
)

const LinkedInIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
)

const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
)

const MessageCircleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
  </svg>
)

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer__inner">
        <div>
          <div className="footer__logo">ai-lurus<span className="footer__logo-dot">.</span></div>
          <div className="footer__tagline">Automatización · IA · Desarrollo</div>
          <div className="footer__loc"><MapPinIcon /> Guadalajara, México</div>
        </div>
        <div className="footer__socials">
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><InstagramIcon /></a>
          <a href="https://wa.me/523300000000" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><MessageCircleIcon /></a>
        </div>
        <div className="footer__contact">
          <div className="footer__contact-label">Contacto directo</div>
          <a href="mailto:contacto@ai-lurus.com">contacto@ai-lurus.com</a>
        </div>
      </div>
      <div className="footer__bottom">
        <span>© 2026 ai-lurus. Todos los derechos reservados.</span>
        <span>Hecho con ❤️ en Guadalajara, México 🇲🇽</span>
      </div>
    </div>
  </footer>
)

export default Footer
