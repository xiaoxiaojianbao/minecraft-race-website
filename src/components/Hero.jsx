import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'

const Hero = styled.section`
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, ${props => props.theme.primary} 0%, ${props => props.theme.secondary} 100%);
  color: white;
  text-align: center;
  position: relative;
  overflow: hidden;

  .hero-content {
    z-index: 2;
    max-width: 800px;
    padding: 0 2rem;

    h1 {
      font-size: 4rem;
      margin-bottom: 1rem;
      line-height: 1.2;

      @media (max-width: ${props => props.theme.breakpoints.tablet}) {
        font-size: 3rem;
      }

      @media (max-width: ${props => props.theme.breakpoints.mobile}) {
        font-size: 2.5rem;
      }
    }

    p {
      font-size: 1.5rem;
      margin-bottom: 2rem;

      @media (max-width: ${props => props.theme.breakpoints.mobile}) {
        font-size: 1.2rem;
      }
    }

    .cta-button {
      background-color: white;
      color: ${props => props.theme.primary};
      padding: 1rem 2rem;
      border: none;
      border-radius: 50px;
      font-size: 1.1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-3px);
        box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
      }
    }
  }

  .hero-bg {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image: url('https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minecraft%20race%20track%20with%20cars%20and%20spectators&image_size=landscape_16_9');
    background-size: cover;
    background-position: center;
    opacity: 0.2;
  }
`

const HeroComponent = ({ theme }) => {
  const navigate = useNavigate()

  return (
    <Hero theme={theme} id="home">
      <div className="hero-bg"></div>
      <div className="hero-content">
        <h1>Minecraft 赛车比赛</h1>
        <p>参与激动人心的Minecraft赛车比赛，体验速度与激情！</p>
        <button className="cta-button" onClick={() => navigate('/races')}>立即报名</button>
      </div>
    </Hero>
  )
}

export default HeroComponent
