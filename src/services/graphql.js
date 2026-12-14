const GRAPHQL_URL = `${window.location.origin}/graphql`

export const DETALLE_ENTRENAMIENTO = `
  query DetalleEntrenamiento($id: Int!) {
    entrenamiento(id: $id) {
      id
      descripcion
      calorias
      ejercicios {
        nombre
        series
        repeticiones
      }
    }
  }
`

export async function getDetalleEntrenamiento(id) {
  const response = await fetch(GRAPHQL_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      operationName: 'DetalleEntrenamiento',
      query: DETALLE_ENTRENAMIENTO,
      variables: { id: Number(id) },
    }),
  })

  if (!response.ok) {
    throw new Error('No se pudo cargar el detalle.')
  }

  const { data, errors } = await response.json()
  if (errors && errors.length > 0) {
    throw new Error(errors[0].message)
  }
  return data.entrenamiento
}
