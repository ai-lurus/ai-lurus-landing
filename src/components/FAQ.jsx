import React, { useState } from 'react'
import './FAQ.css'

const PlusIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="faq-icon" aria-hidden="true">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
)

const faqs = [
  {
    q: '¿En qué tipo de empresas trabajan?',
    a: 'Trabajamos principalmente con PyMEs en crecimiento de 10 a 100 empleados en sectores como inmobiliario, clínicas, e-commerce, agencias y consultoría. También atendemos empresas medianas con procesos más complejos. Si tu empresa tiene procesos manuales que consumen tiempo, es muy probable que podamos ayudarte.',
  },
  {
    q: '¿Cuánto tiempo tarda un proyecto?',
    a: 'Depende del alcance. Un asistente de chat básico puede estar listo en 2 semanas. Una automatización con integración a CRM toma 4 a 8 semanas. Proyectos más complejos con múltiples integraciones o plataformas a medida pueden tomar entre 2 y 6 meses. En el diagnóstico te damos un estimado preciso antes de cualquier compromiso.',
  },
  {
    q: '¿Necesito saber de tecnología para contratar sus servicios?',
    a: 'Para nada. Nuestra manera de trabajar es entender el problema de negocio primero. Tú nos explicas qué necesitas mejorar en tu operación, y nosotros lo traducimos a tecnología. No necesitas saber nada de código, servidores ni IA.',
  },
  {
    q: '¿El diagnóstico es realmente gratuito?',
    a: 'Sí, completamente gratuito y sin compromiso. Es una llamada de 30 a 45 minutos donde analizamos tu operación y te decimos qué tiene sentido automatizar. Si después del diagnóstico decides no continuar, te quedas con la claridad del análisis sin ningún costo.',
  },
  {
    q: '¿Qué pasa si ya tenemos sistemas y solo necesitamos mejoras?',
    a: 'Es uno de los casos más comunes. No empezamos de cero — nos integramos a lo que ya tienes. Conectamos tus herramientas existentes, automatizamos los pasos manuales y mejoramos el flujo sin reemplazar lo que funciona. Muchos de nuestros proyectos son mejoras o extensiones de sistemas ya en operación.',
  },
  {
    q: '¿Cuánto cuesta aproximadamente un proyecto?',
    a: 'Los precios varían según el alcance. Un asistente de chat empieza desde $4,900 MXN de implementación más una mensualidad operativa. Automatizaciones con CRM inician desde $19,900 MXN. Proyectos más complejos o plataformas a medida comienzan desde $45,000 MXN. El costo final siempre se define después del diagnóstico, cuando tenemos claro exactamente qué construir.',
  },
]

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0)

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i)

  return (
    <section className="faq section" id="faq">
      <div className="container--narrow">
        <div className="faq__header">
          <span className="section-label fade-in">FAQ</span>
          <h2 className="section-title fade-in fade-in-delay-1">Preguntas Frecuentes</h2>
          <p className="section-subtitle fade-in fade-in-delay-2">Todo lo que necesitas saber antes de dar el primer paso.</p>
        </div>
        <div className="faq__list">
          {faqs.map((item, i) => (
            <div key={i} className={`fade-in fade-in-delay-${Math.min(i + 1, 4)}`}>
            <div className={`faq-item${openIndex === i ? ' open' : ''}`}>
              <div
                className="faq-item__q"
                role="button"
                tabIndex={0}
                onClick={() => toggle(i)}
                onKeyDown={(e) => e.key === 'Enter' && toggle(i)}
                aria-expanded={openIndex === i}
              >
                {item.q}
                <PlusIcon />
              </div>
              <div className="faq-item__a">
                <div className="faq-item__a-inner">{item.a}</div>
              </div>
            </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
