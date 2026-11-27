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
    const newSession = {
      id: crypto.randomUUID(),
      category_id: category.id,
      start_time: Date.now(),
      end_time: null
    }
    setSessions([...sessions, newSession])
  }
  return (
    <div>
      <h1>My Wagashi Box</h1>
      {CATEGORIES.map((category) => (
        <button key={category.id} onClick={() => handleTap(category)}>
          {category.name} 
        </button>
      ))}
      <pre>{JSON.stringify(sessions, null, 2)}</pre>
    </div>
  )
}

export default App
