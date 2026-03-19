import { useState } from 'react'
import styled from 'styled-components'
import { useUser } from '../context/UserContext'
import { useRace } from '../context/RaceContext'

const ProfilePage = styled.section`
  min-height: 100vh;
  background-color: ${props => props.theme.light};
  padding: 2rem;
  padding-top: 80px;

  .container {
    max-width: 1200px;
    margin: 0 auto;

    h2 {
      font-size: 2.5rem;
      margin-bottom: 3rem;
      color: ${props => props.theme.dark};
      text-align: center;
    }

    .profile-card {
      background-color: white;
      border-radius: 10px;
      padding: 2rem;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
      margin-bottom: 2rem;

      .profile-header {
        display: flex;
        align-items: center;
        gap: 2rem;
        margin-bottom: 2rem;

        .avatar {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          background-color: ${props => props.theme.primary};
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 3rem;
          font-weight: 700;
        }

        .profile-info {
          flex: 1;

          h3 {
            font-size: 1.8rem;
            margin-bottom: 0.5rem;
            color: ${props => props.theme.dark};
          }

          p {
            font-size: 1.1rem;
            color: #666;
            margin-bottom: 0.25rem;
          }

          .user-role {
            display: inline-block;
            padding: 0.25rem 0.75rem;
            border-radius: 20px;
            font-size: 0.9rem;
            font-weight: 500;
            margin-top: 0.5rem;

            &.single {
              background-color: ${props => props.theme.info};
              color: white;
            }

            &.team_manager {
              background-color: ${props => props.theme.primary};
              color: white;
            }

            &.team_member {
              background-color: ${props => props.theme.secondary};
              color: white;
            }
          }
        }
      }
    }

    .race-history {
      background-color: white;
      border-radius: 10px;
      padding: 2rem;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);

      h3 {
        font-size: 1.5rem;
        margin-bottom: 1.5rem;
        color: ${props => props.theme.dark};
      }

      .race-list {
        .race-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem;
          border-bottom: 1px solid #ddd;

          &:last-child {
            border-bottom: none;
          }

          .race-info {
            flex: 1;

            h4 {
              font-size: 1.2rem;
              margin-bottom: 0.5rem;
              color: ${props => props.theme.dark};
            }

            p {
              font-size: 0.9rem;
              color: #666;
              margin-bottom: 0.25rem;
            }
          }

          .race-result {
            text-align: right;

            .result-status {
              font-size: 1.1rem;
              font-weight: 600;
              margin-bottom: 0.5rem;

              &.participated {
                color: ${props => props.theme.info};
              }

              &.completed {
                color: ${props => props.theme.success};
              }

              &.upcoming {
                color: ${props => props.theme.warning};
              }
            }

            .result-details {
              font-size: 0.9rem;
              color: #666;
            }
          }
        }

        .empty-message {
          text-align: center;
          padding: 3rem;
          color: #666;
        }
      }
    }
  }
`

// 模拟用户参赛历史数据
const mockRaceHistory = [
  {
    id: 1,
    name: 'Minecraft F1 Grand Prix',
    date: '2026-04-01',
    status: 'completed',
    result: '第3名',
    team: 'Mercedes-AMG Petronas'
  },
  {
    id: 2,
    name: 'Minecraft WEC Endurance Race',
    date: '2026-04-15',
    status: 'upcoming',
    result: '未开始',
    team: 'Oracle Red Bull Racing'
  },
  {
    id: 3,
    name: 'Minecraft CTCC Championship',
    date: '2026-03-15',
    status: 'completed',
    result: '第1名',
    team: 'Mercedes-AMG Petronas'
  }
]

const ProfilePageComponent = ({ theme }) => {
  const { user } = useUser()
  const { racesData } = useRace()
  const [raceHistory, setRaceHistory] = useState(mockRaceHistory)

  if (!user) {
    return <div style={{ padding: '5rem 2rem', textAlign: 'center' }}><h2>请先登录</h2></div>
  }

  return (
    <ProfilePage theme={theme}>
      <div className="container">
        <h2>个人中心</h2>
        <div className="profile-card">
          <div className="profile-header">
            <div className="avatar">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="profile-info">
              <h3>{user.name}</h3>
              <p>{user.email}</p>
              <span className={`user-role ${user.role}`}>
                {user.role === 'single' ? '普通玩家' : user.role === 'team_manager' ? '车队经理' : '车队队员'}
              </span>
            </div>
          </div>
        </div>
        <div className="race-history">
          <h3>参赛历史</h3>
          <div className="race-list">
            {raceHistory.length > 0 ? (
              raceHistory.map(race => (
                <div key={race.id} className="race-item">
                  <div className="race-info">
                    <h4>{race.name}</h4>
                    <p>日期: {race.date}</p>
                    <p>车队: {race.team}</p>
                  </div>
                  <div className="race-result">
                    <div className={`result-status ${race.status}`}>
                      {race.status === 'completed' ? '已完成' : race.status === 'upcoming' ? '即将开始' : '已参与'}
                    </div>
                    <div className="result-details">
                      {race.result}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-message">
                您还没有参与任何比赛
              </div>
            )}
          </div>
        </div>
      </div>
    </ProfilePage>
  )
}

export default ProfilePageComponent