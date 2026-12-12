import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { HashScroll } from './components/HashScroll'
import { BenefitPage } from './pages/BenefitPage'
import {
  BENEFICIO_EXPRESION,
  BENEFICIO_PSICOLOGICO,
  BENEFICIO_SANACION,
} from './pages/benefitContent'
import { Home } from './pages/Home'
import { Privacy } from './pages/Privacy'

export default function App() {
  return (
    <BrowserRouter>
      <HashScroll />
      <div
        className="min-h-screen bg-[#0C0C0C] font-kanit"
        style={{ overflowX: 'clip' }}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/beneficio-expresion.html"
            element={<BenefitPage content={BENEFICIO_EXPRESION} />}
          />
          <Route
            path="/beneficio-psicologico.html"
            element={<BenefitPage content={BENEFICIO_PSICOLOGICO} />}
          />
          <Route
            path="/beneficio-sanacion.html"
            element={<BenefitPage content={BENEFICIO_SANACION} />}
          />
          <Route path="/privacy.html" element={<Privacy />} />
          <Route
            path="/benficio-psicologico.html"
            element={<Navigate to="/beneficio-psicologico.html" replace />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
