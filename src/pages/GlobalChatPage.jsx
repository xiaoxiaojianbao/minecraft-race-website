import { useState, useEffect, useRef } from 'react'
import styled from 'styled-components'
import { useUser } from '../context/UserContext'
import { useGlobalChat } from '../context/GlobalChatContext'

const GlobalChatPage = styled.section`
  min-height: 100vh;
  background-color: ${props => props.theme.light};
  padding: 2rem;
  padding-top: 80px;

  .container {
    max-width: 800px;
    margin: 0 auto;

    h2 {
      font-size: 2.5rem;
      margin-bottom: 3rem;
      color: ${props => props.theme.dark};
      text-align: center;
    }

    .chat-container {
      background-color: white;
      border-radius: 10px;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
      display: flex;
      flex-direction: column;
      height: 70vh;

      .chat-messages {
        flex: 1;
        padding: 2rem;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 1rem;

        .message {
          max-width: 80%;
          padding: 1rem;
          border-radius: 10px;

          &.system {
            align-self: center;
            background-color: ${props => props.theme.info};
            color: white;
            font-style: italic;
          }

          &.user {
            align-self: flex-end;
            background-color: ${props => props.theme.primary};
            color: white;
            border-radius: 10px 10px 0 10px;
          }

          &.other {
            align-self: flex-start;
            background-color: ${props => props.theme.light};
            color: ${props => props.theme.dark};
            border-radius: 10px 10px 10px 0;
          }

          .message-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 0.5rem;
            font-size: 0.9rem;

            .sender-name {
              font-weight: 600;
            }

            .message-time {
              opacity: 0.7;
              font-size: 0.8rem;
            }
          }

          .message-content {
            line-height: 1.4;
          }
        }
      }

      .chat-input {
        padding: 1.5rem 2rem;
        border-top: 1px solid #ddd;
        display: flex;
        gap: 1rem;

        input {
          flex: 1;
          padding: 0.75rem;
          border: 1px solid #ddd;
          border-radius: 5px;
          font-size: 1rem;

          &:focus {
            outline: none;
            border-color: ${props => props.theme.primary};
            box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
          }
        }

        button {
          padding: 0.75rem 1.5rem;
          background-color: ${props => props.theme.primary};
          color: white;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          transition: background-color 0.3s ease;

          &:hover {
            background-color: ${props => props.theme.secondary};
          }

          &:disabled {
            background-color: #95a5a6;
            cursor: not-allowed;
          }
        }
      }
    }
  }
`

const GlobalChatPageComponent = ({ theme }) => {
  const [message, setMessage] = useState('')
  const { user, isAdmin } = useUser()
  const { messages, sendGlobalMessage, clearGlobalMessages } = useGlobalChat()
  const messagesEndRef = useRef(null)

  // 滚动到最新消息
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSendMessage = () => {
    if (message.trim() && user) {
      sendGlobalMessage(user.email, user.name, message)
      setMessage('')
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <GlobalChatPage theme={theme}>
      <div className="container">
        <h2>公屏聊天</h2>
        <div className="chat-container">
          <div className="chat-messages">
            {messages.length > 0 ? (
              messages.map(msg => (
                <div
                  key={msg.id}
                  className={`message ${msg.senderEmail === user?.email ? 'user' : 'other'}`}
                >
                  <div className="message-header">
                    <span className="sender-name">{msg.senderName}</span>
                    <span className="message-time">
                      {new Date(msg.timestamp).toLocaleString()}
                    </span>
                  </div>
                  <div className="message-content">{msg.content}</div>
                </div>
              ))
            ) : (
              <div className="message system">
                <div className="message-content">开始聊天吧！</div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          <div className="chat-input">
            <input
              type="text"
              placeholder="输入消息..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
            />
            <button onClick={handleSendMessage} disabled={!message.trim()}>
              发送
            </button>
          </div>
        </div>
      </div>
    </GlobalChatPage>
  )
}

export default GlobalChatPageComponent