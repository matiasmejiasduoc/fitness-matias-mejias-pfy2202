import { Link, useParams } from 'react-router-dom'
import Cargando from '../components/Cargando'
import MensajeError from '../components/MensajeError'
import TablaEjercicios from '../components/TablaEjercicios'
import { usePlan } from '../context/usePlan'
import { useAsync } from '../hooks/useAsync'
import { getEntrenamiento } from '../services/api'
import { getDetalleEntrenamiento } from '../services/graphql'
import { formatearDuracion, nombreCategoria } from '../utils/format'

export default function DetalleEntrenamiento() {
  const { id } = useParams()
  const { agregar, estaEnPlan } = usePlan()
  const general = useAsync(getEntrenamiento, id)
  const detalle = useAsync(getDetalleEntrenamiento, id)

  if (general.cargando) return <Cargando texto="Cargando entrenamiento..." />

  if (general.error) {
    return (
      <section>
        <MensajeError mensaje={general.error.message} />
        <Link to="/">Volver a entrenamientos</Link>
      </section>
    )
  }

  const entrenamiento = general.data
  const agregado = estaEnPlan(entrenamiento.id)

  return (
    <section>
      <Link to="/" className="volver">
        ← Volver
      </Link>

      <div className="detalle-cabecera">
        <div>
          <h1>{entrenamiento.titulo}</h1>
          <p className="texto-suave">
            {nombreCategoria(entrenamiento.categoria)} · {formatearDuracion(entrenamiento.duracion)} · {entrenamiento.nivel}
          </p>
        </div>
        <button type="button" className="btn btn-principal" onClick={() => agregar(entrenamiento)} disabled={agregado}>
          {agregado ? 'Ya está en tu plan' : 'Agregar a mi plan'}
        </button>
      </div>

      {detalle.cargando && <Cargando texto="Cargando ejercicios..." />}
      {detalle.error && <MensajeError mensaje={detalle.error.message} onReintentar={detalle.recargar} />}
      {detalle.data && (
        <>
          <p>{detalle.data.descripcion}</p>
          <p data-testid="calorias">
            <strong>Calorías aproximadas:</strong> {detalle.data.calorias} kcal
          </p>
          <h2>Ejercicios</h2>
          <TablaEjercicios ejercicios={detalle.data.ejercicios} />
        </>
      )}
    </section>
  )
}
