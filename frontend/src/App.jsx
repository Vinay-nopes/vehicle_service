import { useState } from 'react'
import VehicleServicePackages from './VehiclePackages'
import Login from './Login'
import './App.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const handleLogin = () => {
    setIsAuthenticated(true)
  }

  return (
    <>
      {!isAuthenticated ? (
        <Login onLogin={handleLogin} />
      ) : (
        <VehicleServicePackages />
      )}
    </>
  )
}

export default App
