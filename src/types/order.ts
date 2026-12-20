/** Этапы обработки заявки (индекс в массиве PROCESSING_STEPS). */
export type StepIndex = 0 | 1 | 2 | 3 | 4
/** Статус оплаты — независим от этапа обработки. */
export type PaymentStatus = 'none' | 'estimate' | 'awaiting' | 'paid'
export type ItemStatus = 'matched' | 'pending'
export type TotalMode = 'unknown' | 'estimate' | 'offer' | 'invoice' | 'paid'
export type InvoiceMode = 'none' | 'estimate' | 'ready'
export type PositionFilter = 'all' | 'matched' | 'pending'

export interface Payer {
  name: string
  inn: string
  kpp: string
  address: string
  email: string
  isFictional: boolean
  note: string
}

export interface InvoiceMeta {
  number: string
  filename: string
  url: string
  isTraining: boolean
  note: string
}

export interface OrderItem {
  id: number
  clientName: string
  supplierName: string | null
  supplierSku: string | null
  quantity: number
  unit: string
  unitPriceKopecks: number | null
  lineTotalKopecks: number | null
  shippingEta: string | null
  status: ItemStatus
}

export interface Order {
  number: string
  paymentStatus: string
  processedCount: number
  totalCount: number
  currency: string
  totalKopecks: number
  payer: Payer
  invoice: InvoiceMeta
  items: OrderItem[]
  processingNote: string
}

/** Тексты для непосчитанной позиции в конкретном состоянии. */
export interface PendingCopy {
  badge: string
  price: string
  eta: string
  hint: string
}

/** Декларативное описание одного демо-состояния: JSX не содержит условий и текстов. */
export interface StateConfig {
  id: 1 | 2 | 3 | 4 | 5
  tabLabel: string
  step: StepIndex
  payment: PaymentStatus
  paymentText: string
  /** Показывать ли цены подобранных позиций (на шаге 1 подбор ещё не начат). */
  showPriced: boolean
  total: TotalMode
  totalTitle: string
  totalNote: string
  showWhy: boolean
  headline: string
  body: string
  next: string
  actionRequired: boolean
  actionText: string
  invoice: { mode: InvoiceMode; title: string; hint: string }
  pending: PendingCopy
}
