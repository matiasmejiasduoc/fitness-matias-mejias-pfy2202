import { formatearDuracion, formatearFecha, nombreCategoria } from '../utils/format'

describe('utilidades de formato', () => {
  it('muestra los minutos cuando la duración es menor a una hora', () => {
    expect(formatearDuracion(45)).toBe('45 min')
  })

  it('muestra horas exactas sin minutos', () => {
    expect(formatearDuracion(120)).toBe('2 h')
  })

  it('muestra horas y minutos', () => {
    expect(formatearDuracion(95)).toBe('1 h 35 min')
  })

  it('traduce el valor de la categoría a su nombre', () => {
    expect(nombreCategoria('fuerza')).toBe('Fuerza')
    expect(nombreCategoria('natacion')).toBe('natacion')
  })

  it('indica cuando no hay fecha de última sesión', () => {
    expect(formatearFecha(null)).toBe('Sin registros')
  })

  it('formatea la fecha en formato chileno', () => {
    expect(formatearFecha('2026-12-05T12:00:00.000Z')).toBe('05-12-2026')
  })
})
