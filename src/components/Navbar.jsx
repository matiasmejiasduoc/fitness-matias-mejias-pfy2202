import { Link, NavLink } from 'react-router-dom'
import { usePlan } from '../context/usePlan'

export default function Navbar() {
  const { plan } = usePlan()

  return (
    <header className="navbar">
      <div className="contenedor navbar-contenido">
        <Link to="/" className="marca">
          FitTrack
        </Link>
        <nav>
          <NavLink to="/" end>
            Entrenamientos
          </NavLink>
          <NavLink to="/mi-plan" data-testid="link-mi-plan">
            Mi plan ({plan.length})
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
