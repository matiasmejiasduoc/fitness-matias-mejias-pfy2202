export const CATEGORIAS = [
  { valor: '', nombre: 'Todas' },
  { valor: 'cardio', nombre: 'Cardio' },
  { valor: 'fuerza', nombre: 'Fuerza' },
  { valor: 'flexibilidad', nombre: 'Flexibilidad' },
]

export function nombreCategoria(valor) {
  const categoria = CATEGORIAS.find((c) => c.valor === valor)
  return categoria ? categoria.nombre : valor
}

export function formatearDuracion(minutos) {
  if (minutos < 60) return `${minutos} min`
  const horas = Math.floor(minutos / 60)
  const resto = minutos % 60
  return resto === 0 ? `${horas} h` : `${horas} h ${resto} min`
}

export function formatearFecha(iso) {
  if (!iso) return 'Sin registros'
  return new Date(iso).toLocaleDateString('es-CL', { day: '2-digit', month: '2-digit', year: 'numeric' })
}
