import { screen } from '@testing-library/react'
import { HttpResponse } from 'msw'
import { graphqlApi } from '../mocks/handlers'
import { server } from '../mocks/server'
import { renderApp } from './renderApp'

describe('Detalle de entrenamiento', () => {
  it('muestra la información del REST y los ejercicios del GraphQL', async () => {
    renderApp('/entrenamientos/2')

    expect(await screen.findByRole('heading', { name: 'Fuerza tren superior' })).toBeInTheDocument()
    expect(screen.getByText('Fuerza · 45 min · Intermedio')).toBeInTheDocument()

    expect(await screen.findByText('Rutina para pecho, espalda y brazos con mancuernas.')).toBeInTheDocument()
    expect(screen.getByTestId('calorias')).toHaveTextContent('320 kcal')

    const filas = screen.getAllByRole('row')
    expect(filas).toHaveLength(5)
    expect(screen.getByRole('cell', { name: 'Press de banca' })).toBeInTheDocument()
  })

  it('permite agregar el entrenamiento al plan una sola vez', async () => {
    const { user } = renderApp('/entrenamientos/1')
    const boton = await screen.findByRole('button', { name: 'Agregar a mi plan' })

    await user.click(boton)

    expect(screen.getByRole('button', { name: 'Ya está en tu plan' })).toBeDisabled()
    expect(screen.getByRole('link', { name: 'Mi plan (1)' })).toBeInTheDocument()
  })

  it('muestra un error cuando el entrenamiento no existe', async () => {
    renderApp('/entrenamientos/999')

    expect(await screen.findByRole('alert')).toHaveTextContent('El entrenamiento que buscas no existe.')
    expect(screen.getByRole('link', { name: 'Volver a entrenamientos' })).toBeInTheDocument()
  })

  it('muestra un error si falla el GraphQL y permite reintentar', async () => {
    let llamadas = 0
    server.use(
      graphqlApi.query('DetalleEntrenamiento', () => {
        llamadas += 1
        if (llamadas === 1) {
          return HttpResponse.json({ errors: [{ message: 'Servicio de detalle no disponible' }] })
        }
        return HttpResponse.json({
          data: {
            entrenamiento: { id: 1, descripcion: 'Detalle recuperado', calorias: 100, ejercicios: [] },
          },
        })
      }),
    )
    const { user } = renderApp('/entrenamientos/1')

    expect(await screen.findByRole('alert')).toHaveTextContent('Servicio de detalle no disponible')

    await user.click(screen.getByRole('button', { name: 'Reintentar' }))

    expect(await screen.findByText('Detalle recuperado')).toBeInTheDocument()
  })

  it('vuelve al listado con el enlace Volver', async () => {
    const { user } = renderApp('/entrenamientos/1')
    await user.click(await screen.findByRole('link', { name: '← Volver' }))

    expect(await screen.findByRole('heading', { name: 'Entrenamientos', level: 1 })).toBeInTheDocument()
  })
})
