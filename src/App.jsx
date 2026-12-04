import './App.css'
import { useState, useEffect } from 'react'
import { loadSessions, saveSessions, loadPlans, savePlans } from './storage'

// activity categories (can add as needed)
const CATEGORIES = [
  { id: "cooking", name: "Cooking", wagashi: "sakura-mochi", kind: "more", color: "#F4A9C2", hasArt: true},
  { id: "studying", name: "Studying", wagashi: "ichigo-daifuku", kind: "more", color: "#FD7778", hasArt: true},
  { id: "exercising", name: "Exercising", wagashi: "ohagi", kind: "more", color: "#ABCDEF", hasArt: false},
  { id: "chores", name: "Chores", wagashi: "monaka", kind: "more", color: "#D9B98C", hasArt: false},
  { id: "entertainment", name : "Entertainment", wagashi: "dango", kind: "more", color: "#723D5A", hasArt: false},
  { id: "social-media", name: "Social Media", wagashi: "tea", kind: "limit", color: "#7AAE3D", hasArt: false},
  { id: "work", name: "Work", wagashi: "nerikiri", kind: "more", color: "#BED6AA", hasArt: false}
]

// convert the duration of activity (ms) to readable duration
function formatDuration(ms) {
  ms = Math.max(0, ms)
  const convert = Math.floor(ms / 1000)
  const hour = String(Math.floor(convert / 3600)).padStart(2, "0")
  const minutes = String(Math.floor(convert / 60 - (hour * 60))).padStart(2, "0")
  const seconds = String(Math.floor(convert - (hour * 3600) - (minutes * 60))).padStart(2, "0")
  return `${hour}:${minutes}:${seconds}`
}

