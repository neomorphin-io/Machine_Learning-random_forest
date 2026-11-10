import { useContext } from 'react'
import { AcademicContext } from './academicContextObject'

export function useAcademic() {
  const ctx = useContext(AcademicContext)
  if (!ctx) {
    throw new Error('useAcademic must be used within an AcademicProvider')
  }
  return ctx
}

