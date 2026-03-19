import { useState, useEffect, useRef } from 'react'
import styled from 'styled-components'
import { useUser } from '../context/UserContext'
import { useFriend } from '../context/FriendContext'

const ChatPage = styled.section`
  min-height: 100vh;
  background-color: ${props => props.theme.light};
  padding: 2rem;
  padding-top: 80px;

  .container {
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    gap: 2rem;

    .chat-sidebar {
      flex: 1;
      background-color: white;
      border-radius: 10px;
      padding: 2rem;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);

      h3 {
        font-size: 1.5rem;
        margin-bottom: 1.5rem;
        color: ${props => props.theme.dark};
      }

      .friend-list {
        .friend-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          border-radius: 5px;
          cursor: pointer;
          transition: background-color 0.3s ease;
          margin-bottom: 0.5rem;

          &:hover {
            background-color: ${props => props.theme.light};
          }

          &.active {
            background-color: ${props => props.theme.primary};
            color: white;
          }

          .friend-info {
            flex: 1;

            h4 {
              font-size: 1.1rem;
              margin-bottom: 0.25rem;
            }

            p {
              font-size: 0.9rem;
              opacity: 0.8;
            }
          }

          .unread-badge {
            background-color: ${props => props.theme.danger};
            color: white;
            border-radius: 50%;
            width: 20px;
            height: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 0.8rem;
            font-weight: 600;
          }
        }
      }
    }

    .chat-main {
      flex: 3;
      background-color: white;
      border-radius: 10px;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
      display: flex;
      flex-direction: column;

      .chat-header {
        padding: 1.5rem 2rem;
        border-bottom: 1px solid #ddd;
        background-color: ${props => props.theme.light};
        border-radius: 10px 10px 0 0;

        h3 {
          font-size: 1.3rem;
          color: ${props => props.theme.dark};
        }
      }

      .chat-messages {
        flex: 1;
        padding: 2rem;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 1rem;

        .message {
          max-width: 70%;
          padding: 1rem;
          border-radius: 10px;

          &.sent {
            align-self: flex-end;
            background-color: ${props => props.theme.primary};
            color: white;
            border-radius: 10px 10px 0 10px;
          }

          &.received {
            align-self: flex-start;
            background-color: ${props => props.theme.light};
            color: ${props => props.theme.dark};
            border-radius: 10px 10px 10px 0;
          }

          .message-content {
            margin-bottom: 0.5rem;
          }

          .message-time {
            font-size: 0.8rem;
            opacity: 0.7;
            text-align: right;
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
        }
      }
    }

    .empty-chat {
      flex: 3;
      background-color: white;
      border-radius: 10px;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
      display: flex;
      align-items: center;
      justify-content: center;
      color: #666;
      font-size: 1.2rem;
    }
  }

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    .container {
      flex-direction: column;

      .chat-sidebar {
        order: 2;
      }

      .chat-main {
        order: 1;
        min-height: 60vh;
      }
    }
  }
`

// 模拟用户数据
const mockUsers = [
  { email: 'lewis@example.com', name: 'Lewis Hamilton' },
  { email: 'george@example.com', name: 'George Russell' },
  { email: 'max@example.com', name: 'Max Verstappen' },
  { email: 'sergio@example.com', name: 'Sergio Perez' },
  { email: 'charles@example.com', name: 'Charles Leclerc' },
  { email: 'carlos@example.com', name: 'Carlos Sainz' }
]

const ChatPageComponent = ({ theme }) => {
  const [selectedFriend, setSelectedFriend] = useState(null)
  const [message, setMessage] = useState('')
  const { user } = useUser()
  const { getFriends, sendMessage, getMessages } = useFriend()
  const messagesEndRef = useRef(null)

  const friends = getFriends(user.email)
  const friendUsers = mockUsers.filter(u => friends.includes(u.email))
  const chatMessages = selectedFriend ? getMessages(user.email, selectedFriend.email) : []

  // 滚动到最新消息
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatMessages])

  const handleSendMessage = () => {
    if (message.trim() && selectedFriend) {
      sendMessage(user.email, selectedFriend.email, message)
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
    <ChatPage theme={theme}>
      <div className="container">
        <div className="chat-sidebar">
          <h3>我的好友</h3>
          <div className="friend-list">
            {friendUsers.map(friend => (
              <div
                key={friend.email}
                className={`friend-item ${selectedFriend?.email === friend.email ? 'active' : ''}`}
                onClick={() => setSelectedFriend(friend)}
              >
                <div className="friend-info">
                  <h4>{friend.name}</h4>
                  <p>{friend.email}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        {selectedFriend ? (
          <div className="chat-main">
            <div className="chat-header">
              <h3>{selectedFriend.name}</h3>
            </div>
            <div className="chat-messages">
              {chatMessages.map(msg => (
                <div
                  key={msg.id}
                  className={`message ${msg.senderEmail === user.email ? 'sent' : 'received'}`}
                >
                  <div className="message-content">{msg.content}</div>
                  <div className="message-time">
                    {new Date(msg.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              ))}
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
              <button onClick={handleSendMessage}>发送</button>
            </div>
          </div>
        ) : (
          <div className="empty-chat">
            选择一个好友开始聊天
          </div>
        )}
      </div>
    </ChatPage>
  )
}

export default ChatPageComponent
