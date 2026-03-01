import React from 'react'
import './ChatButton.css'

const ChatButton = ({ onClick, isOpen }) => {
  return (
    <button
      className={`chat-fab${isOpen ? ' chat-fab--hidden' : ''}`}
      onClick={onClick}
      aria-label="Consultar con nuestra IA"
    >
      <span className="chat-fab-pulse" aria-hidden="true" />
      <span className="chat-fab-inner">
        <svg
          className="chat-fab-icon"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M8 10h8M8 14h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span className="chat-fab-text">Consulta con IA</span>
      </span>
    </button>
  )
}

export default ChatButton
