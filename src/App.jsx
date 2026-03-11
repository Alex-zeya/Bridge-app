import { Navigate, Route, Routes } from 'react-router-dom'
import { BridgeProvider } from './context/BridgeContext'
import Home from './pages/Home'
import CheckIn from './pages/CheckIn'
import StressMeter from './pages/StressMeter'
import QuickGuide from './pages/QuickGuide'
import Recommendations from './pages/Recommendations'
import Template from './pages/Template'
import TenMinuteAction from './pages/TenMinuteAction'
import NextStep from './pages/NextStep'
import Resources from './pages/Resources'
import Credits from './pages/Credits'

function App() {
  return (
    <BridgeProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/check-in" element={<CheckIn />} />
        <Route path="/quick-guide" element={<QuickGuide />} />
        <Route path="/stress-meter" element={<StressMeter />} />
        <Route path="/recommendations" element={<Recommendations />} />
        <Route path="/template" element={<Template />} />
        <Route path="/ten-minute-action" element={<TenMinuteAction />} />
        <Route path="/next-step" element={<NextStep />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/credits" element={<Credits />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BridgeProvider>
  )
}

export default App
