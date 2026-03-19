import { useState } from 'react'
import { useUser } from '../context/UserContext'
import { useTeam } from '../context/TeamContext'

const TeamManagementPage = ({ theme }) => {
  const [activeTab, setActiveTab] = useState('members') // members, requests
  const { user } = useUser()
  const { teams, acceptTeamRequest, rejectTeamRequest } = useTeam()
  const userTeam = teams.find(team => team.manager === user.email)

  if (!userTeam) {
    return <div style={{ padding: '5rem 2rem', textAlign: 'center' }}><h2>您不是任何车队的经理</h2></div>
  }

  return (
    <div style={{ padding: '5rem 2rem', backgroundColor: theme.light, minHeight: '100vh' }}>
      <div className="container">
        <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center', color: theme.dark }}>车队管理</h2>
        <h3 style={{ fontSize: '1.8rem', marginBottom: '2rem', textAlign: 'center', color: theme.primary }}>{userTeam.name}</h3>
        
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem', justifyContent: 'center' }}>
          <button
            onClick={() => setActiveTab('members')}
            style={{
              padding: '0.75rem 1.5rem',
              border: 'none',
              borderRadius: '5px',
              fontSize: '1rem',
              fontWeight: '500',
              cursor: 'pointer',
              backgroundColor: activeTab === 'members' ? theme.primary : '#95a5a6',
              color: 'white',
              transition: 'background-color 0.3s ease'
            }}
          >
            队员管理
          </button>
          <button
            onClick={() => setActiveTab('requests')}
            style={{
              padding: '0.75rem 1.5rem',
              border: 'none',
              borderRadius: '5px',
              fontSize: '1rem',
              fontWeight: '500',
              cursor: 'pointer',
              backgroundColor: activeTab === 'requests' ? theme.primary : '#95a5a6',
              color: 'white',
              transition: 'background-color 0.3s ease'
            }}
          >
            申请管理 ({userTeam.requests.length})
          </button>
        </div>

        {activeTab === 'members' ? (
          <div style={{ backgroundColor: 'white', borderRadius: '10px', padding: '2rem', boxShadow: '0 5px 15px rgba(0, 0, 0, 0.1)' }}>
            <h4 style={{ marginBottom: '1.5rem', color: theme.dark }}>队员列表</h4>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #ddd', backgroundColor: theme.light }}>姓名</th>
                  <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #ddd', backgroundColor: theme.light }}>邮箱</th>
                  <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #ddd', backgroundColor: theme.light }}>角色</th>
                </tr>
              </thead>
              <tbody>
                {userTeam.members.map((member, index) => (
                  <tr key={index}>
                    <td style={{ padding: '1rem', borderBottom: '1px solid #ddd' }}>{member.name}</td>
                    <td style={{ padding: '1rem', borderBottom: '1px solid #ddd' }}>{member.email}</td>
                    <td style={{ padding: '1rem', borderBottom: '1px solid #ddd' }}>
                      {member.email === userTeam.manager ? '经理' : '队员'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div style={{ backgroundColor: 'white', borderRadius: '10px', padding: '2rem', boxShadow: '0 5px 15px rgba(0, 0, 0, 0.1)' }}>
            <h4 style={{ marginBottom: '1.5rem', color: theme.dark }}>加入申请</h4>
            {userTeam.requests.length === 0 ? (
              <p>暂无申请</p>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #ddd', backgroundColor: theme.light }}>姓名</th>
                    <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #ddd', backgroundColor: theme.light }}>邮箱</th>
                    <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #ddd', backgroundColor: theme.light }}>申请日期</th>
                    <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #ddd', backgroundColor: theme.light }}>操作</th>
                  </tr>
                </thead>
                <tbody>
                  {userTeam.requests.map(request => (
                    <tr key={request.id}>
                      <td style={{ padding: '1rem', borderBottom: '1px solid #ddd' }}>{request.name}</td>
                      <td style={{ padding: '1rem', borderBottom: '1px solid #ddd' }}>{request.email}</td>
                      <td style={{ padding: '1rem', borderBottom: '1px solid #ddd' }}>{request.date}</td>
                      <td style={{ padding: '1rem', borderBottom: '1px solid #ddd' }}>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button 
                            onClick={() => acceptTeamRequest(userTeam.id, request.id)}
                            style={{ padding: '0.5rem 1rem', backgroundColor: theme.success, color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
                          >
                            接受
                          </button>
                          <button 
                            onClick={() => rejectTeamRequest(userTeam.id, request.id)}
                            style={{ padding: '0.5rem 1rem', backgroundColor: theme.danger, color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
                          >
                            拒绝
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default TeamManagementPage
