import { useState, useEffect } from 'react'
import { Sword, Brain, Zap, Heart, Trophy, Flame, Star, CheckCircle2, Circle } from 'lucide-react'
import './App.css'

// RPG Character Stats
const STATS = {
  STR: { name: 'Strength', icon: Sword, color: '#ef4444' },
  INT: { name: 'Intelligence', icon: Brain, color: '#3b82f6' },
  DEX: { name: 'Dexterity', icon: Zap, color: '#22c55e' },
  CON: { name: 'Constitution', icon: Heart, color: '#a855f7' }
}

// Character Classes
const CLASSES = {
  warrior: { name: 'Warrior', bonus: 'STR', description: 'Physical training specialist' },
  scholar: { name: 'Scholar', bonus: 'INT', description: 'Knowledge seeker' },
  rogue: { name: 'Rogue', bonus: 'DEX', description: 'Agile and adaptable' },
  guardian: { name: 'Guardian', bonus: 'CON', description: 'Health and wellness focused' }
}

// Sample Habits with XP and Stat rewards
const DEFAULT_HABITS = [
  { id: 1, name: 'Exercise 30min', xp: 20, stat: 'STR', completed: false },
  { id: 2, name: 'Read 10 pages', xp: 15, stat: 'INT', completed: false },
  { id: 3, name: 'Drink 2L water', xp: 10, stat: 'CON', completed: false },
  { id: 4, name: 'Meditate 10min', xp: 15, stat: 'DEX', completed: false },
  { id: 5, name: 'Learn something new', xp: 25, stat: 'INT', completed: false },
]

// Achievements
const ACHIEVEMENTS = [
  { id: 1, name: 'First Blood', desc: 'Complete your first habit', unlocked: true },
  { id: 2, name: 'Week Warrior', desc: '7-day streak', unlocked: false },
  { id: 3, name: 'Habit Hero', desc: 'Complete all habits for 3 days', unlocked: false },
  { id: 4, name: 'Level 10', desc: 'Reach level 10', unlocked: false },
]

