import { Check, Copy } from 'lucide-react'
import { useCopy } from '../../hooks/useCopy'

interface Props { value: string; label: string }

export function CopyButton({ value, label }: Props) {
  const { copied, copy } = useCopy(value)
  return (
    <button type="button" onClick={copy} aria-label={`Скопировать: ${label}`} title="Скопировать"
      className="inline-flex h-7 shrink-0 items-center gap-1 rounded px-1.5 text-sm text-muted hover:bg-brand-soft hover:text-brand">
      {copied ? <Check size={15} className="text-ok" aria-hidden /> : <Copy size={15} aria-hidden />}
      <span role="status" className={copied ? 'text-ok' : 'sr-only'}>{copied ? 'Скопировано' : ''}</span>
    </button>
  )
}
