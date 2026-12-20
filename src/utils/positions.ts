import type { OrderItem, PositionFilter, StateConfig } from '../types/order'

/** Позиция считается оценённой, если она подобрана и в этом состоянии цены уже показываются. */
export const isPriced = (item: OrderItem, cfg: StateConfig): boolean => cfg.showPriced && item.status === 'matched'

export const sumPriced = (items: OrderItem[], cfg: StateConfig): number =>
  items.reduce((acc, it) => (isPriced(it, cfg) ? acc + (it.lineTotalKopecks ?? 0) : acc), 0)

export const countPriced = (items: OrderItem[], cfg: StateConfig): number => items.filter(it => isPriced(it, cfg)).length

export function filterItems(items: OrderItem[], cfg: StateConfig, filter: PositionFilter, query: string): OrderItem[] {
  const q = query.trim().toLowerCase()
  return items.filter(it => {
    const priced = isPriced(it, cfg)
    if (filter === 'matched' && !priced) return false
    if (filter === 'pending' && priced) return false
    if (!q) return true
    return [it.clientName, it.supplierName, it.supplierSku].some(s => s?.toLowerCase().includes(q))
  })
}
