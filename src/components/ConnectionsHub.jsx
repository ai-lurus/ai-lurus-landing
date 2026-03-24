import React from 'react'
import './ConnectionsHub.css'

const ic = (slug, hex) =>
  `https://api.iconify.design/simple-icons:${slug}.svg?color=%23${hex}&height=28`

const logos = [
  { src: ic('zapier', 'FF4A00'),       alt: 'Zapier',        label: 'Zapier' },
  { src: ic('slack', '4A154B'),        alt: 'Slack',         label: 'Slack' },
  { src: ic('microsoft', '00A4EF'),    alt: 'Microsoft',     label: 'Microsoft' },
  { src: ic('openai', '74AA9C'),       alt: 'OpenAI',        label: 'OpenAI' },
  { src: ic('google', '4285F4'),       alt: 'Google',        label: 'Google' },
  { src: ic('whatsapp', '25D366'),     alt: 'WhatsApp',      label: 'WhatsApp' },
  { src: ic('hubspot', 'FF7A59'),      alt: 'HubSpot',       label: 'HubSpot' },
  { src: ic('salesforce', '00A1E0'),   alt: 'Salesforce',    label: 'Salesforce' },
  { src: ic('calendly', '006BFF'),     alt: 'Calendly',      label: 'Calendly' },
  { src: ic('gmail', 'EA4335'),        alt: 'Gmail',         label: 'Gmail' },
  { src: ic('make', '6D00CC'),         alt: 'Make',          label: 'Make' },
  { src: ic('googlesheets', '34A853'), alt: 'Google Sheets', label: 'Sheets' },
  { src: ic('airtable', '18BFFF'),     alt: 'Airtable',      label: 'Airtable' },
  { src: ic('stripe', '635BFF'),       alt: 'Stripe',        label: 'Stripe' },
  { src: ic('twilio', 'F22F46'),       alt: 'Twilio',        label: 'Twilio' },
]

const ConnectionsHub = () => (
  <section className="section" id="integraciones">
    <div className="container">
      <div className="integrations__header">
        <span className="section-label fade-in">INTEGRACIONES</span>
        <h2 className="section-title fade-in fade-in-delay-1">Conectamos tus herramientas</h2>
        <p className="section-subtitle fade-in fade-in-delay-2">Integramos las plataformas que ya usas en tu empresa, sin obligarte a cambiarlas.</p>
      </div>
      <div className="integrations__logos fade-in fade-in-delay-2">
        {logos.map(({ src, alt, label }) => (
          <div key={alt} className="int-logo">
            <img src={src} alt={alt} width="28" height="28" loading="lazy" />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default ConnectionsHub
