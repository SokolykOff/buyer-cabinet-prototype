import { ArrowRight, Clock } from 'lucide-react'
import type { OrderItem, PendingCopy } from '../types/order'

interface Props { item: OrderItem; priced: boolean; pending: PendingCopy }

/** Связка «Запрошено вами → Предложено поставщиком». Названия переносятся целиком. */
export function PositionNames({ item, priced, pending }: Props) {
  return (
    <div className="min-w-0">
      <p className="text-xs text-muted">Запрошено вами</p>
      <p className="break-words text-[15px] leading-snug">{item.clientName}</p>
      <div className="mt-2 flex gap-2 border-l-2 border-brand/30 pl-3">
        <ArrowRight size={16} aria-hidden className="mt-0.5 shrink-0 text-brand" />
        <div className="min-w-0">
          <p className="text-xs text-muted">Предложено поставщиком</p>
          {priced && item.supplierName ? (
            <>
              <p className="break-words text-[15px] font-medium leading-snug">{item.supplierName}</p>
              <p className="text-xs tabular-nums text-muted">Артикул {item.supplierSku}</p>
            </>
          ) : (
            <p className="flex items-start gap-1.5 text-[15px] leading-snug text-wait"><Clock size={15} aria-hidden className="mt-0.5 shrink-0" />{pending.hint}</p>
          )}
        </div>
      </div>
    </div>
  )
}
