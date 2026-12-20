import { Download, ExternalLink, FileText, Info } from 'lucide-react'
import type { Order, StateConfig } from '../types/order'
import { formatRub } from '../utils/format'
import { invoiceUrl } from '../utils/invoice'
import { Card } from './ui/Card'

interface Props { order: Order; cfg: StateConfig; pricedCount: number; sumKopecks: number }

const WHY = [
  'Позиция 10 пока без цены: после подбора её стоимость нужно будет добавить.',
  'Цены и наличие у поставщиков могут обновиться до выставления счёта.',
  'Окончательная сумма — та, что указана в счёте.',
]

export function InvoiceSummary({ order, cfg, pricedCount, sumKopecks }: Props) {
  const { invoice } = order
  const url = invoiceUrl(invoice.filename)
  const percent = (pricedCount / order.totalCount) * 100
  const title = cfg.invoice.mode === 'ready' ? `${cfg.invoice.title} ${invoice.number}` : cfg.invoice.title
  return (
    <Card className="grid gap-6 p-5 sm:p-6 lg:grid-cols-2" labelledBy="total-title">
      <div>
        <h2 id="total-title" className="text-lg font-semibold">Итог</h2>
        <p className="mt-2 text-sm text-muted">{cfg.totalTitle}</p>
        <p className="text-4xl font-semibold tracking-tight tabular-nums">{cfg.total === 'unknown' ? 'Уточняется' : formatRub(sumKopecks)}</p>
        <div className="mt-3">
          <div className="flex justify-between text-sm"><span className="text-muted">Подобрано позиций</span><span className="font-medium tabular-nums">{pricedCount} из {order.totalCount}</span></div>
          <div role="progressbar" aria-label="Подобрано позиций" aria-valuemin={0} aria-valuemax={order.totalCount} aria-valuenow={pricedCount} className="mt-1 h-2 rounded-full bg-line">
            <div className="h-full rounded-full bg-brand" style={{ width: `${percent}%` }} />
          </div>
        </div>
        <p className="mt-3 text-sm text-muted">{cfg.totalNote}</p>
        {cfg.showWhy && (
          <div className="mt-3 rounded-md bg-wait-soft p-3.5 text-[15px]">
            <h3 className="flex items-center gap-2 font-semibold text-wait"><Info size={16} aria-hidden />Почему итог может измениться</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5">{WHY.map(w => <li key={w}>{w}</li>)}</ul>
          </div>
        )}
      </div>

      <div className="rounded-md border border-line p-4">
        <div className="flex items-start gap-3">
          <FileText aria-hidden className="mt-0.5 shrink-0 text-brand" />
          <div className="min-w-0">
            <h3 className="font-semibold">{title}</h3>
            <p className="text-sm tabular-nums text-muted">{invoice.filename} · PDF</p>
          </div>
        </div>
        {invoice.isTraining && <p className="mt-3 rounded bg-wait-soft px-2.5 py-2 text-sm text-wait">{invoice.note} {cfg.invoice.mode === 'estimate' ? cfg.invoice.hint : ''}</p>}
        {cfg.invoice.mode === 'none' ? (
          <p className="mt-3 text-sm text-muted">{cfg.invoice.hint}</p>
        ) : (
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <a href={url} download={invoice.filename} className="inline-flex items-center justify-center gap-2 rounded-md bg-brand px-4 py-2.5 font-medium text-white hover:bg-brand/90"><Download size={17} aria-hidden />Скачать PDF</a>
            <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-md border border-line px-4 py-2.5 font-medium hover:bg-brand-soft"><ExternalLink size={17} aria-hidden />Открыть PDF</a>
          </div>
        )}
      </div>
    </Card>
  )
}
