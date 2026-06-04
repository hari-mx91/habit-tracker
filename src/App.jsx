import { useState, useEffect } from 'react'

const quotes = [
  "Small habits make big changes.",
  "You don't rise to your goals, you fall to your systems.",
  "Consistency is more important than perfection.",
  "One habit at a time. One day at a time.",
]

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}

function getDate() {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric'
  }).replace(/(\d+)/, (match) => {
    const day = parseInt(match);
    if (day > 3 && day < 21) return day + 'th';
    switch (day % 10) {
      case 1:  return day + "st";
      case 2:  return day + "nd";
      case 3:  return day + "rd";
      default: return day + "th";
    }
  });
}

function Landing({ onStart }) {
  const [quote] = useState(() => quotes[Math.floor(Math.random() * quotes.length)])
  const [loading, setLoading] = useState(false)

  function handleStart() {
    setLoading(true)
    setTimeout(() => onStart(), 2000)
  }

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-wrapper">
          <svg className="leaf-loader" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 9.8a7 7 0 0 1-9 8.2Z" />
            <path d="M19 2c-2.26 4.33-5.27 7.14-8 10" />
          </svg>
          <div className="loading-bar-container">
            <div className="loading-bar-progress"></div>
          </div>
          <p className="loading-text">Growing your habits</p>
        </div>
      </div>
    )
  }

  return (
    <div className="landing">
      <div className="landing-inner">
        <div className="landing-leaf">🌿</div>
        <h1 className="landing-title">Journal</h1>
        <p className="landing-quote">"{quote}"</p>
        <button className="landing-btn" onClick={handleStart}>Let's Go →</button>
      </div>
    </div>
  )
}

function Dashboard({ onLogout }) {
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem('habits')
    return saved ? JSON.parse(saved) : [
      { id: 1, name: 'task 1', done: true, streak: 1 }
    ]
  })
  const [input, setInput] = useState('')
  // State hook to trigger the lightsaber rotation effect
  const [isRotating, setIsRotating] = useState(false)

  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits))
  }, [habits])

  function addHabit() {
    if (input.trim() === '') return
    setHabits([...habits, { id: Date.now(), name: input.trim(), done: false, streak: 0 }])
    setInput('')
  }

  function toggleHabit(id) {
    // Trigger the animation whenever a check circle is clicked
    setIsRotating(true)
    
    setHabits(habits.map(h => {
      if (h.id !== id) return h
      const nextDone = !h.done
      const nextStreak = nextDone ? h.streak + 1 : Math.max(0, h.streak - 1)
      return { ...h, done: nextDone, streak: nextStreak }
    }))

    // Reset rotation state class after the animation completion time window (1.2 seconds)
    setTimeout(() => {
      setIsRotating(false)
    }, 1200)
  }

  const completedToday = habits.filter(h => h.done).length
  const activeStreaks = habits.filter(h => h.streak > 0).length
  const longestStreak = habits.reduce((max, h) => Math.max(max, h.streak), 0)

  return (
    <div className="dashboard-layout">
      {/* THE REACT LIGHTSABER TRACKERS — Dynamic classes attached below */}
      <div className={`lightsaber-beam beam-top ${isRotating ? 'is-rotating' : ''}`}></div>
      <div className={`lightsaber-beam beam-bottom ${isRotating ? 'is-rotating' : ''}`}></div>

      {/* Top Navbar */}
      <nav className="navbar">
        <div className="nav-left">
          <svg className="nav-logo" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 9.8a7 7 0 0 1-9 8.2Z" />
          </svg>
          <span>Journal</span>
        </div>
        <div className="nav-right">
          <span className="user-name">hari</span>
          <button className="logout-btn" onClick={onLogout} aria-label="Logout">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
          </button>
        </div>
      </nav>

      <div className="container">
        <h1 className="greeting-heading">{getGreeting()}.</h1>
        <p className="subtitle">{getDate()}</p>

        {/* Stats Section */}
        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-icon-wrapper">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <div className="stat-info">
              <div className="stat-number">{completedToday} / {habits.length}</div>
              <div className="stat-label">Completed today</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-wrapper">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
              </svg>
            </div>
            <div className="stat-info">
              <div className="stat-number">{activeStreaks}</div>
              <div className="stat-label">Active streaks</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-wrapper">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
            </div>
            <div className="stat-info">
              <div className="stat-number">{longestStreak}</div>
              <div className="stat-label">Longest streak</div>
            </div>
          </div>
        </div>

        <p className="section-title">Your Intentions</p>

        {/* Input area */}
        <div className="add-habit">
          <input
            type="text"
            placeholder="What do you want to focus on?"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addHabit()}
          />
          <button onClick={addHabit}>+</button>
        </div>

        {/* Habits Checklist */}
        <div className="habits-list">
          {habits.map(habit => (
            <div key={habit.id} className={`habit-card ${habit.done ? 'done' : ''}`} onClick={() => toggleHabit(habit.id)}>
              <div className="habit-left">
                <div className={`check-circle-icon ${habit.done ? 'checked' : ''}`}>
                  {habit.done && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </div>
                <div className="habit-details">
                  <div className={`habit-title-text ${habit.done ? 'strike' : ''}`}>{habit.name}</div>
                  {habit.streak > 0 && (
                    <div className="habit-streak-sub">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginRight: '4px', display:'inline-block', verticalAlign:'middle'}}>
                        <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
                      </svg>
                      {habit.streak} day streak
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [page, setPage] = useState('landing')
  return page === 'landing' ? <Landing onStart={() => setPage('dashboard')} /> : <Dashboard onLogout={() => setPage('landing')} />
}