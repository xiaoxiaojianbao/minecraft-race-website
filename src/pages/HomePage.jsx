import HeroComponent from '../components/Hero'
import RaceListComponent from '../components/RaceList'

const HomePage = ({ theme }) => {
  return (
    <>
      <HeroComponent theme={theme} />
      <RaceListComponent theme={theme} />
    </>
  )
}

export default HomePage
