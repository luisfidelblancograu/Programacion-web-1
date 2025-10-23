import { useState, useRef } from 'react'
import './App.css'

/*
function App() {
  const [count, setCount] = useState(0)
  let tmpCount = 0;
  return (
    <>
      <div>
        <h1>Variables en React</h1>
        <button onClick={() => tmpCount++}> Pincha sin ver </button>
        <button onClick={() => setCount(tmpCount)}> Pincha! </button>
        <button onClick={() => setCount(0)}>Reset</button>

        <h1>Count is {count}</h1>

      </div>
    </>
  )
}
*/

function App() {
  const [count, setCount] = useState(0)
  let tmpCount = useRef(0);
  return (
    <>
      <div>
        <h1>Variables en React</h1>
        <button onClick={() => tmpCount.current++}> Pincha sin ver </button>
        <button onClick={() => setCount(tmpCount.current)}> Pincha! </button>
        <button onClick={() => {
          tmpCount.current = 0;
          setCount(0)
        }}>Reset</button>

        <h1>Count is {count}</h1>

      </div>
    </>
  )
}

export default App
