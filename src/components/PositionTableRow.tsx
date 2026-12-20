import type { OrderItem, PendingCopy } from '../types/order'
import { formatRub } from '../utils/format'
import { PositionNames } from './PositionNames'

interface Props { item: OrderItem; priced: boolean; pending: PendingCopy }

export function PositionTableRow({ item, priced, pending }: Props) {
  return (
    <tr className="align-top">
      <td className="py-4 pl-6 tabular-nums text-muted">{item.id}</td>
      <td className="py-4 pr-4"><PositionNames item={item} priced={priced} pending={pending} /></td>
      <td className="whitespace-nowrap py-4 text-right tabular-nums">{item.quantity} {item.unit}</td>
      <td className="whitespace-nowrap py-4 pl-3 text-right tabular-nums">{priced ? formatRub(item.unitPriceKopecks!) : <span className="text-muted">{pending.price}</span>}</td>
      <td className="whitespace-nowrap py-4 pl-3 text-right tabular-nums">{priced ? <span className="font-semibold">{formatRub(item.lineTotalKopecks!)}</span> : <span className="text-wait">{pending.price}</span>}</td>
      <td className="py-4 pl-6 pr-6 text-[15px]">{priced ? item.shippingEta : <span className="text-muted">{pending.eta}</span>}</td>
    </tr>
  )
}
