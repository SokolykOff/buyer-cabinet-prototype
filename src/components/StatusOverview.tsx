import { PAYMENT_LABELS, PAYMENT_ORDER } from '../data/states'
import type { StateConfig } from '../types/order'
import { ProcessStepper } from './ProcessStepper'
import { Card } from './ui/Card'

export function StatusOverview({ cfg }: { cfg: StateConfig }) {
  const payIdx = PAYMENT_ORDER.indexOf(cfg.payment)
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
      <Card className="p-5 sm:p-6" labelledBy="processing-title">
        <h2 id="processing-title" className="mb-4 text-lg font-semibold">Обработка заявки</h2>
        <ProcessStepper current={cfg.step} />
        <div className="mt-6 grid gap-3 border-t border-line pt-5 md:grid-cols-2" aria-live="polite">
          <div>
            <h3 className="font-semibold">{cfg.headline}</h3>
            <p className="mt-1 text-[15px] leading-relaxed text-muted">{cfg.body}</p>
            <p className="mt-2 text-sm"><span className="font-medium">Что дальше: </span><span className="text-muted">{cfg.next}</span></p>
          </div>
          <div className={`rounded-md p-3.5 ${cfg.actionRequired ? 'bg-wait-soft' : 'bg-brand-soft'}`}>
            <p className={`font-semibold ${cfg.actionRequired ? 'text-wait' : 'text-brand'}`}>{cfg.actionRequired ? 'Нужно ваше действие' : 'Действий не требуется'}</p>
            <p className="mt-1 text-[15px] leading-relaxed">{cfg.actionText}</p>
          </div>
        </div>
      </Card>
      <Card className="p-5 sm:p-6" labelledBy="payment-title">
        <h2 id="payment-title" className="text-lg font-semibold">Оплата</h2>
        <p className="text-sm text-muted">Отдельно от обработки заявки</p>
        <ul className="mt-3 space-y-1.5">
          {PAYMENT_ORDER.map((p, i) => (
            <li key={p} aria-current={p === cfg.payment ? 'true' : undefined} className={`flex items-center gap-2 text-[15px] ${p === cfg.payment ? 'font-semibold' : 'text-muted'}`}>
              <span aria-hidden className={`size-2.5 shrink-0 rounded-full ${p === cfg.payment ? 'bg-brand ring-4 ring-brand-soft' : i < payIdx ? 'bg-brand/40' : 'bg-line'}`} />
              {PAYMENT_LABELS[p]}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">{cfg.paymentText}</p>
      </Card>
    </div>
  )
}
