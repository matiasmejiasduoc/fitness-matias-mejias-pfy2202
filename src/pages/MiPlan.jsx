import { Link } from 'react-router-dom'
import { usePlan } from '../context/usePlan'
import { formatearDuracion, formatearFecha, nombreCategoria } from '../utils/format'

export default function MiPlan() {
  const { plan, quitar, registrarSesion } = usePlan()

  if (plan.length === 0) {
    return (
      <section>
        <h1>Mi plan</h1>
        <p>Todavía no agregas entrenamientos a tu plan.</p>
        <Link to="/" className="btn">
          Ver entrenamientos
        </Link>
      </section>
    )
  }

  const totalSesiones = plan.reduce((total, item) => total + item.sesiones, 0)
  const minutosTotales = plan.reduce((total, item) => total + item.sesiones * item.duracion, 0)

  return (
    <section>
      <h1>Mi plan</h1>

      <div className="resumen">
        <div>
          <span>Entrenamientos</span>
          <strong>{plan.length}</strong>
        </div>
        <div>
          <span>Sesiones realizadas</span>
          <strong data-testid="total-sesiones">{totalSesiones}</strong>
        </div>
        <div>
          <span>Tiempo entrenado</span>
          <strong>{formatearDuracion(minutosTotales)}</strong>
        </div>
      </div>

      <table className="tabla">
        <thead>
          <tr>
            <th>Entrenamiento</th>
            <th>Categoría</th>
            <th>Sesiones</th>
            <th>Última sesión</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {plan.map((item) => (
            <tr key={item.id} data-testid="fila-plan">
              <td>
                <Link to={`/entrenamientos/${item.id}`}>{item.titulo}</Link>
              </td>
              <td>{nombreCategoria(item.categoria)}</td>
              <td>{item.sesiones}</td>
              <td>{formatearFecha(item.ultimaSesion)}</td>
              <td className="acciones">
                <button type="button" className="btn btn-principal" onClick={() => registrarSesion(item.id)}>
                  Registrar sesión
                </button>
                <button type="button" className="btn" onClick={() => quitar(item.id)}>
                  Quitar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
