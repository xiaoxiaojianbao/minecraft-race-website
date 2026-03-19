import { createContext, useState, useContext, useEffect } from 'react'

const TeamContext = createContext()

export const useTeam = () => {
  const context = useContext(TeamContext)
  if (!context) {
    throw new Error('useTeam must be used within TeamProvider')
  }
  return context
}

export const TeamProvider = ({ children }) => {
  const [teams, setTeams] = useState(() => {
    const savedTeams = localStorage.getItem('teams')
    if (savedTeams) {
      return JSON.parse(savedTeams)
    }
    // 默认车队数据
    return [
      {
        id: 1,
        name: 'Mercedes-AMG Petronas',
        manager: 'admin@example.com',
        version: 'java', // java, netease, bedrock
        members: [
          { name: 'Lewis Hamilton', email: 'lewis@example.com' },
          { name: 'George Russell', email: 'george@example.com' }
        ],
        requests: []
      },
      {
        id: 2,
        name: 'Oracle Red Bull Racing',
        manager: 'manager@example.com',
        version: 'java',
        members: [
          { name: 'Max Verstappen', email: 'max@example.com' },
          { name: 'Sergio Perez', email: 'sergio@example.com' }
        ],
        requests: []
      }
    ]
  })
  
  const [managerRequests, setManagerRequests] = useState(() => {
    const savedRequests = localStorage.getItem('managerRequests')
    if (savedRequests) {
      return JSON.parse(savedRequests)
    }
    return []
  })

  useEffect(() => {
    localStorage.setItem('teams', JSON.stringify(teams))
  }, [teams])
  
  useEffect(() => {
    localStorage.setItem('managerRequests', JSON.stringify(managerRequests))
  }, [managerRequests])

  const addTeam = (teamData) => {
    const newTeam = {
      ...teamData,
      id: teams.length + 1,
      version: teamData.version || 'java',
      members: teamData.members || [],
      requests: []
    }
    setTeams([...teams, newTeam])
    return newTeam
  }

  const updateTeam = (updatedTeam) => {
    setTeams(teams.map(team => 
      team.id === updatedTeam.id ? updatedTeam : team
    ))
  }

  const addTeamRequest = (teamId, request) => {
    setTeams(teams.map(team => {
      if (team.id === teamId) {
        return {
          ...team,
          requests: [...team.requests, request]
        }
      }
      return team
    }))
  }

  const acceptTeamRequest = (teamId, requestId) => {
    setTeams(teams.map(team => {
      if (team.id === teamId) {
        const request = team.requests.find(r => r.id === requestId)
        if (request) {
          return {
            ...team,
            members: [...team.members, { name: request.name, email: request.email }],
            requests: team.requests.filter(r => r.id !== requestId)
          }
        }
      }
      return team
    }))
  }

  const rejectTeamRequest = (teamId, requestId) => {
    setTeams(teams.map(team => {
      if (team.id === teamId) {
        return {
         ...team,
         requests: team.requests.filter(r => r.id !== requestId)
       }
     }
     return team
   }))
 }

  // 申请成为车队经理
  const addManagerRequest = (userData, teamData) => {
    const newRequest = {
      id: Date.now(),
      userId: userData.email,
      userName: userData.name,
      teamName: teamData.name,
      teamVersion: teamData.version,
      date: new Date().toISOString(),
      status: 'pending' // pending, approved, rejected
    }
    setManagerRequests([...managerRequests, newRequest])
    return newRequest
  }

  // 接受车队经理申请
  const acceptManagerRequest = (requestId, userData) => {
    const request = managerRequests.find(r => r.id === requestId)
    if (request) {
      // 创建新车队
      const newTeam = {
        id: teams.length + 1,
        name: request.teamName,
        version: request.teamVersion,
        manager: request.userId,
        members: [{ name: request.userName, email: request.userId }],
        requests: []
      }
      setTeams([...teams, newTeam])
      
      // 更新申请状态
      setManagerRequests(managerRequests.map(r => 
        r.id === requestId ? { ...r, status: 'approved' } : r
      ))
      
      return newTeam
    }
  }

  // 拒绝车队经理申请
  const rejectManagerRequest = (requestId) => {
    setManagerRequests(managerRequests.map(r => 
      r.id === requestId ? { ...r, status: 'rejected' } : r
    ))
  }

return (
  <TeamContext.Provider value={{ 
    teams, 
    setTeams, 
    addTeam, 
    updateTeam, 
    addTeamRequest, 
    acceptTeamRequest, 
    rejectTeamRequest,
    managerRequests,
    addManagerRequest,
    acceptManagerRequest,
    rejectManagerRequest
  }}>
    {children}
  </TeamContext.Provider>
)
}
