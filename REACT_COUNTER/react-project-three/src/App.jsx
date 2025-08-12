import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import React_counter from './components/React_counter'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <React_counter />
    </div>
  )
}

export default App
