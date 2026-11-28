import './App.css'
import { useState } from 'react'

const CATEGORIES = [
  { id: "cooking", name: "Cooking", wagashi: "sakura-mochi"},
  { id: "studying", name: "Studying", wagashi: "ichigo-daifuku"},
  { id: "exercising", name: "Exercising", wagashi: "ohagi"},
  { id: "chores", name: "Chores", wagashi: "monaka"}
]


function App() {
  const [sessions, setSessions] = useState([])
  function handleTap(category) {
    const running = sessions.find((session) => session.category_id === category.id && session.end_time === null)

    if (running) {
      setSessions(sessions.map((session) => session.id === running ? {...sessions, end_time: Date.now()} : session))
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

  function isRunning(category) {
    return sessions.some((session) => session.category_id === category.id && session.end_time === null)
  }

  return (
    <div>
      <h1>My Wagashi Box</h1>
      {CATEGORIES.map((category) => (
        <button key={category.id} onClick={() => handleTap(category)}>
          {category.name}{isRunning(category) ? " (running)" : ""} 
        </button>
      ))}
      <pre>{JSON.stringify(sessions, null, 2)}</pre>
    </div>
  )
}

export default App
