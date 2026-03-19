import { createContext, useState, useContext, useEffect } from 'react'

const FriendContext = createContext()

export const useFriend = () => {
  const context = useContext(FriendContext)
  if (!context) {
    throw new Error('useFriend must be used within FriendProvider')
  }
  return context
}

export const FriendProvider = ({ children }) => {
  const [friends, setFriends] = useState(() => {
    const savedFriends = localStorage.getItem('friends')
    return savedFriends ? JSON.parse(savedFriends) : {}
  })
  
  const [friendRequests, setFriendRequests] = useState(() => {
    const savedRequests = localStorage.getItem('friendRequests')
    return savedRequests ? JSON.parse(savedRequests) : {}
  })
  
  const [messages, setMessages] = useState(() => {
    const savedMessages = localStorage.getItem('messages')
    return savedMessages ? JSON.parse(savedMessages) : {}
  })

  useEffect(() => {
    localStorage.setItem('friends', JSON.stringify(friends))
  }, [friends])

  useEffect(() => {
    localStorage.setItem('friendRequests', JSON.stringify(friendRequests))
  }, [friendRequests])

  useEffect(() => {
    localStorage.setItem('messages', JSON.stringify(messages))
  }, [messages])

  // 发送好友请求
  const sendFriendRequest = (senderEmail, receiverEmail) => {
    setFriendRequests(prev => {
      const newRequests = { ...prev }
      if (!newRequests[receiverEmail]) {
        newRequests[receiverEmail] = []
      }
      // 检查是否已经发送过请求
      const existingRequest = newRequests[receiverEmail].find(req => req.senderEmail === senderEmail)
      if (!existingRequest) {
        newRequests[receiverEmail].push({
          id: Date.now(),
          senderEmail,
          status: 'pending'
        })
      }
      return newRequests
    })
  }

  // 接受好友请求
  const acceptFriendRequest = (receiverEmail, requestId) => {
    setFriendRequests(prev => {
      const newRequests = { ...prev }
      const request = newRequests[receiverEmail]?.find(req => req.id === requestId)
      if (request) {
        // 添加好友关系
        setFriends(prevFriends => {
          const newFriends = { ...prevFriends }
          // 为发送者添加接收者为好友
          if (!newFriends[request.senderEmail]) {
            newFriends[request.senderEmail] = []
          }
          if (!newFriends[request.senderEmail].includes(receiverEmail)) {
            newFriends[request.senderEmail].push(receiverEmail)
          }
          // 为接收者添加发送者为好友
          if (!newFriends[receiverEmail]) {
            newFriends[receiverEmail] = []
          }
          if (!newFriends[receiverEmail].includes(request.senderEmail)) {
            newFriends[receiverEmail].push(request.senderEmail)
          }
          return newFriends
        })
        // 移除请求
        newRequests[receiverEmail] = newRequests[receiverEmail].filter(req => req.id !== requestId)
      }
      return newRequests
    })
  }

  // 拒绝好友请求
  const rejectFriendRequest = (receiverEmail, requestId) => {
    setFriendRequests(prev => {
      const newRequests = { ...prev }
      if (newRequests[receiverEmail]) {
        newRequests[receiverEmail] = newRequests[receiverEmail].filter(req => req.id !== requestId)
      }
      return newRequests
    })
  }

  // 发送消息
  const sendMessage = (senderEmail, receiverEmail, content) => {
    setMessages(prev => {
      const newMessages = { ...prev }
      const chatId = [senderEmail, receiverEmail].sort().join('_')
      if (!newMessages[chatId]) {
        newMessages[chatId] = []
      }
      newMessages[chatId].push({
        id: Date.now(),
        senderEmail,
        content,
        timestamp: new Date().toISOString()
      })
      return newMessages
    })
  }

  // 获取好友列表
  const getFriends = (userEmail) => {
    return friends[userEmail] || []
  }

  // 获取好友请求列表
  const getFriendRequests = (userEmail) => {
    return friendRequests[userEmail] || []
  }

  // 获取聊天记录
  const getMessages = (userEmail1, userEmail2) => {
    const chatId = [userEmail1, userEmail2].sort().join('_')
    return messages[chatId] || []
  }

  return (
    <FriendContext.Provider value={{ 
      sendFriendRequest, 
      acceptFriendRequest, 
      rejectFriendRequest, 
      sendMessage, 
      getFriends, 
      getFriendRequests, 
      getMessages 
    }}>
      {children}
    </FriendContext.Provider>
  )
}
