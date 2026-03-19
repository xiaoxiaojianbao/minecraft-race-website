import { createContext, useState, useContext, useEffect } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user')
    return savedUser ? JSON.parse(savedUser) : null
  })
  const [isAdmin, setIsAdmin] = useState(() => {
    const savedAdmin = localStorage.getItem('isAdmin')
    return savedAdmin === 'true'
  })

  useEffect(() => {
    localStorage.setItem('user', JSON.stringify(user))
  }, [user])

  useEffect(() => {
    localStorage.setItem('isAdmin', isAdmin.toString())
  }, [isAdmin])

  const login = (email, password) => {
    // 模拟登录
    const adminEmails = ['admin@example.com', 'admin1@example.com', 'admin2@example.com', 'admin3@example.com', 'admin4@example.com', 'admin5@example.com']
    if (adminEmails.includes(email) && password === 'admin123') {
      const adminNames = {
        'admin@example.com': 'Admin',
        'admin1@example.com': '管理员1',
        'admin2@example.com': '管理员2',
        'admin3@example.com': '管理员3',
        'admin4@example.com': '管理员4',
        'admin5@example.com': '管理员5'
      }
      const userData = { email, name: adminNames[email], role: 'admin' }
      setUser(userData)
      setIsAdmin(true)
      return userData
    } else if (email && password) {
      // 模拟登录，默认登录为普通玩家
      const userData = { email, name: email.split('@')[0], role: 'single' }
      setUser(userData)
      setIsAdmin(false)
      return userData
    }
    return null
  }

  const register = (email, password, name) => {
    // 模拟注册
    if (email && password && name) {
      const userData = { email, name, role: 'single' } // 默认注册为普通玩家
      
      setUser(userData)
      setIsAdmin(false)
      return userData
    }
    return null
  }

  const logout = () => {
    setUser(null)
    setIsAdmin(false)
  }

  return (
    <UserContext.Provider value={{ user, isAdmin, login, register, logout, setUser }}>
      {children}
    </UserContext.Provider>
  )
}
