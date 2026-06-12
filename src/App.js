import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'

function App() {
  const [activeTab, setActiveTab] = useState('Dashboard')

  return (
    <div>
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <Dashboard activeTab={activeTab} />
    </div>
  )
}

export default App