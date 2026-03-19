import { createContext, useState, useContext, useEffect } from 'react'

const RaceContext = createContext()

export const useRace = () => {
  const context = useContext(RaceContext)
  if (!context) {
    throw new Error('useRace must be used within RaceProvider')
  }
  return context
}

export const RaceProvider = ({ children }) => {
  const [racesData, setRacesData] = useState(() => {
    const savedRaces = localStorage.getItem('races')
    if (savedRaces) {
      return JSON.parse(savedRaces)
    }
    // 默认比赛数据
    return [
      {
        id: 1,
        name: 'Minecraft F1 Grand Prix',
        type: 'f1',
        date: '2026-04-01',
        time: '14:00',
        description: '一场激动人心的Minecraft F1赛车比赛，体验速度与激情！',
        maxTeams: 30,
        teamSize: 2,
        currentTeams: 15,
        status: 'open'
      },
      {
        id: 2,
        name: 'Minecraft WEC Endurance Race',
        type: 'wec',
        date: '2026-04-15',
        time: '10:00',
        description: '考验耐力与团队合作的WEC endurance race，挑战极限！',
        maxTeams: 30,
        teamSize: 3,
        currentTeams: 25,
        status: 'open'
      },
      {
        id: 3,
        name: 'Minecraft CTCC Championship',
        type: 'ctcc',
        date: '2026-04-29',
        time: '16:00',
        description: 'CTCC中国房车锦标赛，感受专业赛车的魅力！',
        maxTeams: 30,
        teamSize: 3,
        currentTeams: 30,
        status: 'closed'
      },
      {
        id: 4,
        name: 'Minecraft GT Supercar Challenge',
        type: 'gt',
        date: '2026-05-13',
        time: '12:00',
        description: '超级跑车挑战，体验速度与奢华！',
        maxTeams: 30,
        teamSize: 3,
        currentTeams: 0,
        status: 'upcoming'
      }
    ]
  })

  const [vehicles, setVehicles] = useState(() => {
    const savedVehicles = localStorage.getItem('vehicles')
    if (savedVehicles) {
      return JSON.parse(savedVehicles)
    }
    // 默认车辆数据
    return [
      { id: 1, name: 'F1赛车', type: 'f1', speed: 100, handling: 80, acceleration: 90, image: '🏎️' },
      { id: 2, name: '耐力赛车', type: 'wec', speed: 90, handling: 70, acceleration: 80, image: '🚗' },
      { id: 3, name: '房车', type: 'ctcc', speed: 80, handling: 60, acceleration: 70, image: '🚙' },
      { id: 4, name: '超级跑车', type: 'gt', speed: 110, handling: 90, acceleration: 100, image: 'sports_car' }
    ]
  })

  const [mods, setMods] = useState(() => {
    const savedMods = localStorage.getItem('mods')
    if (savedMods) {
      return JSON.parse(savedMods)
    }
    // 默认模组数据
    return [
      { id: 1, name: 'F1模组', version: '1.0', description: 'F1赛车模组，包含各种F1赛车和赛道', downloadLink: '#' },
      { id: 2, name: 'WEC模组', version: '1.0', description: 'WEC耐力赛模组，包含耐力赛车和赛道', downloadLink: '#' },
      { id: 3, name: 'CTCC模组', version: '1.0', description: 'CTCC房车赛模组，包含房车和赛道', downloadLink: '#' },
      { id: 4, name: 'GT模组', version: '1.0', description: 'GT超级跑车模组，包含超级跑车和赛道', downloadLink: '#' }
    ]
  })

  useEffect(() => {
    localStorage.setItem('races', JSON.stringify(racesData))
  }, [racesData])

  useEffect(() => {
    localStorage.setItem('vehicles', JSON.stringify(vehicles))
  }, [vehicles])

  useEffect(() => {
    localStorage.setItem('mods', JSON.stringify(mods))
  }, [mods])

  const addRace = (raceData) => {
    if (raceData.id) {
      // 编辑现有比赛
      setRacesData(racesData.map(race => 
        race.id === raceData.id ? raceData : race
      ))
    } else {
      // 添加新比赛
      const newRace = {
        ...raceData,
        id: racesData.length + 1,
        currentTeams: 0,
        status: 'upcoming'
      }
      setRacesData([...racesData, newRace])
    }
  }

  const deleteRace = (raceId) => {
    setRacesData(racesData.filter(race => race.id !== raceId))
  }

  const registerTeam = (raceId, teamData) => {
    setRacesData(racesData.map(race => {
      if (race.id === raceId && race.currentTeams < race.maxTeams) {
        return {
          ...race,
          currentTeams: race.currentTeams + 1,
          status: race.currentTeams + 1 >= race.maxTeams ? 'closed' : race.status
        }
      }
      return race
    }))
  }

  // 车辆管理函数
  const addVehicle = (vehicleData) => {
    if (vehicleData.id) {
      // 编辑现有车辆
      setVehicles(vehicles.map(vehicle => 
        vehicle.id === vehicleData.id ? vehicleData : vehicle
      ))
    } else {
      // 添加新车辆
      const newVehicle = {
        ...vehicleData,
        id: vehicles.length + 1
      }
      setVehicles([...vehicles, newVehicle])
    }
  }

  const deleteVehicle = (vehicleId) => {
    setVehicles(vehicles.filter(vehicle => vehicle.id !== vehicleId))
  }

  // 模组管理函数
  const addMod = (modData) => {
    if (modData.id) {
      // 编辑现有模组
      setMods(mods.map(mod => 
        mod.id === modData.id ? modData : mod
      ))
    } else {
      // 添加新模组
      const newMod = {
        ...modData,
        id: mods.length + 1
      }
      setMods([...mods, newMod])
    }
  }

  const deleteMod = (modId) => {
    setMods(mods.filter(mod => mod.id !== modId))
  }

  return (
    <RaceContext.Provider value={{ 
      racesData, 
      addRace, 
      deleteRace, 
      registerTeam,
      vehicles,
      addVehicle,
      deleteVehicle,
      mods,
      addMod,
      deleteMod
    }}>
      {children}
    </RaceContext.Provider>
  )
}
