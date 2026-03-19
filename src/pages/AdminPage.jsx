import { useState, useEffect } from 'react'
import styled from 'styled-components'
import { useRace } from '../context/RaceContext'
import { useTeam } from '../context/TeamContext'
import { useUser } from '../context/UserContext'

const AdminPanel = styled.section`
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
    }

    .race-form {
      background-color: white;
      border-radius: 10px;
      padding: 2rem;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
      margin-bottom: 3rem;

      h3 {
        font-size: 1.5rem;
        margin-bottom: 1.5rem;
        color: ${props => props.theme.dark};
      }

      .form-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 1.5rem;

        .form-group {
          label {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: 500;
            color: ${props => props.theme.dark};
          }

          input,
          select,
          textarea {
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

          textarea {
            resize: vertical;
            min-height: 100px;
          }
        }
      }

      .form-actions {
        margin-top: 2rem;
        display: flex;
        gap: 1rem;

        button {
          padding: 0.75rem 1.5rem;
          border: none;
          border-radius: 5px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;

          &.save-btn {
            background-color: ${props => props.theme.success};
            color: white;

            &:hover {
              background-color: #229954;
            }
          }

          &.cancel-btn {
            background-color: #95a5a6;
            color: white;

            &:hover {
              background-color: #7f8c8d;
            }
          }
        }
      }
    }

    .race-list {
      background-color: white;
      border-radius: 10px;
      padding: 2rem;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);

      h3 {
        font-size: 1.5rem;
        margin-bottom: 1.5rem;
        color: ${props => props.theme.dark};
      }

      .race-table {
        width: 100%;
        border-collapse: collapse;

        th,
        td {
          padding: 1rem;
          text-align: left;
          border-bottom: 1px solid #ddd;
        }

        th {
          background-color: ${props => props.theme.light};
          font-weight: 600;
          color: ${props => props.theme.dark};
        }

        tr:hover {
          background-color: ${props => props.theme.light};
        }

        .action-buttons {
          display: flex;
          gap: 0.5rem;

          button {
            padding: 0.5rem 1rem;
            border: none;
            border-radius: 5px;
            font-size: 0.8rem;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.3s ease;

            &.edit-btn {
              background-color: ${props => props.theme.primary};
              color: white;

              &:hover {
                background-color: ${props => props.theme.secondary};
              }
            }

            &.delete-btn {
              background-color: ${props => props.theme.danger};
              color: white;

              &:hover {
                background-color: #c0392b;
              }
            }
          }
        }
      }
    }

    .race-type-management {
      margin-top: 3rem;

      h3 {
        font-size: 1.5rem;
        margin-bottom: 1.5rem;
        color: ${props => props.theme.dark};
      }

      h4 {
        font-size: 1.2rem;
        margin-bottom: 1rem;
        color: ${props => props.theme.dark};
      }

      .race-type-form {
        background-color: white;
        border-radius: 10px;
        padding: 2rem;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        margin-bottom: 2rem;
      }

      .race-type-list {
        background-color: white;
        border-radius: 10px;
        padding: 2rem;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);

        .race-type-table {
          width: 100%;
          border-collapse: collapse;

          th,
          td {
            padding: 1rem;
            text-align: left;
            border-bottom: 1px solid #ddd;
          }

          th {
            background-color: ${props => props.theme.light};
            font-weight: 600;
            color: ${props => props.theme.dark};
          }

          tr:hover {
            background-color: ${props => props.theme.light};
          }

          button {
            padding: 0.5rem 1rem;
            border: none;
            border-radius: 5px;
            font-size: 0.8rem;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.3s ease;
            margin-right: 0.5rem;

            &.edit-btn {
              background-color: ${props => props.theme.primary};
              color: white;

              &:hover {
                background-color: ${props => props.theme.secondary};
              }
            }

            &.delete-btn {
              background-color: ${props => props.theme.danger};
              color: white;

              &:hover {
                background-color: #c0392b;
              }
            }
          }
        }
      }
    }
  }
`

