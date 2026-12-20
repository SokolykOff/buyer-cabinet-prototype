import { useState } from 'react'
import { DemoStateBar } from './components/DemoStateBar'
import { InvoiceSummary } from './components/InvoiceSummary'
import { OrderHeader } from './components/OrderHeader'
import { PositionsSection } from './components/PositionsSection'
import { RequisitesCard } from './components/RequisitesCard'
import { StatusOverview } from './components/StatusOverview'
import { order } from './data/order'
import { useDemoState } from './hooks/useDemoState'
import type { PositionFilter } from './types/order'
import { countPriced, sumPriced } from './utils/positions'

export default function App() {
  const [cfg, selectState] = useDemoState()
  const [filter, setFilter] = useState<PositionFilter>('all')
  const [query, setQuery] = useState('')
  const pricedCount = countPriced(order.items, cfg)
  const sumKopecks = sumPriced(order.items, cfg)

  return (
    <div className="min-h-screen">
      <DemoStateBar activeId={cfg.id} onSelect={selectState} />
      <main className="mx-auto max-w-6xl space-y-4 px-4 py-5 sm:px-6 sm:py-8">
        <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
          <OrderHeader order={order} cfg={cfg} pricedCount={pricedCount} sumKopecks={sumKopecks} />
          <RequisitesCard payer={order.payer} />
        </div>
        <StatusOverview cfg={cfg} />
        <PositionsSection items={order.items} cfg={cfg} filter={filter} query={query} onFilter={setFilter} onQuery={setQuery} />
        <InvoiceSummary order={order} cfg={cfg} pricedCount={pricedCount} sumKopecks={sumKopecks} />
        <p className="pb-4 text-center text-sm text-muted">Учебный прототип. Все реквизиты и документы вымышлены, счёт не предназначен для оплаты.</p>
      </main>
    </div>
  )
}
