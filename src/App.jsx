import React, { useState, useEffect, lazy, Suspense } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import ComoTrabajamos from './components/ComoTrabajamos'
import AboutUs from './components/AboutUs'
import Services from './components/Services'
import ConnectionsHub from './components/ConnectionsHub'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ChatButton from './components/ChatButton'
import './App.css'

const ChatWidget = lazy(() => import('./components/ChatWidget'))

function App() {
  const [theme, setTheme] = useState('dark')
  const [chatOpen, setChatOpen] = useState(false)
  const [chatInitialMessage, setChatInitialMessage] = useState('')

  const handleToggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
  }

  const handleOpenChat = (message = '') => {
    setChatInitialMessage(message)
    setChatOpen(true)
  }

  const handleCloseChat = () => {
    setChatOpen(false)
    setChatInitialMessage('')
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )

    document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="App">
      <Header theme={theme} onToggleTheme={handleToggleTheme} onOpenChat={() => handleOpenChat()} />
      <Hero onOpenChat={handleOpenChat} />
      <ComoTrabajamos />
      <AboutUs />
      <Services onOpenChat={handleOpenChat} />
      <ConnectionsHub />
      <FAQ />
      <Contact onOpenChat={handleOpenChat} />
      <Footer />
      <ChatButton onClick={() => handleOpenChat()} isOpen={chatOpen} />
      {chatOpen && (
        <Suspense fallback={null}>
          <ChatWidget onClose={handleCloseChat} initialMessage={chatInitialMessage} />
        </Suspense>
      )}
    </div>
  )
}

export default App
