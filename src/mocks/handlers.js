import { HttpResponse, http } from 'msw'
import { graphql } from 'msw/graphql'
import { detalles, entrenamientos } from './data'

export const graphqlApi = graphql.link('/graphql')

export const handlers = [
  http.get('/api/entrenamientos', ({ request }) => {
    const categoria = new URL(request.url).searchParams.get('categoria')
    const lista = categoria ? entrenamientos.filter((e) => e.categoria === categoria) : entrenamientos
    return HttpResponse.json(lista)
  }),

  http.get('/api/entrenamientos/:id', ({ params }) => {
    const entrenamiento = entrenamientos.find((e) => e.id === Number(params.id))
    if (!entrenamiento) {
      return HttpResponse.json({ mensaje: 'Entrenamiento no encontrado' }, { status: 404 })
    }
    return HttpResponse.json(entrenamiento)
  }),

  graphqlApi.query('DetalleEntrenamiento', ({ variables }) => {
    const detalle = detalles[variables.id]
    if (!detalle) {
      return HttpResponse.json({ errors: [{ message: 'Entrenamiento no encontrado' }] })
    }
    return HttpResponse.json({ data: { entrenamiento: { id: variables.id, ...detalle } } })
  }),
]
