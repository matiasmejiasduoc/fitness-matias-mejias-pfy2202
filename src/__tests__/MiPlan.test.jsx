import { screen, within } from '@testing-library/react'
import { renderApp } from './renderApp'

const planGuardado = [
  { id: 1, titulo: 'Trote suave', duracion: 30, categoria: 'cardio', sesiones: 2, ultimaSesion: '2026-12-01T12:00:00.000Z' },
  { id: 6, titulo: 'Core y abdomen', duracion: 15, categoria: 'fuerza', sesiones: 0, ultimaSesion: null },
]

describe('Mi plan', () => {
  it('muestra un mensaje cuando el plan está vacío', () => {
    renderApp('/mi-plan')

    expect(screen.getByText('Todavía no agregas entrenamientos a tu plan.')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ver entrenamientos' })).toHaveAttribute('href', '/')
  })

  it('carga el plan guardado y muestra el resumen', () => {
    localStorage.setItem('fittrack-plan', JSON.stringify(planGuardado))
    renderApp('/mi-plan')

    expect(screen.getAllByTestId('fila-plan')).toHaveLength(2)
    expect(screen.getByTestId('total-sesiones')).toHaveTextContent('2')
    expect(screen.getByText('1 h')).toBeInTheDocument()
    expect(screen.getByText('Sin registros')).toBeInTheDocument()
  })

  it('registra una sesión y actualiza el resumen', async () => {
    localStorage.setItem('fittrack-plan', JSON.stringify(planGuardado))
    const { user } = renderApp('/mi-plan')
    const fila = screen.getAllByTestId('fila-plan')[1]

    await user.click(within(fila).getByRole('button', { name: 'Registrar sesión' }))

    expect(within(fila).getByRole('cell', { name: '1' })).toBeInTheDocument()
    expect(within(fila).queryByText('Sin registros')).not.toBeInTheDocument()
    expect(screen.getByTestId('total-sesiones')).toHaveTextContent('3')
    expect(screen.getByText('1 h 15 min')).toBeInTheDocument()

    const guardado = JSON.parse(localStorage.getItem('fittrack-plan'))
    expect(guardado[1].sesiones).toBe(1)
  })

  it('quita un entrenamiento del plan', async () => {
    localStorage.setItem('fittrack-plan', JSON.stringify(planGuardado))
    const { user } = renderApp('/mi-plan')

    await user.click(within(screen.getAllByTestId('fila-plan')[0]).getByRole('button', { name: 'Quitar' }))

    expect(screen.getAllByTestId('fila-plan')).toHaveLength(1)
    expect(screen.queryByText('Trote suave')).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Mi plan (1)' })).toBeInTheDocument()
  })

  it('ignora datos corruptos en el almacenamiento local', () => {
    localStorage.setItem('fittrack-plan', '{no es json')
    renderApp('/mi-plan')

    expect(screen.getByText('Todavía no agregas entrenamientos a tu plan.')).toBeInTheDocument()
  })
})
