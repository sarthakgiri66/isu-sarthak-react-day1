import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './assets/App.css'
import Dashboard from './components/layout/Dashboard'
import UserGateway from './components/common/UserGateway'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'

function App() {
  const user = { name: "Alex", role: "admin", status: "active" }

  return (
    <>
      <Navbar />
      <Dashboard />
      <UserGateway user={user} />
      <Footer />
    </>
  )
}

export default App
