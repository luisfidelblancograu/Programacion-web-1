import { useState, useRef } from 'react'
import './App.css'
import Header from './components/header.jsx'
import Main from './components/main.jsx'

function App() {
  // const [count, setCount] = useState(0)

  return (
    // <img src="/Pornhub-Logo.wine.png" alt="Pornhub en directo"/>

    <>
      <Header img="/utad.png"></Header>
      <Main title="Mis tareas"></Main>
    </>
  )
}

export default App
