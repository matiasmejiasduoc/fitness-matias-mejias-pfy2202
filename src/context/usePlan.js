import { useContext } from 'react'
import { PlanContext } from './planContext'

export function usePlan() {
  const context = useContext(PlanContext)
  if (!context) {
    throw new Error('usePlan debe usarse dentro de PlanProvider')
  }
  return context
}
