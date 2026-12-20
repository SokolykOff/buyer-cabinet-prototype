import { useCallback, useEffect, useState } from 'react'
import { DEFAULT_STATE_ID, STATES } from '../data/states'
import type { StateConfig } from '../types/order'

const readId = (): number => {
  const n = Number(new URLSearchParams(window.location.search).get('state'))
  return Number.isInteger(n) && n >= 1 && n <= STATES.length ? n : DEFAULT_STATE_ID
}

/** Демо-состояние, синхронизированное с ?state=1…5. */
export function useDemoState(): [StateConfig, (id: number) => void] {
  const [id, setId] = useState(readId)
  useEffect(() => {
    const onPop = () => setId(readId())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  const select = useCallback((next: number) => {
    setId(next)
    const url = new URL(window.location.href)
    url.searchParams.set('state', String(next))
    window.history.replaceState(null, '', url)
  }, [])
  return [STATES[id - 1], select]
}
