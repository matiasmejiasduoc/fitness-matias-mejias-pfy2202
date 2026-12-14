const API_URL = `${window.location.origin}/api`

export async function getEntrenamientos(categoria = '') {
  const query = categoria ? `?categoria=${encodeURIComponent(categoria)}` : ''
  const response = await fetch(`${API_URL}/entrenamientos${query}`)

  if (!response.ok) {
    throw new Error('No se pudieron cargar los entrenamientos.')
  }
  return response.json()
}

export async function getEntrenamiento(id) {
  const response = await fetch(`${API_URL}/entrenamientos/${id}`)

  if (response.status === 404) {
    throw new Error('El entrenamiento que buscas no existe.')
  }
  if (!response.ok) {
    throw new Error('No se pudo cargar el entrenamiento.')
  }
  return response.json()
}
