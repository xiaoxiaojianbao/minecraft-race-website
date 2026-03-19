import { useState } from 'react'
import styled from 'styled-components'
import { useUser } from '../context/UserContext'
import { useTeam } from '../context/TeamContext'

const ApplicationForm = styled.section`
  min-height: 100vh;
  background-color: ${props => props.theme.light};
  padding: 2rem;
  padding-top: 80px;

  .container {
    max-width: 600px;
    margin: 0 auto;

    h2 {
      font-size: 2.5rem;
      margin-bottom: 3rem;
      color: ${props => props.theme.dark};
      text-align: center;
    }

    .form-container {
      background-color: white;
      border-radius: 10px;
      padding: 2rem;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);

      h3 {
        font-size: 1.5rem;
        margin-bottom: 1.5rem;
        color: ${props => props.theme.primary};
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
          padding: 0.75rem 1.5rem;
          border: none;
          border-radius: 5px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.3s ease;

          &.submit-btn {
            background-color: ${props => props.theme.primary};
            color: white;

            &:hover {
              background-color: ${props => props.theme.secondary};
            }
          }

          &.cancel-btn {
            background-color: #95a5a6;
            color: white;
            margin-left: 1rem;

            &:hover {
              background-color: #7f8c8d;
            }
          }
        }
      }
    }
  }
`

const ManagerApplicationPage = ({ theme }) => {
  const [teamName, setTeamName] = useState('')
  const [teamVersion, setTeamVersion] = useState('java')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const { user } = useUser()
  const { addManagerRequest } = useTeam()

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!teamName) {
      setError('请输入车队名称')
      return
    }

    const teamData = {
      name: teamName,
      version: teamVersion
    }

    addManagerRequest(user, teamData)
    setSuccess('申请已提交，请等待管理员审核')
    setTeamName('')
    setTeamVersion('java')
    setError('')
  }

  return (
    <ApplicationForm theme={theme}>
      <div className="container">
        <h2>申请成为车队经理</h2>
        <div className="form-container">
          <h3>创建车队申请</h3>
          {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}
          {success && <div style={{ color: 'green', marginBottom: '1rem' }}>{success}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="teamName">车队名称</label>
              <input
                type="text"
                id="teamName"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="teamVersion">车队版本</label>
              <select
                id="teamVersion"
                value={teamVersion}
                onChange={(e) => setTeamVersion(e.target.value)}
                required
              >
                <option value="java">Java版</option>
                <option value="netease">网易版</option>
                <option value="bedrock">基岩版</option>
              </select>
            </div>
            <div className="form-actions">
              <button type="submit" className="submit-btn">提交申请</button>
            </div>
          </form>
        </div>
      </div>
    </ApplicationForm>
  )
}

export default ManagerApplicationPage