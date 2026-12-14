import { screen, within } from '@testing-library/react'
import { HttpResponse, http } from 'msw'
import { server } from '../mocks/server'
import { renderApp } from './renderApp'

describe('Listado de entrenamientos', () => {
  it('muestra un mensaje de carga y luego los entrenamientos', async () => {
    renderApp('/')
    expect(screen.getByRole('status')).toHaveTextContent('Cargando entrenamientos...')

    expect(await screen.findAllByTestId('tarjeta-entrenamiento')).toHaveLength(8)
    expect(screen.getByText('8 entrenamientos')).toBeInTheDocument()
  })

  it('muestra título, duración y categoría de cada entrenamiento', async () => {
    renderApp('/')
    const tarjetas = await screen.findAllByTestId('tarjeta-entrenamiento')
    const primera = within(tarjetas[0])

    expect(primera.getByRole('heading', { name: 'Trote suave' })).toBeInTheDocument()
    expect(primera.getByText('Cardio')).toBeInTheDocument()
    expect(primera.getByText('30 min · Principiante')).toBeInTheDocument()
  })

  it('filtra los entrenamientos por categoría', async () => {
    const { user } = renderApp('/')
    await screen.findAllByTestId('tarjeta-entrenamiento')

    await user.selectOptions(screen.getByLabelText('Categoría'), 'fuerza')

    expect(await screen.findByText('3 entrenamientos')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Core y abdomen' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Trote suave' })).not.toBeInTheDocument()
  })

  it('busca entrenamientos por nombre', async () => {
    const { user } = renderApp('/')
    await screen.findAllByTestId('tarjeta-entrenamiento')

    await user.type(screen.getByLabelText('Buscar'), 'YOGA')

    expect(screen.getByText('1 entrenamiento')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Yoga para la mañana' })).toBeInTheDocument()
  })

  it('avisa cuando la búsqueda no tiene resultados', async () => {
    const { user } = renderApp('/')
    await screen.findAllByTestId('tarjeta-entrenamiento')

    await user.type(screen.getByLabelText('Buscar'), 'natación')

    expect(screen.getByText('No hay entrenamientos que coincidan con la búsqueda.')).toBeInTheDocument()
  })

  it('muestra un error si la API falla y permite reintentar', async () => {
    let llamadas = 0
    server.use(
      http.get('/api/entrenamientos', () => {
        llamadas += 1
        if (llamadas === 1) return new HttpResponse(null, { status: 500 })
        return HttpResponse.json([{ id: 1, titulo: 'Trote suave', duracion: 30, categoria: 'cardio', nivel: 'Principiante' }])
      }),
    )
    const { user } = renderApp('/')

    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudieron cargar los entrenamientos.')

    await user.click(screen.getByRole('button', { name: 'Reintentar' }))

    expect(await screen.findAllByTestId('tarjeta-entrenamiento')).toHaveLength(1)
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