function App() {
  // Character State
  const [character, setCharacter] = useState({
    name: 'Adventurer',
    level: 1,
    xp: 0,
    maxXp: 100,
    class: 'warrior',
    stats: { STR: 10, INT: 10, DEX: 10, CON: 10 }
  })

  // Habits State
  const [habits, setHabits] = useState(DEFAULT_HABITS)
  const [streak, setStreak] = useState(0)
  const [lastCompleted, setLastCompleted] = useState(null)

  // Load data from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('rpg-habit-data')
    if (saved) {
      const data = JSON.parse(saved)
      setCharacter(data.character)
      setHabits(data.habits)
      setStreak(data.streak)
      setLastCompleted(data.lastCompleted)
    }
  }, [])

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem('rpg-habit-data', JSON.stringify({
      character,
      habits,
      streak,
      lastCompleted
    }))
  }, [character, habits, streak, lastCompleted])

  // Toggle habit completion
  const toggleHabit = (id) => {
    setHabits(prev => prev.map(habit => {
      if (habit.id === id) {
        const newCompleted = !habit.completed
        
        if (newCompleted) {
          // Award XP and Stat points
          addXp(habit.xp)
          increaseStat(habit.stat, 1)
          setLastCompleted(new Date().toDateString())
          
          // Check streak
          const today = new Date().toDateString()
          if (lastCompleted !== today) {
            setStreak(s => s + 1)
          }
        }
        
        return { ...habit, completed: newCompleted }
      }
      return habit
    }))
  }

  // Add XP and check level up
  const addXp = (amount) => {
    setCharacter(prev => {
      let newXp = prev.xp + amount
      let newLevel = prev.level
      let newMaxXp = prev.maxXp
      
      // Level up if XP exceeds max
      while (newXp >= newMaxXp) {
        newXp -= newMaxXp
        newLevel += 1
        newMaxXp = Math.floor(newMaxXp * 1.2) // 20% harder each level
      }
      
      return { ...prev, xp: newXp, level: newLevel, maxXp: newMaxXp }
    })
  }

  // Increase stat
  const increaseStat = (stat, amount) => {
    setCharacter(prev => ({
      ...prev,
      stats: { ...prev.stats, [stat]: prev.stats[stat] + amount }
    }))
  }

  // Reset daily
  const resetDay = () => {
    setHabits(prev => prev.map(h => ({ ...h, completed: false })))
  }

  // Calculate completion percentage
  const completionRate = Math.round(
    (habits.filter(h => h.completed).length / habits.length) * 100
  )

  const currentClass = CLASSES[character.class]

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <h1>🎮 RPG Habit Tracker</h1>
        <div className="streak-badge">
          <Flame className="streak-icon" />
          <span>{streak} day streak</span>
        </div>
      </header>

      <main className="main-grid">
        {/* Character Card */}
        <section className="character-card">
          <div className="character-header">
            <div className="avatar">{character.name[0]}</div>
            <div className="character-info">
              <h2>{character.name}</h2>
              <p className="class-name">{currentClass.name}</p>
              <p className="class-desc">{currentClass.description}</p>
            </div>
          </div>

          {/* Level & XP */}
          <div className="level-section">
            <div className="level-row">
              <span className="level">Level {character.level}</span>
              <span className="xp">{character.xp}/{character.maxXp} XP</span>
            </div>
            <div className="xp-bar">
              <div 
                className="xp-fill"
                style={{ width: `${(character.xp / character.maxXp) * 100}%` }}
              />
            </div>
          </div>

          {/* Stats */}
          <div className="stats-grid">
            {Object.entries(STATS).map(([key, stat]) => {
              const Icon = stat.icon
              return (
                <div key={key} className="stat-box" style={{ borderColor: stat.color }}>
                  <Icon className="stat-icon" style={{ color: stat.color }} />
                  <span className="stat-value">{character.stats[key]}</span>
                  <span className="stat-name">{stat.name}</span>
                </div>
              )
            })}
          </div>
        </section>

        {/* Habits Quest List */}
        <section className="habits-section">
          <h2>🎯 Daily Quests</h2>
          <p className="completion-rate">{completionRate}% Complete</p>
          
          <div className="habits-list">
            {habits.map(habit => {
              const StatIcon = STATS[habit.stat].icon
              return (
                <div 
                  key={habit.id} 
                  className={`habit-card ${habit.completed ? 'completed' : ''}`}
                  onClick={() => toggleHabit(habit.id)}
                >
                  <button className="check-btn">
                    {habit.completed ? <CheckCircle2 /> : <Circle />}
                  </button>
                  
                  <div className="habit-info">
                    <span className="habit-name">{habit.name}</span>
                    <div className="habit-rewards">
                      <span className="xp-reward">+{habit.xp} XP</span>
                      <span className="stat-reward" style={{ color: STATS[habit.stat].color }}>
                        <StatIcon size={12} /> {habit.stat}
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <button className="reset-btn" onClick={resetDay}>
            🌅 New Day (Reset)
          </button>
        </section>

        {/* Achievements */}
        <section className="achievements-section">
          <h2>🏆 Achievements</h2>
          <div className="achievements-list">
            {ACHIEVEMENTS.map(ach => (
              <div 
                key={ach.id} 
                className={`achievement-card ${ach.unlocked ? 'unlocked' : 'locked'}`}
              >
                <Trophy className="achievement-icon" />
                <div className="achievement-info">
                  <span className="achievement-name">{ach.name}</span>
                  <span className="achievement-desc">{ach.desc}</span>
                </div>
                {ach.unlocked && <Star className="star-icon" />}
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>🎮 RPG Habit Tracker v1.0 | Level up your life!</p>
      </footer>
    </div>
  )
}

export default App
