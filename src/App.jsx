import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import { PlanProvider } from './context/PlanProvider'
import DetalleEntrenamiento from './pages/DetalleEntrenamiento'
import Entrenamientos from './pages/Entrenamientos'
import MiPlan from './pages/MiPlan'
import NoEncontrada from './pages/NoEncontrada'

export function AppRoutes() {
  return (
    <PlanProvider>
      <Navbar />
      <main className="contenedor">
        <Routes>
          <Route path="/" element={<Entrenamientos />} />
          <Route path="/entrenamientos/:id" element={<DetalleEntrenamiento />} />
          <Route path="/mi-plan" element={<MiPlan />} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>
      <footer className="pie">FitTrack · Desarrollo Frontend II</footer>
    </PlanProvider>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
