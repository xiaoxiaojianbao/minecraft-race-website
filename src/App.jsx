import { Routes, Route, Navigate, useParams } from 'react-router-dom'
import styled, { ThemeProvider } from 'styled-components'
import NavbarComponent from './components/Navbar'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import TeamSelectionPage from './pages/TeamSelectionPage'
import TeamManagementPage from './pages/TeamManagementPage'
import AdminPage from './pages/AdminPage'
import RaceDetailPage from './pages/RaceDetailPage'
import FriendsPage from './pages/FriendsPage'
import ChatPage from './pages/ChatPage'
import GlobalChatPage from './pages/GlobalChatPage'
import CareerSelectionPage from './pages/CareerSelectionPage'
import ProfilePage from './pages/ProfilePage'
import ManagerApplicationPage from './pages/ManagerApplicationPage'
import ModsPageComponent from './pages/ModsPage'
import { UserProvider, useUser } from './context/UserContext'
import { RaceProvider } from './context/RaceContext'
import { TeamProvider } from './context/TeamContext'
import { FriendProvider } from './context/FriendContext'
import { GlobalChatProvider } from './context/GlobalChatContext'

// 主题配置
const theme = {
  primary: '#3498db',
  secondary: '#2ecc71',
  dark: '#2c3e50',
  light: '#ecf0f1',
  danger: '#e74c3c',
  warning: '#f39c12',
  success: '#27ae60',
  info: '#1abc9c',
  breakpoints: {
    mobile: '480px',
    tablet: '768px',
    desktop: '1200px'
  }
}

// 包装组件，用于获取路由参数
const RaceDetailWrapper = () => {
  const { id } = useParams()
  return <RaceDetailPage theme={theme} raceId={id} />
}

// 主应用组件
function App() {
  return (
    <ThemeProvider theme={theme}>
      <UserProvider>
        <RaceProvider>
          <TeamProvider>
            <FriendProvider>
              <GlobalChatProvider>
                <AppContent />
              </GlobalChatProvider>
            </FriendProvider>
          </TeamProvider>
        </RaceProvider>
      </UserProvider>
    </ThemeProvider>
  )
}

// 应用内容组件
const AppContent = () => {
  const { user, isAdmin } = useUser()

  return (
    <>
      <NavbarComponent theme={theme} />
      <Routes>
        <Route path="/" element={<HomePage theme={theme} />} />
        <Route path="/races" element={<HomePage theme={theme} />} />
        <Route path="/race/:id" element={<RaceDetailWrapper />} />
        <Route path="/login" element={user ? <Navigate to="/" /> : <LoginPage theme={theme} />} />
        <Route path="/register" element={user ? <Navigate to="/" /> : <RegisterPage theme={theme} />} />
        <Route path="/admin" element={isAdmin ? <AdminPage theme={theme} /> : <Navigate to="/" />} />
        <Route path="/team" element={user ? <TeamManagementPage theme={theme} /> : <Navigate to="/login" />} />
        <Route path="/team-selection" element={user ? <TeamSelectionPage theme={theme} /> : <Navigate to="/login" />} />
        <Route path="/friends" element={user ? <FriendsPage theme={theme} /> : <Navigate to="/login" />} />
        <Route path="/chat" element={user ? <ChatPage theme={theme} /> : <Navigate to="/login" />} />
        <Route path="/global-chat" element={user ? <GlobalChatPage theme={theme} /> : <Navigate to="/login" />} />
        <Route path="/career-selection" element={user ? <CareerSelectionPage theme={theme} /> : <Navigate to="/login" />} />
        <Route path="/apply-manager" element={user ? <ManagerApplicationPage theme={theme} /> : <Navigate to="/login" />} />
        <Route path="/mods" element={<ModsPageComponent theme={theme} />} />
        <Route path="/profile" element={user ? <ProfilePage theme={theme} /> : <Navigate to="/login" />} />
      </Routes>
    </>
  )
}

export default App
