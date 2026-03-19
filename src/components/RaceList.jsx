import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'
import { useRace } from '../context/RaceContext'
import { useUser } from '../context/UserContext'
import { useState, useEffect } from 'react'

const RaceList = styled.section`
  padding: 5rem 2rem;
  background-color: ${props => props.theme.light};
  color: ${props => props.theme.dark};

  .container {
    max-width: 1200px;
    margin: 0 auto;

    h2 {
      font-size: 2.5rem;
      margin-bottom: 3rem;
      text-align: center;
      color: ${props => props.theme.dark};
    }

    .race-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;

      .race-card {
        background-color: white;
        border-radius: 10px;
        overflow: hidden;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        transition: transform 0.3s ease;

        &:hover {
          transform: translateY(-10px);
        }

        .race-image {
          height: 200px;
          background-color: ${props => props.theme.primary};
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 3rem;
          position: relative;
          overflow: hidden;

          img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
        }

        .race-content {
          padding: 1.5rem;

          h3 {
            font-size: 1.5rem;
            margin-bottom: 0.5rem;
            color: ${props => props.theme.dark};
          }

          .race-meta {
            display: flex;
            gap: 1rem;
            margin-bottom: 1rem;
            font-size: 0.9rem;
            color: #666;

            .meta-item {
              display: flex;
              align-items: center;
              gap: 0.3rem;
            }
          }

          .race-status {
            display: inline-block;
            padding: 0.3rem 0.8rem;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: 500;
            margin-bottom: 1rem;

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

          .race-actions {
            display: flex;
            gap: 1rem;

            button {
              flex: 1;
              padding: 0.75rem;
              border: none;
              border-radius: 5px;
              font-weight: 500;
              cursor: pointer;
              transition: all 0.3s ease;

              &.detail-btn {
                background-color: ${props => props.theme.primary};
                color: white;

                &:hover {
                  background-color: ${props => props.theme.secondary};
                }
              }

              &.register-btn {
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
            }
          }
        }
      }
    }
  }
`

const RaceListComponent = ({ theme }) => {
  const [raceTypes, setRaceTypes] = useState(() => {
    const savedRaceTypes = localStorage.getItem('raceTypes')
    if (savedRaceTypes) {
      return JSON.parse(savedRaceTypes)
    }
    return [
      { id: 'f1', name: 'F1', icon: '🏎️' },
      { id: 'wec', name: 'WEC', icon: '🚗' },
      { id: 'ctcc', name: 'CTCC', icon: '🏁' },
      { id: 'gt', name: 'GT', icon: 'sports_car' },
      { id: 'motogp', name: 'MOTOGP', icon: '🏍️' },
      { id: 'fe', name: 'FE', icon: '🔋' },
      { id: 'wrc', name: 'WRC', icon: '🚙' }
    ]
  })
  
  const { racesData } = useRace()
  const { user } = useUser()
  const navigate = useNavigate()
  
  // 监听本地存储变化，更新赛事类型
  useEffect(() => {
    const handleStorageChange = () => {
      const savedRaceTypes = localStorage.getItem('raceTypes')
      if (savedRaceTypes) {
        setRaceTypes(JSON.parse(savedRaceTypes))
      }
    }
    
    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  return (
    <RaceList theme={theme} id="races">
      <div className="container">
        <h2>即将举行的比赛</h2>
        <div className="race-grid">
          {racesData.map(race => (
            <div key={race.id} className="race-card">
              <div className="race-image">
                {raceTypes.find(t => t.id === race.type)?.icon}
              </div>
              <div className="race-content">
                <h3>{race.name}</h3>
                <div className="race-meta">
                  <div className="meta-item">
                    <span>{race.date}</span>
                  </div>
                  <div className="meta-item">
                    <span>{race.time}</span>
                  </div>
                  <div className="meta-item">
                    <span>{race.currentTeams}/{race.maxTeams}队</span>
                  </div>
                </div>
                <span className={`race-status ${race.status}`}>
                  {race.status === 'open' ? '开放报名' : race.status === 'closed' ? '报名结束' : '即将开始'}
                </span>
                <div className="race-actions">
                  <button className="detail-btn" onClick={() => navigate(`/race/${race.id}`)}>详情</button>
                  <button 
                    className="register-btn" 
                    disabled={race.status !== 'open' || !user}
                    onClick={() => {
                      if (!user) {
                        navigate('/login');
                      } else {
                        navigate(`/race/${race.id}`);
                      }
                    }}
                  >
                    报名
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </RaceList>
  )
}

export default RaceListComponent
