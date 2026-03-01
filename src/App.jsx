import React, { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import AboutUs from './components/AboutUs'
import Services from './components/Services'
import CallToAction from './components/CallToAction'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ChatWidget from './components/ChatWidget'
import ChatButton from './components/ChatButton'
import './App.css'

function App() {
  const [chatOpen, setChatOpen] = useState(false)
  const [chatInitialMessage, setChatInitialMessage] = useState('')

  const handleOpenChat = (message = '') => {
    setChatInitialMessage(message)
    setChatOpen(true)
  }

  const handleCloseChat = () => {
    setChatOpen(false)
    setChatInitialMessage('')
  }

  return (
    <div className="App">
      <Header onOpenChat={() => handleOpenChat()} />
      <Hero onOpenChat={handleOpenChat} />
      <AboutUs />
      <Services onOpenChat={handleOpenChat} />
      <CallToAction onOpenChat={() => handleOpenChat()} />
      <Contact />
      <Footer />
      <ChatButton onClick={() => handleOpenChat()} isOpen={chatOpen} />
      {chatOpen && (
        <ChatWidget onClose={handleCloseChat} initialMessage={chatInitialMessage} />
      )}
    </div>
  )
}

export default App
