import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [inputText, setInputText] = useState('')
  const [filter, setFilter] = useState('all') // all, active, completed
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [backgroundImage, setBackgroundImage] = useState('gradient1')
  const [opacity, setOpacity] = useState(0.8)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)

  // 背景选项
  const backgroundOptions = [
    { id: 'gradient1', name: '渐变蓝', type: 'gradient' },
    { id: 'gradient2', name: '渐变紫', type: 'gradient' },
    { id: 'gradient3', name: '渐变绿', type: 'gradient' },
    { id: 'gradient4', name: '渐变橙', type: 'gradient' },
    { id: 'abstract1', name: '抽象波浪', type: 'pattern' },
    { id: 'abstract2', name: '几何图形', type: 'pattern' }
  ]

  // 从本地存储加载数据
  useEffect(() => {
    // 加载任务
    const savedTodos = JSON.parse(localStorage.getItem('todos'))
    if (savedTodos) {
      setTodos(savedTodos)
    }
    
    // 加载主题设置
    const savedDarkMode = localStorage.getItem('darkMode')
    if (savedDarkMode !== null) {
      setIsDarkMode(savedDarkMode === 'true')
    }
    
    // 加载背景设置
    const savedBackground = localStorage.getItem('backgroundImage')
    if (savedBackground) {
      setBackgroundImage(savedBackground)
    }
    
    // 加载透明度设置
    const savedOpacity = localStorage.getItem('opacity')
    if (savedOpacity) {
      setOpacity(parseFloat(savedOpacity))
    }
  }, [])

  // 保存数据到本地存储
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  useEffect(() => {
    localStorage.setItem('darkMode', isDarkMode.toString())
    document.documentElement.classList.toggle('dark', isDarkMode)
  }, [isDarkMode])

  useEffect(() => {
    localStorage.setItem('backgroundImage', backgroundImage)
  }, [backgroundImage])

  useEffect(() => {
    localStorage.setItem('opacity', opacity.toString())
  }, [opacity])

  // 添加新任务
  const addTodo = () => {
    if (inputText.trim()) {
      setTodos([
        ...todos,
        {
          id: Date.now(),
          text: inputText.trim(),
          completed: false,
          createdAt: new Date().toISOString()
        }
      ])
      setInputText('')
    }
  }

  // 处理回车添加任务
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTodo()
    }
  }

  // 切换任务完成状态
  const toggleComplete = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed, completedAt: !todo.completed ? new Date().toISOString() : null } : todo
    ))
  }

  // 删除任务
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  // 清除已完成任务
  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed))
  }

  // 过滤任务
  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  // 计算剩余任务数
  const remainingCount = todos.filter(todo => !todo.completed).length

  // 生成背景类名
  const getBackgroundClass = () => {
    return `bg-${backgroundImage}`
  }
  
  // 打开设置面板
  const openSettings = () => {
    setIsSettingsOpen(true)
  }
  
  // 关闭设置面板
  const closeSettings = () => {
    setIsSettingsOpen(false)
  }

  return (
    <div className={`app-container ${getBackgroundClass()}`} style={{ opacity }}>
      <div className="todo-app-container">
        <div className="todo-app">
          <div className="app-header">
            <h1 className="app-title">我的待办事项</h1>
            <div className="theme-controls">
              <button 
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="theme-toggle"
                aria-label={isDarkMode ? '切换到浅色模式' : '切换到深色模式'}
              >
                {isDarkMode ? '☀️' : '🌙'}
              </button>
              <button 
                onClick={openSettings}
                className="settings-button"
                id="settings-button"
                aria-label="设置"
              >
                ⚙️
              </button>
            </div>
          </div>
          
          {/* 输入框 */}
          <div className="todo-input-container">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="添加新任务..."
              className="todo-input"
              aria-label="添加新任务"
            />
            <button 
              onClick={addTodo} 
              className="add-button"
              disabled={!inputText.trim()}
              aria-label="添加任务"
            >
              <span className="add-icon">+</span>
              <span className="add-text">添加</span>
            </button>
          </div>

          {/* 任务列表 */}
          <div className="todo-list">
            {filteredTodos.length === 0 ? (
              <div className="empty-message">
                <div className="empty-icon">📝</div>
                <p>暂无任务</p>
                <small>{isDarkMode ? '开始添加你的第一个任务吧！' : '开始添加你的第一个任务吧！'}</small>
              </div>
            ) : (
              <div className="todo-items">
                {filteredTodos.map(todo => (
                  <div 
                    key={todo.id} 
                    className="todo-item"
                    data-aos="fade-up"
                  >
                    <div className="todo-content">
                      <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() => toggleComplete(todo.id)}
                        className="todo-checkbox"
                        aria-label={todo.completed ? '标记为未完成' : '标记为已完成'}
                      />
                      <span 
                        className={`todo-text ${todo.completed ? 'completed' : ''}`}
                      >
                        {todo.text}
                      </span>
                    </div>
                    <div className="todo-actions">
                      {todo.completed && (
                        <span className="completed-badge">✓</span>
                      )}
                      <button
                        onClick={() => deleteTodo(todo.id)}
                        className="delete-button"
                        aria-label="删除任务"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 底部控制栏 */}
          {todos.length > 0 && (
            <div className="todo-footer">
              <span className="todo-count">
                {remainingCount} 项待完成
              </span>
              
              <div className="filter-buttons">
                <button
                  className={filter === 'all' ? 'active' : ''}
                  onClick={() => setFilter('all')}
                >
                  全部
                </button>
                <button
                  className={filter === 'active' ? 'active' : ''}
                  onClick={() => setFilter('active')}
                >
                  待完成
                </button>
                <button
                  className={filter === 'completed' ? 'active' : ''}
                  onClick={() => setFilter('completed')}
                >
                  已完成
                </button>
              </div>

              {todos.some(todo => todo.completed) && (
                <button 
                  onClick={clearCompleted} 
                  className="clear-button"
                  aria-label="清除已完成任务"
                >
                  清除已完成
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 设置面板 */}
      <div className={`settings-panel ${isSettingsOpen ? 'open' : ''}`} id="settings-panel">
        <div className="settings-header">
          <h3>外观设置</h3>
          <button 
            onClick={closeSettings}
            className="close-settings"
            id="close-settings"
            aria-label="关闭设置"
          >
            ✕
          </button>
        </div>
        
        <div className="settings-content">
          <div className="setting-group">
            <label className="setting-label">背景样式</label>
            <div className="background-options">
              {backgroundOptions.map(option => (
                <div 
                  key={option.id}
                  className={`background-option ${backgroundImage === option.id ? 'active' : ''}`}
                  onClick={() => setBackgroundImage(option.id)}
                  title={option.name}
                  data-type={option.type}
                >
                  <div className={`preview preview-${option.id}`}></div>
                  <span>{option.name}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="setting-group">
            <label className="setting-label">背景透明度: {Math.round(opacity * 100)}%</label>
            <input
              type="range"
              min="0.1"
              max="1"
              step="0.1"
              value={opacity}
              onChange={(e) => setOpacity(parseFloat(e.target.value))}
              className="opacity-slider"
              aria-label="调整背景透明度"
            />
          </div>
        </div>
      </div>

      {/* 设置面板遮罩 */}
      <div 
        className={`settings-overlay ${isSettingsOpen ? 'active' : ''}`} 
        id="settings-overlay"
        onClick={closeSettings}
      ></div>
    </div>
  )
}

export default App
