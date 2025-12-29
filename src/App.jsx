import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0);
  const increment = () => {
    setCount(count + 1);
  }
  const decrement = () => {
    setCount(count - 1);
  }
  
  return (
    <div className="app" >
      <h1>My counter App</h1>
      <h2>count : {count}</h2>
      <button onClick={increment}> + </button>
      <br />
      <button onClick={decrement}> - </button>
    </div>
  )
}

export default App
