import React, { useState } from 'react'
import ChatWidget from './ChatWidget'
import './Hero.css'

const Hero = () => {
  const [query, setQuery] = useState('')
  const [showChat, setShowChat] = useState(false)
  const [initialMessage, setInitialMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) {
      // Save the message to send to chat
      setInitialMessage(query.trim())
      // Open chat widget
      setShowChat(true)
      // Clear the input
      setQuery('')
    }
  }

  return (
    <>
      <section className="hero" id="inicio">
        <div className="hero-container">
          <div className="hero-left">
            <h1 className="hero-title">
              Tecnología que Funciona<br />
              para tu Negocio
            </h1>
            <p className="hero-subtitle">Interfaz fácil de usar para todos.</p>
            <form className="hero-form" onSubmit={handleSubmit}>
              <input
                type="text"
                className="hero-input"
                placeholder="Escribe tu consulta aquí..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button type="submit" className="hero-submit">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </form>
          </div>
        <div className="hero-right">
          <div className="hero-graphic">
            <img 
              src="/images/red-panda.png" 
              alt="Red Panda Wireframe" 
              className="hero-image"
              onError={(e) => {
                // Show SVG if image not found
                e.target.style.display = 'none';
                const svg = e.target.nextElementSibling;
                if (svg) svg.style.display = 'block';
              }}
            />
            <svg width="100%" height="100%" viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg" className="hero-svg-fallback" style={{display: 'none'}}>
              <defs>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
                <radialGradient id="glowGradient" cx="50%" cy="50%">
                  <stop offset="0%" stopColor="#00D4FF" stopOpacity="1"/>
                  <stop offset="100%" stopColor="#00D4FF" stopOpacity="0.3"/>
                </radialGradient>
              </defs>
              
              {/* Red Panda wireframe - Head */}
              <g className="wireframe-group">
                {/* Head outline */}
                <circle cx="250" cy="120" r="4" fill="#00D4FF" filter="url(#glow)"/>
                <circle cx="230" cy="110" r="3" fill="#00D4FF" filter="url(#glow)"/>
                <circle cx="270" cy="110" r="3" fill="#00D4FF" filter="url(#glow)"/>
                <circle cx="250" cy="100" r="3.5" fill="#00D4FF" filter="url(#glow)"/>
                <circle cx="240" cy="95" r="2.5" fill="#00D4FF" filter="url(#glow)"/>
                <circle cx="260" cy="95" r="2.5" fill="#00D4FF" filter="url(#glow)"/>
                
                {/* Ears */}
                <circle cx="220" cy="105" r="3" fill="#00D4FF" filter="url(#glow)"/>
                <circle cx="280" cy="105" r="3" fill="#00D4FF" filter="url(#glow)"/>
                
                {/* Eyes - larger and glowing */}
                <circle cx="235" cy="115" r="5" fill="#00D4FF" filter="url(#glow)" opacity="0.9"/>
                <circle cx="265" cy="115" r="5" fill="#00D4FF" filter="url(#glow)" opacity="0.9"/>
                <circle cx="235" cy="115" r="2" fill="#00D4FF"/>
                <circle cx="265" cy="115" r="2" fill="#00D4FF"/>
                
                {/* Snout */}
                <circle cx="250" cy="130" r="3" fill="#00D4FF" filter="url(#glow)"/>
                <circle cx="245" cy="135" r="2" fill="#00D4FF" filter="url(#glow)"/>
                <circle cx="255" cy="135" r="2" fill="#00D4FF" filter="url(#glow)"/>
                
                {/* Body - seated position */}
                <circle cx="250" cy="180" r="4" fill="#00D4FF" filter="url(#glow)"/>
                <circle cx="230" cy="190" r="3" fill="#00D4FF" filter="url(#glow)"/>
                <circle cx="270" cy="190" r="3" fill="#00D4FF" filter="url(#glow)"/>
                <circle cx="250" cy="200" r="4" fill="#00D4FF" filter="url(#glow)"/>
                <circle cx="240" cy="210" r="3" fill="#00D4FF" filter="url(#glow)"/>
                <circle cx="260" cy="210" r="3" fill="#00D4FF" filter="url(#glow)"/>
                
                {/* Left paw - raised */}
                <circle cx="210" cy="160" r="3.5" fill="#00D4FF" filter="url(#glow)"/>
                <circle cx="200" cy="150" r="3" fill="#00D4FF" filter="url(#glow)"/>
                <circle cx="205" cy="145" r="2.5" fill="#00D4FF" filter="url(#glow)"/>
                <circle cx="215" cy="155" r="2.5" fill="#00D4FF" filter="url(#glow)"/>
                <circle cx="200" cy="165" r="2.5" fill="#00D4FF" filter="url(#glow)"/>
                
                {/* Right paw */}
                <circle cx="290" cy="175" r="3" fill="#00D4FF" filter="url(#glow)"/>
                <circle cx="285" cy="185" r="2.5" fill="#00D4FF" filter="url(#glow)"/>
                <circle cx="295" cy="185" r="2.5" fill="#00D4FF" filter="url(#glow)"/>
                
                {/* Legs */}
                <circle cx="240" cy="220" r="3" fill="#00D4FF" filter="url(#glow)"/>
                <circle cx="260" cy="220" r="3" fill="#00D4FF" filter="url(#glow)"/>
                <circle cx="240" cy="235" r="3" fill="#00D4FF" filter="url(#glow)"/>
                <circle cx="260" cy="235" r="3" fill="#00D4FF" filter="url(#glow)"/>
                
                {/* Tail - striped and curled */}
                <circle cx="250" cy="250" r="3.5" fill="#00D4FF" filter="url(#glow)"/>
                <circle cx="245" cy="265" r="3" fill="#0066CC" filter="url(#glow)"/>
                <circle cx="250" cy="280" r="3.5" fill="#00D4FF" filter="url(#glow)"/>
                <circle cx="245" cy="295" r="3" fill="#0066CC" filter="url(#glow)"/>
                <circle cx="250" cy="310" r="3.5" fill="#00D4FF" filter="url(#glow)"/>
                <circle cx="245" cy="325" r="3" fill="#0066CC" filter="url(#glow)"/>
                <circle cx="250" cy="340" r="3.5" fill="#00D4FF" filter="url(#glow)"/>
                
                {/* Additional body detail points */}
                <circle cx="250" cy="160" r="2.5" fill="#00D4FF" filter="url(#glow)"/>
                <circle cx="235" cy="170" r="2" fill="#00D4FF" filter="url(#glow)"/>
                <circle cx="265" cy="170" r="2" fill="#00D4FF" filter="url(#glow)"/>
                <circle cx="250" cy="190" r="2.5" fill="#00D4FF" filter="url(#glow)"/>
                
                {/* Wireframe connecting lines */}
                <g stroke="#00D4FF" strokeWidth="1.5" opacity="0.6" filter="url(#glow)">
                  {/* Head connections */}
                  <line x1="250" y1="120" x2="230" y2="110"/>
                  <line x1="250" y1="120" x2="270" y2="110"/>
                  <line x1="250" y1="120" x2="250" y2="100"/>
                  <line x1="230" y1="110" x2="220" y2="105"/>
                  <line x1="270" y1="110" x2="280" y2="105"/>
                  <line x1="250" y1="100" x2="240" y2="95"/>
                  <line x1="250" y1="100" x2="260" y2="95"/>
                  <line x1="250" y1="120" x2="235" y2="115"/>
                  <line x1="250" y1="120" x2="265" y2="115"/>
                  <line x1="250" y1="120" x2="250" y2="130"/>
                  <line x1="250" y1="130" x2="245" y2="135"/>
                  <line x1="250" y1="130" x2="255" y2="135"/>
                  
                  {/* Head to body */}
                  <line x1="250" y1="130" x2="250" y2="160"/>
                  <line x1="250" y1="160" x2="250" y2="180"/>
                  
                  {/* Body connections */}
                  <line x1="250" y1="180" x2="230" y2="190"/>
                  <line x1="250" y1="180" x2="270" y2="190"/>
                  <line x1="250" y1="180" x2="250" y2="200"/>
                  <line x1="230" y1="190" x2="235" y2="170"/>
                  <line x1="270" y1="190" x2="265" y2="170"/>
                  <line x1="250" y1="200" x2="240" y2="210"/>
                  <line x1="250" y1="200" x2="260" y2="210"/>
                  <line x1="250" y1="200" x2="250" y2="190"/>
                  
                  {/* Left paw (raised) */}
                  <line x1="250" y1="160" x2="210" y2="160"/>
                  <line x1="210" y1="160" x2="200" y2="150"/>
                  <line x1="210" y1="160" x2="205" y2="145"/>
                  <line x1="210" y1="160" x2="215" y2="155"/>
                  <line x1="210" y1="160" x2="200" y2="165"/>
                  
                  {/* Right paw */}
                  <line x1="270" y1="190" x2="290" y2="175"/>
                  <line x1="290" y1="175" x2="285" y2="185"/>
                  <line x1="290" y1="175" x2="295" y2="185"/>
                  
                  {/* Legs */}
                  <line x1="240" y1="210" x2="240" y2="220"/>
                  <line x1="260" y1="210" x2="260" y2="220"/>
                  <line x1="240" y1="220" x2="240" y2="235"/>
                  <line x1="260" y1="220" x2="260" y2="235"/>
                  
                  {/* Tail connections */}
                  <line x1="250" y1="200" x2="250" y2="250"/>
                  <line x1="250" y1="250" x2="245" y2="265"/>
                  <line x1="245" y1="265" x2="250" y2="280"/>
                  <line x1="250" y1="280" x2="245" y2="295"/>
                  <line x1="245" y1="295" x2="250" y2="310"/>
                  <line x1="250" y1="310" x2="245" y2="325"/>
                  <line x1="245" y1="325" x2="250" y2="340"/>
                </g>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
    {showChat && <ChatWidget onClose={() => { setShowChat(false); setInitialMessage('') }} initialMessage={initialMessage} />}
    </>
  )
}

export default Hero
