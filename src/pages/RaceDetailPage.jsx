import { useState } from 'react'
import styled from 'styled-components'
import { useRace } from '../context/RaceContext'
import { useUser } from '../context/UserContext'
import { useTeam } from '../context/TeamContext'

const RaceDetail = styled.section`
  min-height: 100vh;
  background-color: ${props => props.theme.light};
  padding: 2rem;
  padding-top: 80px;

  .container {
    max-width: 1200px;
    margin: 0 auto;

    .race-header {
      background-color: white;
      border-radius: 10px;
      padding: 2rem;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
      margin-bottom: 2rem;

      .race-banner {
        height: 300px;
        background-color: ${props => props.theme.primary};
        border-radius: 10px;
        margin-bottom: 2rem;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 4rem;
        position: relative;
        overflow: hidden;

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }

      h1 {
        font-size: 2.5rem;
        margin-bottom: 1rem;
        color: ${props => props.theme.dark};
      }

      .race-meta {
        display: flex;
        flex-wrap: wrap;
        gap: 2rem;
        margin-bottom: 2rem;

        .meta-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 1.1rem;

          .meta-label {
            font-weight: 600;
            color: ${props => props.theme.dark};
          }

          .meta-value {
            color: #666;
          }
        }
      }

      .race-description {
        margin-bottom: 2rem;
        line-height: 1.6;
        color: #666;
      }

      .race-status {
        display: inline-block;
        padding: 0.5rem 1rem;
        border-radius: 20px;
        font-size: 1rem;
        font-weight: 500;

        &.open {
          background-color: ${props => props.theme.success};
          color: white;
        }

        &.closed {
          background-color: ${props => props.theme.danger};
          color: white;
        }

        &.upcoming {
          background-color: ${props => props.theme.warning};
          color: ${props => props.theme.dark};
        }
      }
    }

    .registration-form {
      background-color: white;
      border-radius: 10px;
      padding: 2rem;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);

      h2 {
        font-size: 1.8rem;
        margin-bottom: 2rem;
        color: ${props => props.theme.dark};
      }

      .team-form {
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

        .team-members {
          margin-bottom: 2rem;

          h3 {
            font-size: 1.3rem;
            margin-bottom: 1rem;
            color: ${props => props.theme.dark};
          }

          .member-forms {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 1.5rem;

            .member-form {
              background-color: ${props => props.theme.light};
              padding: 1.5rem;
              border-radius: 5px;

              h4 {
                font-size: 1.1rem;
                margin-bottom: 1rem;
                color: ${props => props.theme.dark};
              }
            }
          }
        }

        .form-actions {
          margin-top: 2rem;

          button {
            padding: 0.75rem 1.5rem;
            border: none;
            border-radius: 5px;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.3s ease;

            &.submit-btn {
              background-color: ${props => props.theme.success};
              color: white;

              &:hover {
                background-color: #229954;
              }

              &:disabled {
                background-color: #95a5a6;
                cursor: not-allowed;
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
  }
`

