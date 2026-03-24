import React from 'react'
import './ChatButton.css'

const ChatIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
  </svg>
)

const ChatButton = ({ onClick, isOpen }) => (
  <button
    className={`chat-float${isOpen ? ' chat-float--hidden' : ''}`}
    onClick={onClick}
    aria-label="Consultar con nuestra IA"
    type="button"
  >
    <ChatIcon />
    ¿Hablamos ahora?
  </button>
)

export default ChatButton
