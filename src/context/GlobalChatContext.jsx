import { createContext, useState, useContext, useEffect } from 'react'

const GlobalChatContext = createContext()

export const useGlobalChat = () => {
  const context = useContext(GlobalChatContext)
  if (!context) {
    throw new Error('useGlobalChat must be used within GlobalChatProvider')
  }
  return context
}

export const GlobalChatProvider = ({ children }) => {
  const [messages, setMessages] = useState(() => {
    const savedMessages = localStorage.getItem('globalChatMessages')
    return savedMessages ? JSON.parse(savedMessages) : []
  })

  useEffect(() => {
    localStorage.setItem('globalChatMessages', JSON.stringify(messages))
  }, [messages])

  // 发送公屏消息
  const sendGlobalMessage = (senderEmail, senderName, content) => {
    setMessages(prev => [
      ...prev,
      {
        id: Date.now(),
        senderEmail,
        senderName,
        content,
        timestamp: new Date().toISOString()
      }
    ])
  }

  // 清空公屏消息
  const clearGlobalMessages = () => {
    setMessages([])
  }

  return (
    <GlobalChatContext.Provider value={{ 
      messages, 
      sendGlobalMessage, 
      clearGlobalMessages 
    }}>
      {children}
    </GlobalChatContext.Provider>
  )
}