const AdminPage = ({ theme }) => {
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
  
  const [raceForm, setRaceForm] = useState({
    name: '',
    type: 'f1',
    date: '',
    time: '',
    registrationDeadline: '',
    description: '',
    rules: '',
    rewards: '',
    serverInfo: '',
    mapInfo: '',
    fee: 0,
    contactInfo: '',
    maxTeams: 30,
    teamSize: 2
  })
  
  const [raceTypeForm, setRaceTypeForm] = useState({
    id: '',
    name: '',
    icon: ''
  })
  
  const { racesData, addRace, deleteRace, vehicles, addVehicle, deleteVehicle, mods, addMod, deleteMod } = useRace()
  const { managerRequests, acceptManagerRequest, rejectManagerRequest } = useTeam()
  const { setUser } = useUser()
  
  const [vehicleForm, setVehicleForm] = useState({
    id: '',
    name: '',
    type: 'f1',
    speed: 100,
    handling: 80,
    acceleration: 90,
    image: ''
  })
  
  const [modForm, setModForm] = useState({
    id: '',
    name: '',
    version: '',
    description: '',
    downloadLink: ''
  })
  
  // 保存赛事类型到本地存储
  useEffect(() => {
    localStorage.setItem('raceTypes', JSON.stringify(raceTypes))
  }, [raceTypes])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setRaceForm(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    addRace(raceForm)
    // 重置表单
    setRaceForm({
      name: '',
      type: 'f1',
      date: '',
      time: '',
      registrationDeadline: '',
      description: '',
      rules: '',
      rewards: '',
      serverInfo: '',
      mapInfo: '',
      fee: 0,
      contactInfo: '',
      maxTeams: 30,
      teamSize: 3
    })
  }

  const handleEditRace = (race) => {
    setRaceForm(race)
  }

  // 处理赛事类型表单输入变化
  const handleRaceTypeInputChange = (e) => {
    const { name, value } = e.target
    setRaceTypeForm(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // 添加或编辑赛事类型
  const handleAddRaceType = (e) => {
    e.preventDefault()
    const existingIndex = raceTypes.findIndex(type => type.id === raceTypeForm.id)
    if (existingIndex >= 0) {
      // 编辑现有赛事类型
      setRaceTypes(raceTypes.map((type, index) => 
        index === existingIndex ? raceTypeForm : type
      ))
    } else {
      // 添加新赛事类型
      setRaceTypes([...raceTypes, raceTypeForm])
    }
    // 重置表单
    setRaceTypeForm({ id: '', name: '', icon: '' })
  }

  // 编辑赛事类型
  const handleEditRaceType = (raceType) => {
    setRaceTypeForm(raceType)
  }

  // 删除赛事类型
  const handleDeleteRaceType = (raceTypeId) => {
    setRaceTypes(raceTypes.filter(type => type.id !== raceTypeId))
  }

  // 处理车队经理申请
  const handleAcceptManagerRequest = (requestId) => {
    const request = managerRequests.find(r => r.id === requestId)
    if (request) {
      const newTeam = acceptManagerRequest(requestId)
      if (newTeam) {
        // 更新用户角色为车队经理
        const userData = {
          email: request.userId,
          name: request.userName,
          role: 'team_manager',
          teamId: newTeam.id
        }
        setUser(userData)
        localStorage.setItem('user', JSON.stringify(userData))
      }
    }
  }

  const handleRejectManagerRequest = (requestId) => {
    rejectManagerRequest(requestId)
  }

  // 处理车辆表单
  const handleVehicleInputChange = (e) => {
    const { name, value } = e.target
    setVehicleForm(prev => ({
      ...prev,
      [name]: name === 'speed' || name === 'handling' || name === 'acceleration' ? parseInt(value) : value
    }))
  }

  const handleAddVehicle = (e) => {
    e.preventDefault()
    addVehicle(vehicleForm)
    setVehicleForm({ id: '', name: '', type: 'f1', speed: 100, handling: 80, acceleration: 90, image: '' })
  }

  const handleEditVehicle = (vehicle) => {
    setVehicleForm(vehicle)
  }

  // 处理模组表单
  const handleModInputChange = (e) => {
    const { name, value } = e.target
    setModForm(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleAddMod = (e) => {
    e.preventDefault()
    addMod(modForm)
    setModForm({ id: '', name: '', version: '', description: '', downloadLink: '' })
  }

  const handleEditMod = (mod) => {
    setModForm(mod)
  }

  return (
    <AdminPanel theme={theme}>
      <div className="container">
        <h2>后台管理</h2>
        <div className="race-form">
          <h3>添加/编辑比赛</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="name">比赛名称</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={raceForm.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="type">比赛类型</label>
                <select
                  id="type"
                  name="type"
                  value={raceForm.type}
                  onChange={handleInputChange}
                  required
                >
                  {raceTypes.map(type => (
                    <option key={type.id} value={type.id}>
                      {type.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="date">比赛日期</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={raceForm.date}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="time">比赛时间</label>
                <input
                  type="time"
                  id="time"
                  name="time"
                  value={raceForm.time}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="registrationDeadline">报名截止时间</label>
                <input
                  type="datetime-local"
                  id="registrationDeadline"
                  name="registrationDeadline"
                  value={raceForm.registrationDeadline}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="maxTeams">最大队伍数</label>
                <input
                  type="number"
                  id="maxTeams"
                  name="maxTeams"
                  value={raceForm.maxTeams}
                  onChange={handleInputChange}
                  min="1"
                  max="30"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="teamSize">每队人数</label>
                <input
                  type="number"
                  id="teamSize"
                  name="teamSize"
                  value={raceForm.teamSize}
                  onChange={handleInputChange}
                  min="1"
                  max="5"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="fee">报名费用</label>
                <input
                  type="number"
                  id="fee"
                  name="fee"
                  value={raceForm.fee}
                  onChange={handleInputChange}
                  min="0"
                  step="0.01"
                />
              </div>
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label htmlFor="description">比赛描述</label>
                <textarea
                  id="description"
                  name="description"
                  value={raceForm.description}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label htmlFor="rules">比赛规则</label>
                <textarea
                  id="rules"
                  name="rules"
                  value={raceForm.rules}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label htmlFor="rewards">奖励设置</label>
                <textarea
                  id="rewards"
                  name="rewards"
                  value={raceForm.rewards}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label htmlFor="serverInfo">服务器信息</label>
                <textarea
                  id="serverInfo"
                  name="serverInfo"
                  value={raceForm.serverInfo}
                  onChange={handleInputChange}
                ></textarea>
              </div>
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label htmlFor="mapInfo">地图信息</label>
                <textarea
                  id="mapInfo"
                  name="mapInfo"
                  value={raceForm.mapInfo}
                  onChange={handleInputChange}
                ></textarea>
              </div>
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label htmlFor="contactInfo">联系方式</label>
                <textarea
                  id="contactInfo"
                  name="contactInfo"
                  value={raceForm.contactInfo}
                  onChange={handleInputChange}
                ></textarea>
              </div>
            </div>
            <div className="form-actions">
              <button type="submit" className="save-btn">保存</button>
              <button type="button" className="cancel-btn" onClick={() => setRaceForm({ name: '', type: 'f1', date: '', time: '', registrationDeadline: '', description: '', rules: '', rewards: '', serverInfo: '', mapInfo: '', fee: 0, contactInfo: '', maxTeams: 30, teamSize: 2 })}>取消</button>
            </div>
          </form>
        </div>
        <div className="race-list">
          <h3>比赛列表</h3>
          <table className="race-table">
            <thead>
              <tr>
                <th>名称</th>
                <th>类型</th>
                <th>日期</th>
                <th>时间</th>
                <th>报名截止</th>
                <th>状态</th>
                <th>队伍数</th>
                <th>费用</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {racesData.map(race => (
                <tr key={race.id}>
                  <td>{race.name}</td>
                  <td>{raceTypes.find(t => t.id === race.type)?.name}</td>
                  <td>{race.date}</td>
                  <td>{race.time}</td>
                  <td>{race.registrationDeadline ? new Date(race.registrationDeadline).toLocaleString() : '-'}</td>
                  <td>
                    <span className={`race-status ${race.status}`}>
                      {race.status === 'open' ? '开放报名' : race.status === 'closed' ? '报名结束' : '即将开始'}
                    </span>
                  </td>
                  <td>{race.currentTeams}/{race.maxTeams}</td>
                  <td>{race.fee || 0}元</td>
                  <td className="action-buttons">
                    <button className="edit-btn" onClick={() => handleEditRace(race)}>编辑</button>
                    <button className="delete-btn" onClick={() => deleteRace(race.id)}>删除</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* 赛事类型管理 */}
        <div className="race-type-management">
          <h3>赛事类型管理</h3>
          <form onSubmit={handleAddRaceType} className="race-type-form">
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="raceTypeId">类型ID</label>
                <input
                  type="text"
                  id="raceTypeId"
                  name="id"
                  value={raceTypeForm.id}
                  onChange={handleRaceTypeInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="raceTypeName">类型名称</label>
                <input
                  type="text"
                  id="raceTypeName"
                  name="name"
                  value={raceTypeForm.name}
                  onChange={handleRaceTypeInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="raceTypeIcon">图标</label>
                <input
                  type="text"
                  id="raceTypeIcon"
                  name="icon"
                  value={raceTypeForm.icon}
                  onChange={handleRaceTypeInputChange}
                  required
                  placeholder="输入emoji或图标代码"
                />
              </div>
            </div>
            <div className="form-actions">
              <button type="submit" className="save-btn">保存赛事类型</button>
              <button type="button" className="cancel-btn" onClick={() => setRaceTypeForm({ id: '', name: '', icon: '' })}>取消</button>
            </div>
          </form>
          
          <div className="race-type-list">
            <h4>现有赛事类型</h4>
            <table className="race-type-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>名称</th>
                  <th>图标</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                {raceTypes.map(raceType => (
                  <tr key={raceType.id}>
                    <td>{raceType.id}</td>
                    <td>{raceType.name}</td>
                    <td>{raceType.icon}</td>
                    <td>
                      <button 
                        className="edit-btn" 
                        onClick={() => handleEditRaceType(raceType)}
                      >
                        编辑
                      </button>
                      <button 
                        className="delete-btn" 
                        onClick={() => handleDeleteRaceType(raceType.id)}
                      >
                        删除
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 车辆管理 */}
        <div className="race-type-management" style={{ marginTop: '3rem' }}>
          <h3>车辆管理</h3>
          <form onSubmit={handleAddVehicle} className="race-type-form">
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="vehicleName">车辆名称</label>
                <input
                  type="text"
                  id="vehicleName"
                  name="name"
                  value={vehicleForm.name}
                  onChange={handleVehicleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="vehicleType">车辆类型</label>
                <select
                  id="vehicleType"
                  name="type"
                  value={vehicleForm.type}
                  onChange={handleVehicleInputChange}
                  required
                >
                  <option value="f1">F1</option>
                  <option value="wec">WEC</option>
                  <option value="ctcc">CTCC</option>
                  <option value="gt">GT</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="vehicleSpeed">速度</label>
                <input
                  type="number"
                  id="vehicleSpeed"
                  name="speed"
                  value={vehicleForm.speed}
                  onChange={handleVehicleInputChange}
                  min="0"
                  max="200"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="vehicleHandling">操控</label>
                <input
                  type="number"
                  id="vehicleHandling"
                  name="handling"
                  value={vehicleForm.handling}
                  onChange={handleVehicleInputChange}
                  min="0"
                  max="100"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="vehicleAcceleration">加速度</label>
                <input
                  type="number"
                  id="vehicleAcceleration"
                  name="acceleration"
                  value={vehicleForm.acceleration}
                  onChange={handleVehicleInputChange}
                  min="0"
                  max="100"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="vehicleImage">图标</label>
                <input
                  type="text"
                  id="vehicleImage"
                  name="image"
                  value={vehicleForm.image}
                  onChange={handleVehicleInputChange}
                  placeholder="输入emoji或图标代码"
                  required
                />
              </div>
            </div>
            <div className="form-actions">
              <button type="submit" className="save-btn">保存车辆</button>
              <button type="button" className="cancel-btn" onClick={() => setVehicleForm({ id: '', name: '', type: 'f1', speed: 100, handling: 80, acceleration: 90, image: '' })}>取消</button>
            </div>
          </form>
          <div className="race-type-list" style={{ marginTop: '2rem' }}>
            <table className="race-type-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>名称</th>
                  <th>类型</th>
                  <th>速度</th>
                  <th>操控</th>
                  <th>加速度</th>
                  <th>图标</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                {vehicles.map(vehicle => (
                  <tr key={vehicle.id}>
                    <td>{vehicle.id}</td>
                    <td>{vehicle.name}</td>
                    <td>{vehicle.type.toUpperCase()}</td>
                    <td>{vehicle.speed}</td>
                    <td>{vehicle.handling}</td>
                    <td>{vehicle.acceleration}</td>
                    <td>{vehicle.image}</td>
                    <td>
                      <button 
                        className="edit-btn" 
                        onClick={() => handleEditVehicle(vehicle)}
                      >
                        编辑
                      </button>
                      <button 
                        className="delete-btn" 
                        onClick={() => deleteVehicle(vehicle.id)}
                      >
                        删除
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 模组管理 */}
        <div className="race-type-management" style={{ marginTop: '3rem' }}>
          <h3>模组管理</h3>
          <form onSubmit={handleAddMod} className="race-type-form">
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="modName">模组名称</label>
                <input
                  type="text"
                  id="modName"
                  name="name"
                  value={modForm.name}
                  onChange={handleModInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="modVersion">版本</label>
                <input
                  type="text"
                  id="modVersion"
                  name="version"
                  value={modForm.version}
                  onChange={handleModInputChange}
                  required
                />
              </div>
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label htmlFor="modDescription">描述</label>
                <textarea
                  id="modDescription"
                  name="description"
                  value={modForm.description}
                  onChange={handleModInputChange}
                  required
                ></textarea>
              </div>
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label htmlFor="modDownloadLink">下载链接</label>
                <input
                  type="url"
                  id="modDownloadLink"
                  name="downloadLink"
                  value={modForm.downloadLink}
                  onChange={handleModInputChange}
                  required
                />
              </div>
            </div>
            <div className="form-actions">
              <button type="submit" className="save-btn">保存模组</button>
              <button type="button" className="cancel-btn" onClick={() => setModForm({ id: '', name: '', version: '', description: '', downloadLink: '' })}>取消</button>
            </div>
          </form>
          <div className="race-type-list" style={{ marginTop: '2rem' }}>
            <table className="race-type-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>名称</th>
                  <th>版本</th>
                  <th>描述</th>
                  <th>下载链接</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                {mods.map(mod => (
                  <tr key={mod.id}>
                    <td>{mod.id}</td>
                    <td>{mod.name}</td>
                    <td>{mod.version}</td>
                    <td>{mod.description}</td>
                    <td><a href={mod.downloadLink} target="_blank" rel="noopener noreferrer">下载</a></td>
                    <td>
                      <button 
                        className="edit-btn" 
                        onClick={() => handleEditMod(mod)}
                      >
                        编辑
                      </button>
                      <button 
                        className="delete-btn" 
                        onClick={() => deleteMod(mod.id)}
                      >
                        删除
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 车队经理申请管理 */}
        <div className="race-type-management" style={{ marginTop: '3rem' }}>
          <h3>车队经理申请管理</h3>
          <div className="race-type-list">
            <table className="race-type-table">
              <thead>
                <tr>
                  <th>申请ID</th>
                  <th>用户名称</th>
                  <th>用户邮箱</th>
                  <th>车队名称</th>
                  <th>车队版本</th>
                  <th>申请时间</th>
                  <th>状态</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                {managerRequests.map(request => (
                  <tr key={request.id}>
                    <td>{request.id}</td>
                    <td>{request.userName}</td>
                    <td>{request.userId}</td>
                    <td>{request.teamName}</td>
                    <td>{request.teamVersion === 'java' ? 'Java版' : request.teamVersion === 'netease' ? '网易版' : '基岩版'}</td>
                    <td>{new Date(request.date).toLocaleString()}</td>
                    <td>
                      <span style={{
                        padding: '0.25rem 0.5rem',
                        borderRadius: '5px',
                        backgroundColor: request.status === 'pending' ? '#f39c12' : request.status === 'approved' ? '#27ae60' : '#e74c3c',
                        color: 'white',
                        fontSize: '0.8rem'
                      }}>
                        {request.status === 'pending' ? '待审核' : request.status === 'approved' ? '已批准' : '已拒绝'}
                      </span>
                    </td>
                    <td>
                      {request.status === 'pending' && (
                        <>
                          <button 
                            className="edit-btn" 
                            onClick={() => handleAcceptManagerRequest(request.id)}
                          >
                            批准
                          </button>
                          <button 
                            className="delete-btn" 
                            onClick={() => handleRejectManagerRequest(request.id)}
                          >
                            拒绝
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminPanel>
  )
}

export default AdminPage
