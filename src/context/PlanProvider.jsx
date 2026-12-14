import { useEffect, useState } from 'react'
import { PlanContext } from './planContext'

const STORAGE_KEY = 'fittrack-plan'

function leerPlan() {
  try {
    const guardado = localStorage.getItem(STORAGE_KEY)
    return guardado ? JSON.parse(guardado) : []
  } catch {
    return []
  }
}

export function PlanProvider({ children }) {
  const [plan, setPlan] = useState(leerPlan)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plan))
  }, [plan])

  const agregar = (entrenamiento) => {
    setPlan((actual) => {
      if (actual.some((item) => item.id === entrenamiento.id)) return actual
      const { id, titulo, duracion, categoria } = entrenamiento
      return [...actual, { id, titulo, duracion, categoria, sesiones: 0, ultimaSesion: null }]
    })
  }

  const quitar = (id) => {
    setPlan((actual) => actual.filter((item) => item.id !== id))
  }

  const registrarSesion = (id) => {
    setPlan((actual) =>
      actual.map((item) =>
        item.id === id ? { ...item, sesiones: item.sesiones + 1, ultimaSesion: new Date().toISOString() } : item,
      ),
    )
  }

  const estaEnPlan = (id) => plan.some((item) => item.id === id)

  return (
    <PlanContext.Provider value={{ plan, agregar, quitar, registrarSesion, estaEnPlan }}>
      {children}
    </PlanContext.Provider>
  )
}
