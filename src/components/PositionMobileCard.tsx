import type { OrderItem, PendingCopy } from '../types/order'
import { formatRub } from '../utils/format'
import { PositionNames } from './PositionNames'

interface Props { item: OrderItem; priced: boolean; pending: PendingCopy }

export function PositionMobileCard({ item, priced, pending }: Props) {
  return (
    <li className="space-y-3 p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm tabular-nums text-muted">Позиция {item.id}</span>
        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${priced ? 'bg-ok-soft text-ok' : 'bg-wait-soft text-wait'}`}>{priced ? 'Подобрано' : pending.badge}</span>
      </div>
      <PositionNames item={item} priced={priced} pending={pending} />
      <dl className="grid grid-cols-2 gap-3 rounded-md bg-slate-50 p-3 text-[15px]">
        <div><dt className="text-xs text-muted">Количество</dt><dd className="tabular-nums">{item.quantity} {item.unit}</dd></div>
        <div><dt className="text-xs text-muted">Цена за ед.</dt><dd className="tabular-nums">{priced ? formatRub(item.unitPriceKopecks!) : pending.price}</dd></div>
        <div className="col-span-2"><dt className="text-xs text-muted">Срок отгрузки</dt><dd>{priced ? item.shippingEta : pending.eta}</dd></div>
        <div className="col-span-2 border-t border-line pt-2"><dt className="text-xs text-muted">Сумма по позиции</dt>
          <dd className={`text-lg tabular-nums ${priced ? 'font-semibold' : 'text-wait'}`}>{priced ? formatRub(item.lineTotalKopecks!) : pending.price}</dd></div>
      </dl>
    </li>
  )
}
