import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import { useTeam } from '../context/TeamContext'

const TeamSelectionPage = ({ theme }) => {
  const [selectedVersion, setSelectedVersion] = useState('all')
  const { user } = useUser()
  const { teams, addTeamRequest } = useTeam()
  const navigate = useNavigate()

  const handleApply = (team) => {
    // 发送申请到车队经理
    const request = {
      id: Date.now(),
      name: user.name,
      email: user.email,
      date: new Date().toISOString().split('T')[0]
    }
    addTeamRequest(team.id, request)
    alert(`申请已发送到 ${team.name} 车队经理，等待审核`)
    navigate('/')
  }

  const filteredTeams = selectedVersion === 'all' ? teams : teams.filter(team => team.version === selectedVersion)

  return (
    <div style={{ padding: '5rem 2rem', backgroundColor: theme.light, minHeight: '100vh' }}>
      <div className="container">
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', textAlign: 'center', color: theme.dark }}>选择车队</h2>
        <p style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '1.1rem', color: '#666' }}>请选择一个车队申请加入</p>
        
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <label style={{ marginRight: '1rem', fontSize: '1.1rem', color: theme.dark }}>版本筛选：</label>
          <select
            value={selectedVersion}
            onChange={(e) => setSelectedVersion(e.target.value)}
            style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '5px', fontSize: '1rem' }}
          >
            <option value="all">全部版本</option>
            <option value="java">Java版</option>
            <option value="netease">网易版</option>
            <option value="bedrock">基岩版</option>
          </select>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {filteredTeams.map(team => (
            <div key={team.id} style={{ backgroundColor: 'white', borderRadius: '10px', padding: '2rem', boxShadow: '0 5px 15px rgba(0, 0, 0, 0.1)' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: theme.primary }}>{team.name}</h3>
              <div style={{ marginBottom: '1.5rem' }}>
                <p><strong>经理：</strong>{team.members.find(m => m.email === team.manager)?.name || '未知'}</p>
                <p><strong>版本：</strong>{team.version === 'java' ? 'Java版' : team.version === 'netease' ? '网易版' : '基岩版'}</p>
                <p><strong>队员数量：</strong>{team.members.length}人</p>
              </div>
              <h4 style={{ marginBottom: '1rem', color: theme.dark }}>队员列表：</h4>
              <ul style={{ listStyle: 'none', marginBottom: '1.5rem' }}>
                {team.members.map((member, index) => (
                  <li key={index} style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ color: theme.primary }}>•</span>
                    {member.name} {member.email === team.manager && '(经理)'}
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => handleApply(team)}
                style={{ width: '100%', padding: '0.75rem', backgroundColor: theme.primary, color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', transition: 'background-color 0.3s ease' }}
              >
                申请加入
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TeamSelectionPage
