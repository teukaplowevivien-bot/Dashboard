import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Overview from './pages/Overview'
import Portfolio from './pages/Portfolio'
import Finance from './pages/Finance'
import Settings from './pages/Settings'

export default function App() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ flex: 1, overflowY: 'auto', minHeight: '100vh' }}>
        <Routes>
          <Route path="/"          element={<Overview />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/finance"   element={<Finance />} />
          <Route path="/settings"  element={<Settings />} />
        </Routes>
      </main>
    </div>
  )
}
