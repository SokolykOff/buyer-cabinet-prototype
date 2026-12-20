import { Download, ListChecks } from 'lucide-react'
import { PROCESSING_STEPS } from '../data/states'
import type { Order, StateConfig } from '../types/order'
import { formatRub } from '../utils/format'
import { invoiceUrl } from '../utils/invoice'
import { Card } from './ui/Card'
import { CopyButton } from './ui/CopyButton'
import { PaymentBadge } from './ui/PaymentBadge'

interface Props { order: Order; cfg: StateConfig; pricedCount: number; sumKopecks: number }

export function OrderHeader({ order, cfg, pricedCount, sumKopecks }: Props) {
  const canDownload = cfg.invoice.mode !== 'none'
  return (
    <Card className="p-5 sm:p-6" labelledBy="order-title">
      <p className="text-sm text-muted">Заявка покупателя</p>
      <div className="flex items-center gap-1">
        <h1 id="order-title" className="text-3xl font-semibold tracking-tight tabular-nums">№ {order.number}</h1>
        <CopyButton value={order.number} label="номер заявки" />
      </div>
      <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-[repeat(4,auto)] sm:justify-between">
        <div className="col-span-2 sm:col-span-1"><dt className="text-sm text-muted">Обработка</dt><dd className="font-medium">{PROCESSING_STEPS[cfg.step]}</dd></div>
        <div className="col-span-2 sm:col-span-1"><dt className="text-sm text-muted">Оплата</dt><dd className="mt-0.5"><PaymentBadge status={cfg.payment} /></dd></div>
        <div>
          <dt className="text-sm text-muted">Подобрано</dt>
          <dd className="font-medium tabular-nums">{pricedCount} из {order.totalCount}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted">{cfg.total === 'estimate' ? 'Предварительно' : 'Сумма'}</dt>
          <dd className="font-semibold tabular-nums">{cfg.total === 'unknown' ? 'Уточняется' : formatRub(sumKopecks)}</dd>
        </div>
      </dl>
      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        <a href="#positions" className="inline-flex items-center justify-center gap-2 rounded-md border border-line px-4 py-2 text-[15px] font-medium hover:bg-brand-soft"><ListChecks size={17} aria-hidden />К позициям</a>
        {canDownload && (
          <a href={invoiceUrl(order.invoice.filename)} download={order.invoice.filename}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-brand px-4 py-2 text-[15px] font-medium text-white hover:bg-brand/90"><Download size={17} aria-hidden />Скачать PDF</a>
        )}
      </div>
    </Card>
  )
}
