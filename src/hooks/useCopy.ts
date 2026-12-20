import { useCallback, useEffect, useRef, useState } from 'react'
import { copyText } from '../utils/clipboard'

export function useCopy(value: string) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number>()
  useEffect(() => () => window.clearTimeout(timer.current), [])
  const copy = useCallback(async () => {
    if (await copyText(value)) {
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 1600)
    }
  }, [value])
  return { copied, copy }
}
