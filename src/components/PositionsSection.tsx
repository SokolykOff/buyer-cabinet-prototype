import { Search, SearchX } from 'lucide-react'
import type { OrderItem, PositionFilter, StateConfig } from '../types/order'
import { countPriced, filterItems, isPriced } from '../utils/positions'
import { PositionMobileCard } from './PositionMobileCard'
import { PositionTableRow } from './PositionTableRow'
import { Card } from './ui/Card'

interface Props {
  items: OrderItem[]
  cfg: StateConfig
  filter: PositionFilter
  query: string
  onFilter: (f: PositionFilter) => void
  onQuery: (q: string) => void
}

export function PositionsSection({ items, cfg, filter, query, onFilter, onQuery }: Props) {
  const shown = filterItems(items, cfg, filter, query)
  const priced = countPriced(items, cfg)
  const tabs: [PositionFilter, string, number][] = [['all', 'Все', items.length], ['matched', 'Подобраны', priced], ['pending', 'В подборе', items.length - priced]]
  const reset = () => { onFilter('all'); onQuery('') }
  return (
    <Card id="positions" labelledBy="positions-title" className="scroll-mt-4">
      <div className="flex flex-col gap-3 border-b border-line p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
        <h2 id="positions-title" className="text-lg font-semibold">Позиции заявки <span className="font-normal tabular-nums text-muted">({items.length})</span></h2>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div role="group" aria-label="Фильтр позиций" className="flex rounded-md border border-line p-0.5 text-sm">
            {tabs.map(([key, label, n]) => (
              <button key={key} type="button" onClick={() => onFilter(key)} aria-pressed={filter === key}
                className={`flex-1 whitespace-nowrap rounded px-3 py-1.5 ${filter === key ? 'bg-brand text-white' : 'text-muted hover:bg-brand-soft'}`}>{label} <span className="tabular-nums">{n}</span></button>
            ))}
          </div>
          <label className="relative block">
            <span className="sr-only">Поиск по позициям</span>
            <Search size={16} aria-hidden className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted" />
            <input type="search" value={query} onChange={e => onQuery(e.target.value)} placeholder="Название или артикул"
              className="w-full rounded-md border border-line py-1.5 pl-8 pr-3 text-[15px] sm:w-64" />
          </label>
        </div>
      </div>

      {shown.length === 0 ? (
        <div className="flex flex-col items-center gap-2 p-10 text-center">
          <SearchX aria-hidden className="text-muted" />
          <p className="font-medium">Ничего не найдено</p>
          <p className="text-sm text-muted">Попробуйте изменить запрос или выбрать другой фильтр.</p>
          <button type="button" onClick={reset} className="mt-1 rounded-md border border-line px-3 py-1.5 text-sm font-medium hover:bg-brand-soft">Сбросить поиск и фильтр</button>
        </div>
      ) : (
        <>
          <table className="hidden w-full md:table">
            <thead className="border-b border-line text-left text-sm text-muted">
              <tr>
                <th scope="col" className="w-12 py-2 pl-6 font-normal">№</th>
                <th scope="col" className="py-2 font-normal">Позиция</th>
                <th scope="col" className="py-2 text-right font-normal">Кол-во</th>
                <th scope="col" className="py-2 pl-3 text-right font-normal">Цена</th>
                <th scope="col" className="py-2 pl-3 text-right font-normal">Сумма</th>
                <th scope="col" className="w-44 py-2 pl-6 pr-6 font-normal">Срок отгрузки</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {shown.map(it => <PositionTableRow key={it.id} item={it} priced={isPriced(it, cfg)} pending={cfg.pending} />)}
            </tbody>
          </table>
          <ul className="divide-y divide-line md:hidden">
            {shown.map(it => <PositionMobileCard key={it.id} item={it} priced={isPriced(it, cfg)} pending={cfg.pending} />)}
          </ul>
        </>
      )}
    </Card>
  )
}
