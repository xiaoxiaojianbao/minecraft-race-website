import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'
import { useUser } from '../context/UserContext'
import { useTeam } from '../context/TeamContext'

const CareerSelectionPage = styled.section`
  min-height: 100vh;
  background-color: ${props => props.theme.light};
  padding: 2rem;
  padding-top: 80px;

  .container {
    max-width: 800px;
    margin: 0 auto;

    h2 {
      font-size: 2.5rem;
      margin-bottom: 3rem;
      color: ${props => props.theme.dark};
      text-align: center;
    }

    .career-options {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
      margin-bottom: 3rem;

      .career-card {
        background-color: white;
        border-radius: 10px;
        padding: 2rem;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        transition: transform 0.3s ease, box-shadow 0.3s ease;

        &:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
        }

        .career-icon {
          font-size: 3rem;
          margin-bottom: 1.5rem;
          text-align: center;
        }

        h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
          color: ${props => props.theme.primary};
          text-align: center;
        }

        p {
          margin-bottom: 2rem;
          color: #666;
          text-align: center;
        }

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
      }
    }

    .team-form {
      background-color: white;
      border-radius: 10px;
      padding: 2rem;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
      margin-top: 2rem;

      h3 {
        font-size: 1.5rem;
        margin-bottom: 1.5rem;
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
        display: flex;
        gap: 1rem;

        button {
          padding: 0.75rem 1.5rem;
          border: none;
          border-radius: 5px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.3s ease;

          &.create-btn {
            background-color: ${props => props.theme.primary};
            color: white;

            &:hover {
              background-color: ${props => props.theme.secondary};
            }
          }

          &.cancel-btn {
            background-color: #95a5a6;
            color: white;

            &:hover {
              background-color: #7f8c8d;
            }
          }
        }
      }
    }
  }
`

const CareerSelectionPageComponent = ({ theme }) => {
  const [showTeamForm, setShowTeamForm] = useState(false)
  const [teamName, setTeamName] = useState('')
  const [teamVersion, setTeamVersion] = useState('java')
  const { user, setUser } = useUser()
  const { teams, setTeams } = useTeam()
  const navigate = useNavigate()

  const handleCareerSelect = (career) => {
    if (career === 'team_manager') {
      setShowTeamForm(true)
    } else if (career === 'team_member') {
      // 更新用户角色为车队队员
      const updatedUser = { ...user, role: 'team_member' }
      setUser(updatedUser)
      localStorage.setItem('user', JSON.stringify(updatedUser))
      // 跳转到车队选择页面
      navigate('/team-selection')
    } else {
      // 保持为普通玩家
      const updatedUser = { ...user, role: 'single' }
      setUser(updatedUser)
      localStorage.setItem('user', JSON.stringify(updatedUser))
      navigate('/')
    }
  }

  const handleCreateTeam = () => {
    if (teamName) {
      // 创建新车队
      const newTeam = {
        id: teams.length + 1,
        name: teamName,
        version: teamVersion,
        manager: user.email,
        members: [{ name: user.name, email: user.email }],
        requests: []
      }
      setTeams([...teams, newTeam])
      
      // 更新用户角色为车队经理
      const updatedUser = { ...user, role: 'team_manager', teamId: newTeam.id }
      setUser(updatedUser)
      localStorage.setItem('user', JSON.stringify(updatedUser))
      
      navigate('/')
    }
  }

  return (
    <CareerSelectionPage theme={theme}>
      <div className="container">
        <h2>选择职业</h2>
        <div className="career-options">
          <div className="career-card">
            <div className="career-icon">🏎️</div>
            <h3>普通玩家</h3>
            <p>以个人身份参加比赛，自由选择参赛项目</p>
            <button onClick={() => handleCareerSelect('single')}>选择</button>
          </div>
          <div className="career-card">
            <div className="career-icon">👥</div>
            <h3>车队经理</h3>
            <p>创建并管理自己的车队，招募队员参加比赛</p>
            <button onClick={() => handleCareerSelect('team_manager')}>选择</button>
          </div>
          <div className="career-card">
            <div className="career-icon">👤</div>
            <h3>车队队员</h3>
            <p>加入现有车队，与队友一起参加比赛</p>
            <button onClick={() => handleCareerSelect('team_member')}>选择</button>
          </div>
        </div>
        
        {showTeamForm && (
          <div className="team-form">
            <h3>创建车队</h3>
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
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #ddd',
                  borderRadius: '5px',
                  fontSize: '1rem'
                }}
              >
                <option value="java">Java版</option>
                <option value="netease">网易版</option>
                <option value="bedrock">基岩版</option>
              </select>
            </div>
            <div className="form-actions">
              <button className="create-btn" onClick={handleCreateTeam}>创建车队</button>
              <button className="cancel-btn" onClick={() => setShowTeamForm(false)}>取消</button>
            </div>
          </div>
        )}
      </div>
    </CareerSelectionPage>
  )
}

export default CareerSelectionPageComponent