import { useState } from 'react'
import Cargando from '../components/Cargando'
import FiltroCategoria from '../components/FiltroCategoria'
import MensajeError from '../components/MensajeError'
import TarjetaEntrenamiento from '../components/TarjetaEntrenamiento'
import { useAsync } from '../hooks/useAsync'
import { getEntrenamientos } from '../services/api'

export default function Entrenamientos() {
  const [categoria, setCategoria] = useState('')
  const [busqueda, setBusqueda] = useState('')
  const { data, error, cargando, recargar } = useAsync(getEntrenamientos, categoria)

  const texto = busqueda.trim().toLowerCase()
  const lista = (data ?? []).filter((e) => e.titulo.toLowerCase().includes(texto))

  return (
    <section>
      <h1>Entrenamientos</h1>
      <p className="texto-suave">Elige un entrenamiento para ver sus ejercicios y agregarlo a tu plan.</p>

      <div className="barra-filtros">
        <div className="filtro">
          <label htmlFor="busqueda">Buscar</label>
          <input
            id="busqueda"
            type="search"
            placeholder="Ej: yoga"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
        <FiltroCategoria valor={categoria} onChange={setCategoria} />
      </div>

      {cargando && <Cargando texto="Cargando entrenamientos..." />}
      {error && <MensajeError mensaje={error.message} onReintentar={recargar} />}

      {data && (
        <>
          <p className="texto-suave" data-testid="total-resultados">
            {lista.length} {lista.length === 1 ? 'entrenamiento' : 'entrenamientos'}
          </p>
          {lista.length === 0 ? (
            <p>No hay entrenamientos que coincidan con la búsqueda.</p>
          ) : (
            <div className="grilla">
              {lista.map((e) => (
                <TarjetaEntrenamiento key={e.id} entrenamiento={e} />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  )
}
