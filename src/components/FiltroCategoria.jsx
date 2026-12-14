import { CATEGORIAS } from '../utils/format'

export default function FiltroCategoria({ valor, onChange }) {
  return (
    <div className="filtro">
      <label htmlFor="categoria">Categoría</label>
      <select id="categoria" value={valor} onChange={(e) => onChange(e.target.value)}>
        {CATEGORIAS.map((c) => (
          <option key={c.valor} value={c.valor}>
            {c.nombre}
          </option>
        ))}
      </select>
    </div>
  )
}
