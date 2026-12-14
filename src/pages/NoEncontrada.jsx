import { Link } from 'react-router-dom'

export default function NoEncontrada() {
  return (
    <section>
      <h1>Página no encontrada</h1>
      <p>La dirección que ingresaste no existe.</p>
      <Link to="/">Ir al inicio</Link>
    </section>
  )
}
