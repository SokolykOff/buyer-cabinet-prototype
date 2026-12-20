import { PAYMENT_LABELS } from '../../data/states'
import type { PaymentStatus } from '../../types/order'

const TONE: Record<PaymentStatus, string> = {
  none: 'bg-slate-100 text-slate-700', estimate: 'bg-brand-soft text-brand', awaiting: 'bg-wait-soft text-wait', paid: 'bg-ok-soft text-ok',
}

export function PaymentBadge({ status }: { status: PaymentStatus }) {
  return <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-sm font-medium ${TONE[status]}`}>{PAYMENT_LABELS[status]}</span>
}
