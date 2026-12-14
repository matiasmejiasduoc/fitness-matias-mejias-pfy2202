import { HttpResponse, http } from 'msw'
import { graphqlApi } from '../mocks/handlers'
import { server } from '../mocks/server'
import { getEntrenamiento, getEntrenamientos } from '../services/api'
import { getDetalleEntrenamiento } from '../services/graphql'

describe('API REST de entrenamientos', () => {
  it('lista todos los entrenamientos', async () => {
    const lista = await getEntrenamientos()
    expect(lista).toHaveLength(8)
    expect(lista[0]).toEqual(expect.objectContaining({ titulo: 'Trote suave', categoria: 'cardio', duracion: 30 }))
  })

  it('filtra por categoría', async () => {
    const lista = await getEntrenamientos('flexibilidad')
    expect(lista).toHaveLength(2)
    expect(lista.every((e) => e.categoria === 'flexibilidad')).toBe(true)
  })

  it('lanza un error cuando la API falla', async () => {
    server.use(http.get('/api/entrenamientos', () => new HttpResponse(null, { status: 500 })))
    await expect(getEntrenamientos()).rejects.toThrow('No se pudieron cargar los entrenamientos.')
  })

  it('obtiene un entrenamiento por id', async () => {
    const entrenamiento = await getEntrenamiento(2)
    expect(entrenamiento.titulo).toBe('Fuerza tren superior')
  })

  it('avisa cuando el entrenamiento no existe', async () => {
    await expect(getEntrenamiento(999)).rejects.toThrow('El entrenamiento que buscas no existe.')
  })

  it('lanza un error genérico si el servidor responde con error', async () => {
    server.use(http.get('/api/entrenamientos/:id', () => new HttpResponse(null, { status: 500 })))
    await expect(getEntrenamiento(1)).rejects.toThrow('No se pudo cargar el entrenamiento.')
  })
})

describe('API GraphQL de detalle', () => {
  it('trae ejercicios y calorías del entrenamiento', async () => {
    const detalle = await getDetalleEntrenamiento('3')
    expect(detalle.calorias).toBe(300)
    expect(detalle.ejercicios).toHaveLength(4)
    expect(detalle.ejercicios[0]).toEqual({ nombre: 'Burpees', series: 4, repeticiones: '40 s' })
  })

  it('devuelve el mensaje de error de GraphQL', async () => {
    await expect(getDetalleEntrenamiento(50)).rejects.toThrow('Entrenamiento no encontrado')
  })

  it('lanza un error si la respuesta HTTP no es correcta', async () => {
    server.use(graphqlApi.query('DetalleEntrenamiento', () => new HttpResponse(null, { status: 500 })))
    await expect(getDetalleEntrenamiento(1)).rejects.toThrow('No se pudo cargar el detalle.')
  })
})
