import React, { useState, useRef, useEffect } from 'react'
import './ChatWidget.css'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

const ChatWidget = ({ onClose, initialMessage = '' }) => {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      type: 'text',
      content: '¡Hola! Soy el asistente de ai-lurus. ¿En qué puedo ayudarte hoy?',
      timestamp: Date.now(),
      role: 'assistant',
    },
  ])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)
  const hasSentInitialMessage = useRef(false)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    // Focus input when widget opens
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    // Reset flag when initialMessage is cleared (chat closed)
    if (!initialMessage || !initialMessage.trim()) {
      hasSentInitialMessage.current = false
      return
    }
    
    // Send initial message if provided and not already sent
    if (initialMessage.trim() && !hasSentInitialMessage.current) {
      hasSentInitialMessage.current = true
      // Wait a bit for the widget to render, then send the message
      const messageToSend = initialMessage.trim()
      setTimeout(() => {
        handleSendMessageProgrammatically(messageToSend)
      }, 500)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialMessage])

  const handleSendMessageProgrammatically = async (messageText) => {
    if (!messageText.trim() || isLoading) return

    const userMessage = {
      id: `user-${Date.now()}`,
      type: 'text',
      content: messageText.trim(),
      timestamp: Date.now(),
      role: 'user',
    }

    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)

    try {
      // Get conversation history (only text messages)
      const history = messages
        .filter((msg) => msg.type === 'text')
        .map((msg) => ({
          id: msg.id,
          type: msg.type,
          content: msg.content,
          timestamp: msg.timestamp,
        }))

      const response = await fetch(`${API_BASE_URL}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          kind: 'free_text',
          message: userMessage.content,
          history: history,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || `Error ${response.status}: ${response.statusText}`)
      }

      const data = await response.json()

      // Add assistant messages to chat
      if (data.messages && Array.isArray(data.messages)) {
        const assistantMessages = data.messages.map((msg) => ({
          ...msg,
          role: 'assistant',
        }))
        setMessages((prev) => [...prev, ...assistantMessages])
      } else {
        throw new Error('Invalid response format')
      }
    } catch (error) {
      console.error('Error sending message:', error)
      let errorText = 'Lo siento, hubo un error al procesar tu mensaje. Por favor, intenta de nuevo.'
      
      if (error instanceof TypeError && error.message === 'Failed to fetch') {
        errorText = 'No se pudo conectar con el servidor. Por favor, verifica que el backend esté corriendo en ' + API_BASE_URL
      } else if (error instanceof Error) {
        errorText = error.message || errorText
      }
      
      const errorMessage = {
        id: `error-${Date.now()}`,
        type: 'text',
        content: errorText,
        timestamp: Date.now(),
        role: 'assistant',
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
      inputRef.current?.focus()
    }
  }

  const handleSendMessage = async (e) => {
    e.preventDefault()
    if (!inputValue.trim() || isLoading) return

    const userMessage = {
      id: `user-${Date.now()}`,
      type: 'text',
      content: inputValue.trim(),
      timestamp: Date.now(),
      role: 'user',
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    try {
      // Get conversation history (only text messages)
      const history = messages
        .filter((msg) => msg.type === 'text')
        .map((msg) => ({
          id: msg.id,
          type: msg.type,
          content: msg.content,
          timestamp: msg.timestamp,
        }))

      const response = await fetch(`${API_BASE_URL}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          kind: 'free_text',
          message: userMessage.content,
          history: history,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || `Error ${response.status}: ${response.statusText}`)
      }

      const data = await response.json()

      // Add assistant messages to chat
      if (data.messages && Array.isArray(data.messages)) {
        const assistantMessages = data.messages.map((msg) => ({
          ...msg,
          role: 'assistant',
        }))
        setMessages((prev) => [...prev, ...assistantMessages])
      } else {
        throw new Error('Invalid response format')
      }
    } catch (error) {
      console.error('Error sending message:', error)
      let errorText = 'Lo siento, hubo un error al procesar tu mensaje. Por favor, intenta de nuevo.'
      
      if (error instanceof TypeError && error.message === 'Failed to fetch') {
        errorText = 'No se pudo conectar con el servidor. Por favor, verifica que el backend esté corriendo en ' + API_BASE_URL
      } else if (error instanceof Error) {
        errorText = error.message || errorText
      }
      
      const errorMessage = {
        id: `error-${Date.now()}`,
        type: 'text',
        content: errorText,
        timestamp: Date.now(),
        role: 'assistant',
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
      inputRef.current?.focus()
    }
  }

  const handleFlowClick = async (optionId) => {
    if (isLoading) return

    setIsLoading(true)

    try {
      const history = messages
        .filter((msg) => msg.type === 'text')
        .map((msg) => ({
          id: msg.id,
          type: msg.type,
          content: msg.content,
          timestamp: msg.timestamp,
        }))

      const response = await fetch(`${API_BASE_URL}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          kind: 'flow_click',
          optionId: optionId,
          history: history,
        }),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()

      if (data.messages && Array.isArray(data.messages)) {
        const newMessages = data.messages.map((msg) => ({
          ...msg,
          role: 'assistant',
        }))
        setMessages((prev) => [...prev, ...newMessages])

        // Handle action messages (like scroll)
        data.messages.forEach((msg) => {
          if (msg.type === 'action' && msg.action === 'scroll') {
            const targetElement = document.getElementById(msg.target)
            if (targetElement) {
              targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' })
              // Close chat after scrolling
              setTimeout(() => {
                if (onClose) onClose()
              }, 500)
            }
          }
        })
      }
    } catch (error) {
      console.error('Error handling flow click:', error)
      const errorMessage = {
        id: `error-${Date.now()}`,
        type: 'text',
        content: 'Lo siento, hubo un error. Por favor, intenta de nuevo.',
        timestamp: Date.now(),
        role: 'assistant',
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="chat-widget">
      <div className="chat-widget-header">
        <div className="chat-widget-header-content">
          <h3>Chat con ai-lurus</h3>
          <p>Estamos aquí para ayudarte</p>
        </div>
        <button className="chat-widget-close" onClick={onClose} aria-label="Cerrar chat">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      <div className="chat-widget-messages">
        {messages.map((message) => (
          <div key={message.id} className={`chat-message chat-message-${message.role}`}>
            <div className="chat-message-content">
              {message.type === 'text' && <p>{message.content}</p>}
              {message.type === 'options' && (
                <div className="chat-options">
                  <p>{message.content}</p>
                  <div className="chat-options-buttons">
                    {message.options?.map((option) => (
                      <button
                        key={option.id}
                        className="chat-option-button"
                        onClick={() => handleFlowClick(option.id)}
                        disabled={isLoading}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="chat-message chat-message-assistant">
            <div className="chat-message-content">
              <div className="chat-typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form className="chat-widget-input-form" onSubmit={handleSendMessage}>
        <input
          ref={inputRef}
          type="text"
          className="chat-widget-input"
          placeholder="Escribe tu mensaje..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          disabled={isLoading}
        />
        <button
          type="submit"
          className="chat-widget-send"
          disabled={!inputValue.trim() || isLoading}
          aria-label="Enviar mensaje"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </form>
    </div>
  )
}

export default ChatWidget

