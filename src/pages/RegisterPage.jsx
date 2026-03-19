import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styled from 'styled-components'
import { useUser } from '../context/UserContext'
import { useTeam } from '../context/TeamContext'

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

      input,
      select {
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

const RegisterPage = ({ theme }) => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [passwordStrength, setPasswordStrength] = useState('')
  const { register } = useUser()
  const navigate = useNavigate()

  // 密码强度验证
  const checkPasswordStrength = (pwd) => {
    let strength = 0
    if (pwd.length >= 8) strength++
    if (pwd.match(/[A-Z]/)) strength++
    if (pwd.match(/[a-z]/)) strength++
    if (pwd.match(/[0-9]/)) strength++
    if (pwd.match(/[^A-Za-z0-9]/)) strength++
    
    switch (strength) {
      case 0: setPasswordStrength(''); break
      case 1: setPasswordStrength('弱'); break
      case 2: setPasswordStrength('中等'); break
      case 3: setPasswordStrength('强'); break
      case 4: setPasswordStrength('很强'); break
      case 5: setPasswordStrength('极强'); break
      default: setPasswordStrength('')
    }
  }

  const handlePasswordChange = (e) => {
    setPassword(e.target.value)
    checkPasswordStrength(e.target.value)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // 验证邮箱格式
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setError('请输入有效的邮箱地址')
      return
    }
    
    // 验证密码强度
    if (password.length < 8) {
      setError('密码长度至少为8位')
      return
    }
    
    // 验证密码是否一致
    if (password !== confirmPassword) {
      setError('两次输入的密码不一致')
      return
    }
    
    if (register(email, password, name)) {
      navigate('/')
    } else {
      setError('注册失败，请检查输入')
    }
  }

  return (
    <AuthForm theme={theme}>
      <div className="form-container">
        <h2>注册</h2>
        {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">姓名</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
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
              onChange={handlePasswordChange}
              required
            />
            {password && (
              <div style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
                密码强度: <span style={{ 
                  color: passwordStrength === '弱' ? '#e74c3c' : 
                         passwordStrength === '中等' ? '#f39c12' : 
                         passwordStrength === '强' ? '#27ae60' : 
                         passwordStrength === '很强' ? '#2980b9' : '#16a085' 
                }}>
                  {passwordStrength}
                </span>
              </div>
            )}
          </div>
          <div className="form-group">
            <label htmlFor="confirmPassword">确认密码</label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <div className="form-actions">
            <button type="submit">注册</button>
            <div className="form-switch">
              已有账号？ <Link to="/login">立即登录</Link>
            </div>
          </div>
        </form>
      </div>
    </AuthForm>
  )
}

export default RegisterPage
