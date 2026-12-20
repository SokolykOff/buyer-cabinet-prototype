import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import type { Payer } from '../types/order'
import { Card } from './ui/Card'
import { CopyButton } from './ui/CopyButton'

export function RequisitesCard({ payer }: { payer: Payer }) {
  const [open, setOpen] = useState(false)
  const extra: [string, string][] = [['Адрес', payer.address]]
  return (
    <Card className="p-5" labelledBy="payer-title">
      <p id="payer-title" className="text-sm text-muted">Покупатель и плательщик</p>
      <p className="font-semibold">{payer.name}</p>
      <dl className="mt-2 space-y-0.5 text-[15px]">
        {([['ИНН', payer.inn], ['КПП', payer.kpp], ['Эл. почта', payer.email]] as const).map(([k, v]) => (
          <div key={k} className="flex items-center gap-1">
            <dt className="w-20 shrink-0 text-muted">{k}</dt><dd className="min-w-0 break-words tabular-nums">{v}</dd><CopyButton value={v} label={k} />
          </div>
        ))}
      </dl>
      <button type="button" onClick={() => setOpen(o => !o)} aria-expanded={open} aria-controls="payer-details"
        className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-brand">
        {open ? 'Скрыть реквизиты' : 'Все реквизиты'}<ChevronDown size={16} aria-hidden className={open ? 'rotate-180' : ''} />
      </button>
      <div id="payer-details" hidden={!open}>
        <dl className="mt-3 space-y-2 border-t border-line pt-3 text-[15px]">
          {extra.map(([k, v]) => (
            <div key={k} className="flex items-start justify-between gap-2">
              <div className="min-w-0"><dt className="text-sm text-muted">{k}</dt><dd className="break-words tabular-nums">{v}</dd></div>
              <CopyButton value={v} label={k} />
            </div>
          ))}
        </dl>
        {payer.isFictional && <p className="mt-3 rounded bg-wait-soft px-2.5 py-2 text-sm text-wait">{payer.note}</p>}
      </div>
    </Card>
  )
}
