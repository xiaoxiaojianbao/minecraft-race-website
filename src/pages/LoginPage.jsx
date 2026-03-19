import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styled from 'styled-components'
import { useUser } from '../context/UserContext'

const AuthForm = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, ${props => props.theme.primary} 0%, ${props => props.theme.secondary} 100%);
  padding: 2rem;

  .form-container {
    background-color: white;
    border-radius: 10px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    padding: 2rem;
    width: 100%;
    max-width: 400px;

    h2 {
      font-size: 2rem;
      margin-bottom: 2rem;
      text-align: center;
      color: ${props => props.theme.dark};
    }

    .form-group {
      margin-bottom: 1.5rem;

      label {
        display: block;
        margin-bottom: 0.5rem;
        font-weight: 500;
        color: ${props => props.theme.dark};
      }

      input {
        width: 100%;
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
    }

    .form-actions {
      margin-top: 2rem;

      button {
        width: 100%;
        padding: 0.75rem;
        background-color: ${props => props.theme.primary};
        color: white;
        border: none;
        border-radius: 5px;
        font-size: 1rem;
        font-weight: 600;
        cursor: pointer;
        transition: background-color 0.3s ease;

        &:hover {
          background-color: ${props => props.theme.secondary};
        }
      }

      .form-switch {
        margin-top: 1rem;
        text-align: center;
        font-size: 0.9rem;

        a {
          color: ${props => props.theme.primary};
          text-decoration: none;
          font-weight: 500;

          &:hover {
            text-decoration: underline;
          }
        }
      }
    }
  }
`

const LoginPage = ({ theme }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { login } = useUser()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (login(email, password)) {
      // 登录成功，重定向到主页
      navigate('/')
    } else {
      setError('邮箱或密码错误')
    }
  }

  return (
    <AuthForm theme={theme}>
      <div className="form-container">
        <h2>登录</h2>
        {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">邮箱</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">密码</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="form-actions">
            <button type="submit">登录</button>
            <div className="form-switch">
              还没有账号？ <Link to="/register">立即注册</Link>
            </div>
          </div>
        </form>
      </div>
    </AuthForm>
  )
}

export default LoginPage
