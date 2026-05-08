import { Routes, Route } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import ClinicaDetail from './components/ClinicaDetail'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/clinica/:id" element={<ClinicaDetail />} />
    </Routes>
  )
}

export default App