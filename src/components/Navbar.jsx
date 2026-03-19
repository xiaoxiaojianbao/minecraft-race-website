import { Link, useNavigate } from 'react-router-dom'
import styled from 'styled-components'
import { useUser } from '../context/UserContext'

const Navbar = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background-color: rgba(44, 62, 80, 0.95);
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);

  .logo {
    font-size: 1.5rem;
    font-weight: 700;
    color: ${props => props.theme.light};
    text-decoration: none;
  }

  .nav-links {
    display: flex;
    gap: 2rem;

    @media (max-width: ${props => props.theme.breakpoints.tablet}) {
      display: none;
    }

    a {
      color: ${props => props.theme.light};
      text-decoration: none;
      font-weight: 500;
      transition: color 0.3s ease;

      &:hover {
        color: ${props => props.theme.primary};
      }
    }
  }

  .auth-buttons {
    display: flex;
    gap: 1rem;

    @media (max-width: ${props => props.theme.breakpoints.tablet}) {
      display: none;
    }

    button {
      padding: 0.5rem 1rem;
      border: none;
      border-radius: 5px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;

      &.login-btn {
        background-color: transparent;
        color: ${props => props.theme.light};
        border: 1px solid ${props => props.theme.light};

        &:hover {
          background-color: ${props => props.theme.light};
          color: ${props => props.theme.dark};
        }
      }

      &.register-btn {
        background-color: ${props => props.theme.primary};
        color: white;

        &:hover {
          background-color: ${props => props.theme.secondary};
        }
      }

      &.logout-btn {
        background-color: ${props => props.theme.danger};
        color: white;

        &:hover {
          background-color: #c0392b;
        }
      }

      &.admin-btn {
        background-color: ${props => props.theme.warning};
        color: ${props => props.theme.dark};

        &:hover {
          background-color: #e67e22;
        }
      }
    }
  }

  .mobile-menu-btn {
    display: none;

    @media (max-width: ${props => props.theme.breakpoints.tablet}) {
      display: block;
      background: none;
      border: none;
      color: ${props => props.theme.light};
      font-size: 1.5rem;
      cursor: pointer;
    }
  }
`

const NavbarComponent = ({ theme }) => {
  const { user, isAdmin, logout } = useUser()
  const navigate = useNavigate()

  return (
    <Navbar theme={theme}>
      <Link to="/" className="logo">Minecraft Race</Link>
      <div className="nav-links">
        <Link to="/">首页</Link>
        <Link to="/races">比赛</Link>
        {user && <Link to="/profile">个人中心</Link>}
        {user && <Link to="/team">车队</Link>}
        {user && user.role === 'single' && <Link to="/apply-manager">申请成为车队经理</Link>}
        {user && <Link to="/friends">好友</Link>}
        {user && <Link to="/global-chat">公屏聊天</Link>}
        {user && <Link to="/mods">模组支持</Link>}
        {isAdmin && <Link to="/admin">后台管理</Link>}
      </div>
      <div className="auth-buttons">
        {user ? (
          <>
            <span style={{ color: theme.light, marginRight: '1rem' }}>欢迎，{user.name}</span>
            {isAdmin && <button className="admin-btn" onClick={() => navigate('/admin')}>管理后台</button>}
            <button className="logout-btn" onClick={logout}>登出</button>
          </>
        ) : (
          <>
            <Link to="/login"><button className="login-btn">登录</button></Link>
            <Link to="/register"><button className="register-btn">注册</button></Link>
          </>
        )}
      </div>
      <button className="mobile-menu-btn">☰</button>
    </Navbar>
  )
}

export default NavbarComponent
