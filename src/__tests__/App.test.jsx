import { render, renderHook, screen, within } from '@testing-library/react'
import App from '../App'
import { usePlan } from '../context/usePlan'
import { renderApp } from './renderApp'

describe('Navegación de la aplicación', () => {
  it('renderiza la app completa con el navbar', async () => {
    render(<App />)

    expect(screen.getByRole('link', { name: 'FitTrack' })).toBeInTheDocument()
    expect(await screen.findAllByTestId('tarjeta-entrenamiento')).toHaveLength(8)
  })

  it('recorre el flujo completo: listado, detalle y plan', async () => {
    const { user } = renderApp('/')

    const tarjetas = await screen.findAllByTestId('tarjeta-entrenamiento')
    await user.click(within(tarjetas[2]).getByRole('link', { name: 'Ver detalle' }))

    expect(await screen.findByRole('heading', { name: 'HIIT 20 minutos' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Agregar a mi plan' }))
    await user.click(screen.getByRole('link', { name: 'Mi plan (1)' }))

    expect(screen.getByRole('heading', { name: 'Mi plan' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'HIIT 20 minutos' })).toBeInTheDocument()
  })

  it('muestra la página de no encontrada en rutas inexistentes', () => {
    renderApp('/ruta-que-no-existe')

    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument()
  })

  it('usePlan lanza un error si se usa fuera del provider', () => {
    const consola = jest.spyOn(console, 'error').mockImplementation(() => {})

    expect(() => renderHook(() => usePlan())).toThrow('usePlan debe usarse dentro de PlanProvider')
    consola.mockRestore()
  })
})
