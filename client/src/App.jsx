import { useEffect, useState } from 'react'
import './App.css'
import { fetchApiHealth } from './services/healthServices'

function App() {
  const [health, setHealth] = useState(null)

  useEffect(() => {
    async function fetchHealth() {
      const data = await fetchApiHealth()
      setHealth(data)
    }

    fetchHealth()
  }, [])

  return (
   <>
    <h1>DropDeck</h1>
    <p>{health ? health.status + " since " + Math.round(health.active_since / 60) + " minutes" : "Checking api.."}</p>
   </>
  )
}

export default App
