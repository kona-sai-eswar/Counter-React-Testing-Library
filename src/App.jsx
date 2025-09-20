import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>count {count}</div>
      <button onClick={()=>setCount(p=>p+1)}>inc</button>
      <button onClick={()=>setCount(p=>p-1)}>dec</button>
      <button onClick={()=>setCount(0)}>reset</button>
    </>
  )
}

export default App
