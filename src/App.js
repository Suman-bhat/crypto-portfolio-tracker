import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import Portfolio from './components/Portfolio'

function App() {
  const [activeTab, setActiveTab] = useState('Dashboard')

  return (
    <div style={{ background: '#0f172a', minHeight: '100vh' }}>
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      {activeTab === 'Dashboard' && <Dashboard />}
      {activeTab === 'Portfolio' && <Portfolio />}
    </div>
  )
}

export default App