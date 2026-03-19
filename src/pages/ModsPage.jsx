import styled from 'styled-components'
import { useRace } from '../context/RaceContext'

const ModsPage = styled.section`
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

    .mods-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;

      .mod-card {
        background-color: white;
        border-radius: 10px;
        padding: 2rem;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        transition: transform 0.3s ease, box-shadow 0.3s ease;

        &:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
        }

        h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
          color: ${props => props.theme.primary};
        }

        .mod-info {
          margin-bottom: 1.5rem;

          p {
            margin-bottom: 0.5rem;
            color: #666;

            strong {
              color: ${props => props.theme.dark};
            }
          }
        }

        .mod-description {
          margin-bottom: 2rem;
          line-height: 1.6;
          color: #666;
        }

        .download-link {
          display: inline-block;
          padding: 0.75rem 1.5rem;
          background-color: ${props => props.theme.primary};
          color: white;
          text-decoration: none;
          border-radius: 5px;
          font-weight: 500;
          transition: background-color 0.3s ease;

          &:hover {
            background-color: ${props => props.theme.secondary};
          }
        }
      }
    }
  }
`

const ModsPageComponent = ({ theme }) => {
  const { mods } = useRace()

  return (
    <ModsPage theme={theme}>
      <div className="container">
        <h2>模组支持</h2>
        <div className="mods-grid">
          {mods.map(mod => (
            <div key={mod.id} className="mod-card">
              <h3>{mod.name}</h3>
              <div className="mod-info">
                <p><strong>版本：</strong>{mod.version}</p>
              </div>
              <div className="mod-description">
                {mod.description}
              </div>
              <a href={mod.downloadLink} className="download-link" target="_blank" rel="noopener noreferrer">
                下载模组
              </a>
            </div>
          ))}
        </div>
      </div>
    </ModsPage>
  )
}

export default ModsPageComponent