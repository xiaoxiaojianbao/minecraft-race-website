import { useState } from 'react'
import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import { useFriend } from '../context/FriendContext'

const FriendsPage = styled.section`
  min-height: 100vh;
  background-color: ${props => props.theme.light};
  padding: 2rem;
  padding-top: 80px;

  .container {
    max-width: 1200px;
    margin: 0 auto;

    h2 {
      font-size: 2.5rem;
      margin-bottom: 3rem;
      color: ${props => props.theme.dark};
      text-align: center;
    }

    .tabs {
      display: flex;
      gap: 1rem;
      margin-bottom: 3rem;
      justify-content: center;

      button {
        padding: 0.75rem 1.5rem;
        border: none;
        border-radius: 5px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.3s ease;
        background-color: ${props => props.theme.primary};
        color: white;

        &.active {
          background-color: ${props => props.theme.secondary};
        }

        &:hover {
          opacity: 0.9;
        }
      }
    }

    .friends-chat-container {
      display: flex;
      gap: 2rem;
      height: 70vh;

      .friends-list {
        flex: 1;
        background-color: white;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        display: flex;
        flex-direction: column;

        .list-header {
          padding: 1.5rem;
          border-bottom: 1px solid #ddd;

          h3 {
            font-size: 1.5rem;
            margin-bottom: 1rem;
            color: ${props => props.theme.dark};
          }

          .search-form {
            display: flex;
            gap: 0.5rem;

            input {
              flex: 1;
              padding: 0.5rem;
              border: 1px solid #ddd;
              border-radius: 5px;
              font-size: 0.9rem;

              &:focus {
                outline: none;
                border-color: ${props => props.theme.primary};
                box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
              }
            }

            button {
              padding: 0.5rem 1rem;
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

        .user-list {
          flex: 1;
          overflow-y: auto;
          padding: 1rem;

          .user-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1rem;
            border-bottom: 1px solid #ddd;
            cursor: pointer;
            transition: background-color 0.3s ease;

            &:last-child {
              border-bottom: none;
            }

            &:hover {
              background-color: ${props => props.theme.light};
            }

            &.active {
              background-color: ${props => props.theme.primary};
              color: white;
            }

            .user-info {
              h4 {
                font-size: 1.1rem;
                margin-bottom: 0.25rem;
                color: ${props => props.theme.dark};
              }

              p {
                font-size: 0.9rem;
                color: #666;
              }

              .user-item.active & {
                h4,
                p {
                  color: white;
                }
              }
            }

            .user-actions {
              display: flex;
              gap: 0.5rem;

              button {
                padding: 0.5rem 1rem;
                border: none;
                border-radius: 5px;
                font-size: 0.8rem;
                font-weight: 500;
                cursor: pointer;
                transition: all 0.3s ease;

                &.add-btn {
                  background-color: ${props => props.theme.success};
                  color: white;

                  &:hover {
                    background-color: #229954;
                  }
                }

                &.message-btn {
                  background-color: ${props => props.theme.primary};
                  color: white;

                  &:hover {
                    background-color: ${props => props.theme.secondary};
                  }
                }

                &.accept-btn {
                  background-color: ${props => props.theme.success};
                  color: white;

                  &:hover {
                    background-color: #229954;
                  }
                }

                &.reject-btn {
                  background-color: ${props => props.theme.danger};
                  color: white;

                  &:hover {
                    background-color: #c0392b;
                  }
                }
              }
            }
          }

          .empty-message {
            text-align: center;
            padding: 3rem;
            color: #666;
          }
        }
      }

      .chat-area {
        flex: 2;
        background-color: white;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        display: flex;
        flex-direction: column;

        .chat-header {
          padding: 1.5rem;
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

          .empty-message {
            text-align: center;
            padding: 3rem;
            color: #666;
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

      .empty-chat {
        flex: 2;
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

    .search-section {
      margin-bottom: 2rem;

      .search-form {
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

    .user-list {
      background-color: white;
      border-radius: 10px;
      padding: 2rem;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);

      h3 {
        font-size: 1.5rem;
        margin-bottom: 1.5rem;
        color: ${props => props.theme.dark};
      }

      .user-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 1rem;
        border-bottom: 1px solid #ddd;

        &:last-child {
          border-bottom: none;
        }

        .user-info {
          h4 {
            font-size: 1.1rem;
            margin-bottom: 0.25rem;
            color: ${props => props.theme.dark};
          }

          p {
            font-size: 0.9rem;
            color: #666;
          }
        }

        .user-actions {
          display: flex;
          gap: 0.5rem;

          button {
            padding: 0.5rem 1rem;
            border: none;
            border-radius: 5px;
            font-size: 0.8rem;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.3s ease;

            &.add-btn {
              background-color: ${props => props.theme.success};
              color: white;

              &:hover {
                background-color: #229954;
              }
            }

            &.message-btn {
              background-color: ${props => props.theme.primary};
              color: white;

              &:hover {
                background-color: ${props => props.theme.secondary};
              }
            }

            &.accept-btn {
              background-color: ${props => props.theme.success};
              color: white;

              &:hover {
                background-color: #229954;
              }
            }

            &.reject-btn {
              background-color: ${props => props.theme.danger};
              color: white;

              &:hover {
                background-color: #c0392b;
              }
            }
          }
        }
      }

      .empty-message {
        text-align: center;
        padding: 3rem;
        color: #666;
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

const FriendsPageComponent = ({ theme }) => {
  const [activeTab, setActiveTab] = useState('search') // search, friends, requests
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [selectedFriend, setSelectedFriend] = useState(null)
  const [message, setMessage] = useState('')
  const { user } = useUser()
  const { sendFriendRequest, acceptFriendRequest, rejectFriendRequest, getFriends, getFriendRequests, sendMessage, getMessages } = useFriend()
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery) {
      const results = mockUsers.filter(u => 
        u.email !== user.email && 
        (u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
         u.email.toLowerCase().includes(searchQuery.toLowerCase()))
      )
      setSearchResults(results)
    }
  }

  const handleSendRequest = (receiverEmail) => {
    sendFriendRequest(user.email, receiverEmail)
    alert('好友请求已发送')
  }

  const handleAcceptRequest = (requestId) => {
    acceptFriendRequest(user.email, requestId)
    alert('已接受好友请求')
  }

  const handleRejectRequest = (requestId) => {
    rejectFriendRequest(user.email, requestId)
    alert('已拒绝好友请求')
  }

  const handleSelectFriend = (friend) => {
    setSelectedFriend(friend)
  }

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

  const friends = getFriends(user.email)
  const requests = getFriendRequests(user.email)
  const friendUsers = mockUsers.filter(u => friends.includes(u.email))
  const requestUsers = requests.map(req => {
    const userData = mockUsers.find(u => u.email === req.senderEmail)
    return { ...req, ...userData }
  })
  const chatMessages = selectedFriend ? getMessages(user.email, selectedFriend.email) : []

  return (
    <FriendsPage theme={theme}>
      <div className="container">
        <h2>好友管理</h2>
        <div className="tabs">
          <button 
            className={activeTab === 'search' ? 'active' : ''}
            onClick={() => setActiveTab('search')}
          >
            搜索用户
          </button>
          <button 
            className={activeTab === 'friends' ? 'active' : ''}
            onClick={() => setActiveTab('friends')}
          >
            我的好友 ({friends.length})
          </button>
          <button 
            className={activeTab === 'requests' ? 'active' : ''}
            onClick={() => setActiveTab('requests')}
          >
            好友请求 ({requests.length})
          </button>
        </div>

        {activeTab === 'search' && (
          <>
            <div className="search-section">
              <form onSubmit={handleSearch} className="search-form">
                <input
                  type="text"
                  placeholder="搜索用户姓名或邮箱"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit">搜索</button>
              </form>
            </div>
            <div className="user-list">
              <h3>搜索结果</h3>
              {searchResults.length > 0 ? (
                searchResults.map(result => (
                  <div key={result.email} className="user-item">
                    <div className="user-info">
                      <h4>{result.name}</h4>
                      <p>{result.email}</p>
                    </div>
                    <div className="user-actions">
                      <button 
                        className="add-btn"
                        onClick={() => handleSendRequest(result.email)}
                      >
                        添加好友
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="empty-message">
                  {searchQuery ? '没有找到匹配的用户' : '请输入搜索关键词'}
                </div>
              )}
            </div>
          </>
        )}

        {activeTab === 'friends' && (
          <div className="friends-chat-container">
            <div className="friends-list">
              <div className="list-header">
                <h3>我的好友</h3>
                <form onSubmit={handleSearch} className="search-form">
                  <input
                    type="text"
                    placeholder="搜索好友"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <button type="submit">搜索</button>
                </form>
              </div>
              <div className="user-list">
                {friendUsers.length > 0 ? (
                  friendUsers.map(friend => (
                    <div 
                      key={friend.email} 
                      className={`user-item ${selectedFriend?.email === friend.email ? 'active' : ''}`}
                      onClick={() => handleSelectFriend(friend)}
                    >
                      <div className="user-info">
                        <h4>{friend.name}</h4>
                        <p>{friend.email}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="empty-message">
                    您还没有好友，去搜索添加吧！
                  </div>
                )}
              </div>
            </div>
            {selectedFriend ? (
              <div className="chat-area">
                <div className="chat-header">
                  <h3>{selectedFriend.name}</h3>
                </div>
                <div className="chat-messages">
                  {chatMessages.length > 0 ? (
                    chatMessages.map(msg => (
                      <div
                        key={msg.id}
                        className={`message ${msg.senderEmail === user.email ? 'sent' : 'received'}`}
                      >
                        <div className="message-content">{msg.content}</div>
                        <div className="message-time">
                          {new Date(msg.timestamp).toLocaleTimeString()}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="empty-message">
                      开始和 {selectedFriend.name} 聊天吧！
                    </div>
                  )}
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
            ) : (
              <div className="empty-chat">
                选择一个好友开始聊天
              </div>
            )}
          </div>
        )}

        {activeTab === 'requests' && (
          <div className="user-list">
            <h3>好友请求</h3>
            {requestUsers.length > 0 ? (
              requestUsers.map(request => (
                <div key={request.id} className="user-item">
                  <div className="user-info">
                    <h4>{request.name}</h4>
                    <p>{request.email}</p>
                  </div>
                  <div className="user-actions">
                    <button 
                      className="accept-btn"
                      onClick={() => handleAcceptRequest(request.id)}
                    >
                      接受
                    </button>
                    <button 
                      className="reject-btn"
                      onClick={() => handleRejectRequest(request.id)}
                    >
                      拒绝
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-message">
                暂无好友请求
              </div>
            )}
          </div>
        )}
      </div>
    </FriendsPage>
  )
}

export default FriendsPageComponent
