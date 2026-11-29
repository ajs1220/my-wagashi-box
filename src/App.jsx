import './App.css'
import { useState, useEffect } from 'react'
import { loadSessions, saveSessions } from './storage'

const CATEGORIES = [
  { id: "cooking", name: "Cooking", wagashi: "sakura-mochi", kind: "more"},
  { id: "studying", name: "Studying", wagashi: "ichigo-daifuku", kind: "more"},
  { id: "exercising", name: "Exercising", wagashi: "ohagi", kind: "more"},
  { id: "chores", name: "Chores", wagashi: "monaka", kind: "more"},
  { id: "entertainment", name : "Entertainment", wagashi: "dango", kind: "more"},
  { id: "social-media", name: "Social Media", wagashi: "tea", kind: "limit"}
]

function formatDuration(ms) {
  ms = Math.max(0, ms)
  const convert = Math.floor(ms / 1000)
  const hour = String(Math.floor(convert / 3600)).padStart(2, "0")
  const minutes = String(Math.floor(convert / 60 - (hour * 60))).padStart(2, "0")
  const seconds = String(Math.floor(convert - (hour * 3600) - (minutes * 60))).padStart(2, "0")
  return `${hour}:${minutes}:${seconds}`
}

function App() {
  const [sessions, setSessions] = useState(() => loadSessions())
  const [now, setNow] = useState(Date.now())
  
  useEffect(() => {
    saveSessions(sessions)
  }, [sessions])
  
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  function getTodayTotal(category) {
    const startOfToday = new Date()
    startOfToday.setHours(0, 0, 0, 0)

    let total = 0
    for (const session of sessions) {
      if (session.category_id === category.id && session.start_time >= startOfToday.getTime()) {
        const end = session.end_time ?? now
        total += end - session.start_time
      }
    }
    return total
  }
  
  function handleTap(category) {
    const running = getRunningSession(category)

    if (running) {
      setSessions(sessions.map((session) => session.id === running.id ? {...session, end_time: Date.now()} : session))
    } else {
      const newSession = {
        id: crypto.randomUUID(),
        category_id: category.id,
        start_time: Date.now(),
        end_time: null
      }
      setSessions([...sessions, newSession])
    }
  }

  function getRunningSession(category) {
    return sessions.find((session) => session.category_id === category.id && session.end_time === null)
  }

  function isRunning(category) {
    return getRunningSession(category) !== undefined
  }

  return (
    <div>
      <h1>My Wagashi Box</h1>
      {CATEGORIES.map((category) => (
        <button key={category.id} onClick={() => handleTap(category)}>
          {category.name}{" "}{formatDuration(getTodayTotal(category))}{isRunning(category) ? " " + formatDuration(now - getRunningSession(category).start_time) : ""} 
        </button>
      ))}
      <pre>{JSON.stringify(sessions, null, 2)}</pre>
    </div>
  )
}

export default App