const RaceDetailPage = ({ theme, raceId }) => {
  const [teamForm, setTeamForm] = useState({
    teamName: '',
    vehicleId: '',
    members: [
      { name: '', uuid: '' },
      { name: '', uuid: '' }
    ]
  })
  const [individualForm, setIndividualForm] = useState({
    name: '',
    uuid: ''
  })
  const [selectedVersion, setSelectedVersion] = useState('java')
  const [selectedTeam, setSelectedTeam] = useState(null)
  const { racesData, registerTeam, vehicles } = useRace()
  const { user } = useUser()
  const { teams } = useTeam()
  const race = racesData.find(r => r.id === parseInt(raceId))

  if (!race) {
    return <div style={{ padding: '5rem 2rem', textAlign: 'center' }}><h2>比赛不存在</h2></div>
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    if (name.startsWith('member')) {
      const [, index, field] = name.split('-')
      setTeamForm(prev => ({
        ...prev,
        members: prev.members.map((member, i) => 
          i === parseInt(index) ? { ...member, [field]: value } : member
        )
      }))
    } else if (name.startsWith('individual')) {
      const [, field] = name.split('-')
      setIndividualForm(prev => ({
        ...prev,
        [field]: value
      }))
    } else {
      setTeamForm(prev => ({
        ...prev,
        [name]: value
      }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // 模拟报名
    if (user.role === 'single') {
      registerTeam(race.id, individualForm)
    } else {
      registerTeam(race.id, teamForm)
    }
    alert('报名成功！')
  }

  return (
    <RaceDetail theme={theme}>
      <div className="container">
        <div className="race-header">
          <div className="race-banner">
            🏎️
          </div>
          <h1>{race.name}</h1>
          <div className="race-meta">
            <div className="meta-item">
              <span className="meta-label">比赛类型：</span>
              <span className="meta-value">{race.type.toUpperCase()}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">比赛日期：</span>
              <span className="meta-value">{race.date}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">比赛时间：</span>
              <span className="meta-value">{race.time}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">队伍限制：</span>
              <span className="meta-value">{race.maxTeams}队</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">每队人数：</span>
              <span className="meta-value">{race.teamSize}人</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">当前报名：</span>
              <span className="meta-value">{race.currentTeams}队</span>
            </div>
            {race.fee > 0 && (
              <div className="meta-item">
                <span className="meta-label">报名费用：</span>
                <span className="meta-value">{race.fee}元</span>
              </div>
            )}
            {race.registrationDeadline && (
              <div className="meta-item">
                <span className="meta-label">报名截止：</span>
                <span className="meta-value">{new Date(race.registrationDeadline).toLocaleString()}</span>
              </div>
            )}
          </div>
          <div className="race-description">
            {race.description}
          </div>
          {race.rules && (
            <div className="race-rules" style={{ marginBottom: '2rem' }}>
              <h3 style={{ marginBottom: '1rem', color: theme.dark }}>比赛规则</h3>
              <p style={{ lineHeight: '1.6', color: '#666' }}>{race.rules}</p>
            </div>
          )}
          {race.rewards && (
            <div className="race-rewards" style={{ marginBottom: '2rem' }}>
              <h3 style={{ marginBottom: '1rem', color: theme.dark }}>奖励设置</h3>
              <p style={{ lineHeight: '1.6', color: '#666' }}>{race.rewards}</p>
            </div>
          )}
          <span className={`race-status ${race.status}`}>
            {race.status === 'open' ? '开放报名' : race.status === 'closed' ? '报名结束' : '即将开始'}
          </span>
        </div>
        {race.status === 'open' && user && (
          <div className="registration-form">
            {user.role === 'single' ? (
              <>
                <h2>个人报名</h2>
                <form onSubmit={handleSubmit} className="team-form">
                  <div className="form-group">
                    <label htmlFor="individual-name">姓名</label>
                    <input
                      type="text"
                      id="individual-name"
                      name="individual-name"
                      value={individualForm.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="individual-uuid">Minecraft UUID</label>
                    <input
                      type="text"
                      id="individual-uuid"
                      name="individual-uuid"
                      value={individualForm.uuid}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-actions">
                    <button type="submit" className="submit-btn">提交报名</button>
                    <button type="button" className="cancel-btn">取消</button>
                  </div>
                </form>
              </>
            ) : (
              <>
                <h2>车队报名</h2>
                <form onSubmit={handleSubmit} className="team-form">
                  <div className="form-group">
                    <label htmlFor="version">版本选择</label>
                    <select
                      id="version"
                      name="version"
                      value={selectedVersion}
                      onChange={(e) => {
                        setSelectedVersion(e.target.value)
                        setSelectedTeam(null)
                      }}
                      style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '5px', fontSize: '1rem' }}
                      required
                    >
                      <option value="java">Java版</option>
                      <option value="netease">网易版</option>
                      <option value="bedrock">基岩版</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="team">选择车队</label>
                    <select
                      id="team"
                      name="team"
                      value={selectedTeam || ''}
                      onChange={(e) => {
                        const teamId = parseInt(e.target.value)
                        const team = teams.find(t => t.id === teamId)
                        if (team) {
                          setSelectedTeam(teamId)
                          setTeamForm({
                            teamName: team.name,
                            vehicleId: '',
                            members: team.members.map(member => ({ name: member.name, uuid: '' }))
                          })
                        }
                      }}
                      style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '5px', fontSize: '1rem' }}
                      required
                    >
                      <option value="">请选择车队</option>
                      {teams.filter(team => team.version === selectedVersion).map(team => (
                        <option key={team.id} value={team.id}>{team.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="vehicle">选择车辆</label>
                    <select
                      id="vehicle"
                      name="vehicle"
                      value={teamForm.vehicleId || ''}
                      onChange={(e) => {
                        setTeamForm(prev => ({
                          ...prev,
                          vehicleId: e.target.value
                        }))
                      }}
                      style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '5px', fontSize: '1rem' }}
                      required
                    >
                      <option value="">请选择车辆</option>
                      {vehicles.filter(vehicle => vehicle.type === race.type).map(vehicle => (
                        <option key={vehicle.id} value={vehicle.id}>{vehicle.name} ({vehicle.speed}速度, {vehicle.handling}操控, {vehicle.acceleration}加速度)</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="teamName">队伍名称</label>
                    <input
                      type="text"
                      id="teamName"
                      name="teamName"
                      value={teamForm.teamName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="team-members">
                    <h3>队员信息</h3>
                    <div className="member-forms">
                      {Array.from({ length: race.teamSize }).map((_, index) => (
                        <div key={index} className="member-form">
                          <h4>队员 {index + 1}</h4>
                          <div className="form-group">
                            <label htmlFor={`member-${index}-name`}>姓名</label>
                            <input
                              type="text"
                              id={`member-${index}-name`}
                              name={`member-${index}-name`}
                              value={teamForm.members[index]?.name || ''}
                              onChange={handleInputChange}
                              required
                            />
                          </div>
                          <div className="form-group">
                            <label htmlFor={`member-${index}-uuid`}>Minecraft UUID</label>
                            <input
                              type="text"
                              id={`member-${index}-uuid`}
                              name={`member-${index}-uuid`}
                              value={teamForm.members[index]?.uuid || ''}
                              onChange={handleInputChange}
                              required
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="form-actions">
                    <button type="submit" className="submit-btn">提交报名</button>
                    <button type="button" className="cancel-btn">取消</button>
                  </div>
                </form>
              </>
            )}
          </div>
        )}
      </div>
    </RaceDetail>
  )
}

export default RaceDetailPage
