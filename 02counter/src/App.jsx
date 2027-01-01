import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

  let [counter, setCounter] = useState(15)
  
  // let counter = 15 

  const addValue = () =>{
    // counter = counter + 1
    // assignment counter value cannot be greater than 20
    if (counter >= 20) {
      alert("Counter value cannot be greater than 20")
      return
    }
    setCounter(counter + 1)
  }

  const removeValue = () =>{
    // assignment counter value cannot be less than 0
    if (counter <= 0) {
      alert("Counter value cannot be less than 0")
      return
    }
    setCounter(counter - 1)
  }

  return (
    <>
      <h1>Chai aur react</h1>
      <h2>Counter value: {counter}</h2>

      <button onClick={addValue}
      >Add value {counter}</button>
      <br/>
      <button onClick={removeValue}
      >remove value {counter}</button>
    </>
  )
}

export default App
