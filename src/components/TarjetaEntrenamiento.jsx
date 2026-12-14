import { Link } from 'react-router-dom'
import { formatearDuracion, nombreCategoria } from '../utils/format'

export default function TarjetaEntrenamiento({ entrenamiento }) {
  const { id, titulo, duracion, categoria, nivel } = entrenamiento

  return (
    <article className="tarjeta" data-testid="tarjeta-entrenamiento">
      <span className={`etiqueta etiqueta-${categoria}`}>{nombreCategoria(categoria)}</span>
      <h3>{titulo}</h3>
      <p className="texto-suave">
        {formatearDuracion(duracion)} · {nivel}
      </p>
      <Link to={`/entrenamientos/${id}`} className="btn">
        Ver detalle
      </Link>
    </article>
  )
}
