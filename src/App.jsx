import React from 'react'
import { Routes, Route } from 'react-router-dom'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import Frameworks from './pages/Frameworks'
import Simulators from './pages/Simulators'
import Insights from './pages/Insights'
import { AppProvider } from './context/AppContext'

function App() {
  return (
    <AppProvider>
      <AppShell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/frameworks" element={<Frameworks />} />
          <Route path="/simulators" element={<Simulators />} />
          <Route path="/insights" element={<Insights />} />
        </Routes>
      </AppShell>
    </AppProvider>
  )
}

export default App