// convert given date
function dateKeyOf(d) {
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, "0")
  const day = String(d.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

function todayKey() {
  return dateKeyOf(new Date())
}

function startOfDayMs(dayKey) {
  const [y, m, d] = dayKey.split("-").map(Number)
  return new Date(y, m-1, d).getTime()
}

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

function getWeekDays() {
  const start = new Date()
  const daysSinceMonday = (start.getDay() + 6) % 7
  start.setDate(start.getDate() - daysSinceMonday)

  const days = []
  for (let i=0; i < 7; i++) {
    const d = new Date(start)
    d.setDate(start.getDate() + i)
    days.push({ key: dateKeyOf(d), label: `${DAY_NAMES[d.getDay()]}` })
  }
  return days
}

function App() {
  const [sessions, setSessions] = useState(() => loadSessions())
  const [now, setNow] = useState(() => Date.now())
  const [plans, setPlans] = useState(() => loadPlans())
  const [stoppingId, setStoppingId] = useState(null)
  const [stopTime, setStopTime] = useState("")


  useEffect(() => {
    saveSessions(sessions)
  }, [sessions])

  useEffect(() => {
    savePlans(plans)
  }, [plans])
  
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  // FUNCTIONS

  // get today's total for specific category


  function getTotalForDay(category, dayKey) {
    const start = startOfDayMs(dayKey)
    const end = startOfDayMs(dateKeyOf(new Date(start + 36 * 60 * 60 *1000)))

    let total = 0
    for (const session of sessions) {
      if (session.category_id === category.id && session.start_time >= start && session.start_time < end) {
        const sessionEnd = session.end_time ?? now
        total += sessionEnd - session.start_time
      }
    }
    return total
  }

  function getTodayTotal(category) {
    return getTotalForDay(category, todayKey())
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

  function stopAt(category, timeString) {
    const running = getRunningSession(category)
    if (!running || timeString === "") return

    const [hours, minutes] = timeString.split(":").map(Number)
    const end = new Date()
    end.setHours(hours, minutes, 0, 0)
    const endMs = end.getTime()

    if (end < running.start_time|| endMs > Date.now()) {
      alert("Pick a time after this timer started and before now.")
    return
    }

    setSessions(sessions.map((session) => session.id === running.id ? {...session, end_time: endMs } : session))
    setStoppingId(null)
  }




  function getRunningSession(category) {
    return sessions.find((session) => session.category_id === category.id && session.end_time === null)
  }

  function isRunning(category) {
    return getRunningSession(category) !== undefined
  }

  // plan minutes for each category
  function getPlannedMinutesForDay(category, dayKey) {
    const plan = plans.find((p) => p.category_id === category.id && p.date === dayKey)
    return plan ? plan.expected_minutes : 0
  }

  function getPlannedMinutes(category) {
    return getPlannedMinutesForDay(category, todayKey())
  }

  function setPlannedMinutes(category, minutes) {
    const existing = plans.find((p) => p.category_id === category.id && p.date === todayKey())

    if (existing) {
      setPlans(plans.map((p) => p.id === existing.id ? {...p, expected_minutes: minutes} : p))
    } else {
      const newPlan = {
        id: crypto.randomUUID(),
        category_id: category.id,
        date: todayKey(),
        expected_minutes: minutes
      }
      setPlans([...plans, newPlan])
    }
  }

  // visual of sweets filling in
  function getFill(category) {
    const planned = getPlannedMinutes(category)
    
    if (category.kind === "limit") {
      if (planned === 0) return 1 // no limit set = full cup
      const plannedMs = planned * 60000
      return Math.max(0, 1 - getTodayTotal(category) / plannedMs)
    }

    if (planned === 0) return 0
    const plannedMs = planned*60000
    return Math.min(1, getTodayTotal(category) / plannedMs)
  }

  function getFillForDay(category, dayKey) {
    const planned = getPlannedMinutesForDay(category, dayKey)
    if (planned === 0) return 0
    return Math.min(1, getTotalForDay(category, dayKey) / (planned * 60000))
  }

  function getSweetClass(category) {
    const classes = ["sweet"]
    
    if (category.kind === "limit") {
      classes.push("cup")
    }

    if (isRunning(category)) {
      classes.push("running")
    }

    if (category.kind === "limit" && getFill(category) === 0) {
      classes.push("empty")
    }

    return classes.join(" ")
  }

  function renderSweet(category) {
    return (
      <div key={category.id} className="compartment">
      <button className = "sweet-button" onClick={() => handleTap(category)}>
        {getFill(category) >= 1 && category.kind === "more" ? <span className="sparkle">⭐</span> : null}
        {category.hasArt ? (
          <div className={isRunning(category) ? "art running" : "art"}>
            <img className="art-outline" src={`/wagashi/${category.wagashi}-outline.png`} alt="" />
            <img
              src={`/wagashi/${category.wagashi}.png`}
              alt={category.name}
              style={{ clipPath: `inset(${(1 - getFill(category)) * 100}% 0 0 0)` }}
            />
          </div>
        ) : (
          <div className={getSweetClass(category)}>
            <div
              className="fill"
              style={{ height: `${getFill(category) * 100}%`, background: category.color }}
            />
          </div>
        )}
        <span className="name">{category.name}</span>
        <span className="time">{formatDuration(getTodayTotal(category))}</span>
        {isRunning(category) && (
          <span className="running-time">{formatDuration(now - getRunningSession(category).start_time)}</span>
        )}
      </button>

        {isRunning(category) && stoppingId !== category.id && (
          <button
            className="link-button"
            onClick={() => { setStoppingId(category.id); setStopTime("") }}
          >
            Stopped earlier?
          </button>
        )}

        {stoppingId === category.id && (
          <div className="stop-form">
            <input type="time" value={stopTime} onChange={(e) => setStopTime(e.target.value)} />
            <button onClick={() => stopAt(category, stopTime)}>Stop</button>
            <button onClick={() => setStoppingId(null)}>Cancel</button>
          </div>
            
        )}

      </div>
    )
  }

const plannedSweets = CATEGORIES.filter((c) => c.kind === "more" && getPlannedMinutes(c) > 0)
const completedCount = plannedSweets.filter((c) => getFill(c) >= 1).length
const totalTracked = CATEGORIES.reduce((sum, c) => sum + getTodayTotal(c), 0)
const unplannedSweets = CATEGORIES.filter((c) => c.kind === "more" && getPlannedMinutes(c) === 0)
const weekDays = getWeekDays()

  // visual output on app
  return (
    <div className = "app">
      <h1><img src="/logo.png" alt="My 和菓子 Box" className="logo" /></h1>
      <p className="summary">
        {completedCount} of {plannedSweets.length} sweets complete · {formatDuration(totalTracked)} tracked today
      </p>
    <div className="layout">
      <div className="box">
        {plannedSweets.map((category) => renderSweet(category))}
        {plannedSweets.length === 0 && (
          <p className="box-empty">Choose your sweets for the day!</p>
        )}
      </div>
      <div className="side">
        {CATEGORIES.filter((c) => c.kind === "limit").map((category) => renderSweet(category))}
      </div>
    </div>

    {unplannedSweets.length > 0 && (
      <div className="extras">
        <span className="extras-label">Not in today's box:</span>
        {unplannedSweets.map((category) => (
          <button
            key={category.id}
            className={isRunning(category) ? "chip running" : "chip"}
            onClick={() => handleTap(category)}
          >
            {category.name} {formatDuration(getTodayTotal(category))}
          </button>
        ))}
      </div>
    )}


    <section className="plan">
      <h2>Today's Plan</h2>
      {CATEGORIES.map((category) => (
        <label key={category.id}>
          {category.name}{category.kind === "limit" ? " (limit)" : ""}
          <span className="plan-input">
            <input
              type="number"
              min="0"
              value={getPlannedMinutes(category)}
              onChange={(e) => setPlannedMinutes(category, Number(e.target.value))}
            />
            min
          </span>
        </label>
      ))}
    </section>
    <section className="shelf-section">
      <h2>This week's shelf</h2>
      <div className="shelf">
        {weekDays.map((day) => {
          const isFuture = day.key > todayKey()
          const daySweets = CATEGORIES.filter(
          (c) => c.kind === "more" && getPlannedMinutesForDay(c, day.key) > 0
          )

          return (
            <div key={day.key} className="shelf-day">
              {isFuture ? (
                <div className="mini-box lid" />
              ) : (
                <div className="mini-box">
                  {daySweets.map((c) => (
                    c.hasArt ? (
                    <div key={c.id} className="mini-art">
                      <img src={`/wagashi/${c.wagashi}-outline.png`} alt="" />
                      <img
                        src={`/wagashi/${c.wagashi}.png`}
                        alt=""
                        style={{ clipPath: `inset(${(1 - getFillForDay(c, day.key)) * 100}% 0 0 0)`}}
                      />
                    </div>
                    ) : (
                      <div key={c.id} className="mini-sweet">
                        <div
                          className="fill"
                          style={{ height: `${getFillForDay(c, day.key) * 100}%`, background: c.color }}
                        />
                    </div> 
                    )
                  ))}
                </div>
              )}
              <span className={day.key === todayKey() ? "day-label today" : "day-label"}>
                {day.label}
              </span>
            </div>
          )
        })}
      </div>
    </section>
    </div>
  )
}

export default App
