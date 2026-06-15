import { useState } from 'react'
import './App.css'

export default function App() {
  const [waved, setWaved] = useState(false)

  return (
    <main className="page">
      <div className="card">
        <span
          className={`wave ${waved ? 'animate' : ''}`}
          onAnimationEnd={() => setWaved(false)}
          role="img"
          aria-label="waving hand"
        >
          👋
        </span>
        <h1>Hello, World!</h1>
        <p>Welcome to your React app — built with Vite.</p>
        <button onClick={() => setWaved(true)}>Say hi back</button>
      </div>
    </main>
  )
}
