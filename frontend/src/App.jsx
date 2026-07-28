import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import AppMobile from './pages/AppMobile'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/app" element={<AppMobile />} />
    </Routes>
  )
}

export default App