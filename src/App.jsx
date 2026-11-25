import './App.css'

const CATEGORIES = [
  { id: "cooking", name: "Cooking", wagashi: "sakura-mochi"},
  { id: "studying", name: "Studying", wagashi: "ichigo-daifuku"},
  { id: "exercising", name: "Exercising", wagashi: "ohagi"},
  { id: "chores", name: "Chores", wagashi: "monaka"}
]


function App() {
  return (
    <div>
      <h1>My Wagashi Box</h1>
      {CATEGORIES.map((category) => (
        <button key={category.id} onClick={() => console.log(category.name)}>
          {category.name} 
        </button>
      ))}
    </div>
  )
}

export default App
