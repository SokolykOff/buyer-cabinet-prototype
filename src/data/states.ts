import type { PaymentStatus, StateConfig } from '../types/order'

export const PROCESSING_STEPS = ['Заявка принята', 'Подбираем позиции', 'Предложение готово', 'Счёт готов к оплате', 'Готовим к отгрузке'] as const

export const PAYMENT_LABELS: Record<PaymentStatus, string> = {
  none: 'Счёт не выставлен',
  estimate: 'Предварительный расчёт',
  awaiting: 'Ожидает оплаты',
  paid: 'Оплачен',
}
export const PAYMENT_ORDER: PaymentStatus[] = ['none', 'estimate', 'awaiting', 'paid']

export const DEFAULT_STATE_ID = 2

const pendingEarly = { badge: 'В подборе', price: 'Уточняется', eta: 'Сообщим после подбора' }
const pendingLate = { ...pendingEarly, hint: 'Предложение по этой позиции пришлём отдельно — в итог она не входит' }

export const STATES: StateConfig[] = [
  {
    id: 1, tabLabel: 'Принята', step: 0, payment: 'none', showPriced: false, total: 'unknown', showWhy: false,
    paymentText: 'Счёт появится после подбора товаров и согласования предложения.',
    totalTitle: 'Итог пока неизвестен', totalNote: 'Стоимость появится после подбора товаров.',
    headline: 'Мы получили вашу заявку', body: 'Менеджер проверяет список и готовится подбирать товары у поставщиков.',
    next: 'Подберём товары и рассчитаем стоимость.',
    actionRequired: false, actionText: 'Ничего делать не нужно. Мы сообщим, когда начнём подбор.',
    invoice: { mode: 'none', title: 'Счёт пока не выставлен', hint: 'Документ появится, когда будут подобраны позиции.' },
    pending: { ...pendingEarly, hint: 'Подбор ещё не начался — предложение появится позже' },
  },
  {
    id: 2, tabLabel: 'Подбор', step: 1, payment: 'estimate', showPriced: true, total: 'estimate', showWhy: true,
    paymentText: 'Есть предварительный расчёт по подобранным позициям. Счёт ещё не выставлен.',
    totalTitle: 'Предварительный итог по подобранным позициям', totalNote: '10-я позиция в итог не входит.',
    headline: 'Подбираем товары у поставщиков', body: 'Для 9 из 10 позиций уже найдены товары и посчитана цена. Одна позиция ещё в подборе.',
    next: 'Закончим подбор и пришлём готовое предложение.',
    actionRequired: false, actionText: 'Заявка в работе у менеджера. Пока можно заранее проверить 9 подобранных позиций ниже.',
    invoice: { mode: 'estimate', title: 'Предварительный расчёт', hint: 'Это предварительный документ, счёт ещё не выставлен.' },
    pending: { ...pendingEarly, hint: 'Подбираем — предложение появится позже' },
  },
  {
    id: 3, tabLabel: 'Предложение', step: 2, payment: 'estimate', showPriced: true, total: 'offer', showWhy: true,
    paymentText: 'Предложение готово, но счёт ещё не выставлен — оплачивать пока ничего не нужно.',
    totalTitle: 'Итог предложения', totalNote: '10-я позиция в итог не входит.',
    headline: 'Предложение готово к проверке', body: 'Подбор завершён. Проверьте, что предложенные товары вам подходят. По 10-й позиции мы вернёмся отдельно.',
    next: 'Выставим счёт на согласованные позиции.',
    actionRequired: true, actionText: 'Проверьте позиции. Если что-то не подходит, сообщите менеджеру до выставления счёта.',
    invoice: { mode: 'estimate', title: 'Предварительный расчёт', hint: 'Это предварительный документ, счёт ещё не выставлен.' },
    pending: pendingLate,
  },
  {
    id: 4, tabLabel: 'Счёт', step: 3, payment: 'awaiting', showPriced: true, total: 'invoice', showWhy: false,
    paymentText: 'Счёт выставлен и ждёт оплаты. Сроки отгрузки отсчитываются после оплаты.',
    totalTitle: 'К оплате по счёту', totalNote: '10-я позиция в счёт не входит.',
    headline: 'Счёт готов — осталось оплатить', body: 'Мы выставили счёт на 9 подобранных позиций. 10-я позиция в него не входит.',
    next: 'Получим оплату и подготовим заказ к отгрузке.',
    actionRequired: true, actionText: 'Скачайте счёт и оплатите его. После оплаты мы начнём готовить заказ к отгрузке.',
    invoice: { mode: 'ready', title: 'Счёт на оплату', hint: '' },
    pending: pendingLate,
  },
  {
    id: 5, tabLabel: 'Отгрузка', step: 4, payment: 'paid', showPriced: true, total: 'paid', showWhy: false,
    paymentText: 'Оплата получена, счёт закрыт.',
    totalTitle: 'Оплачено', totalNote: '10-я позиция в счёт не входила.',
    headline: 'Оплата получена, готовим к отгрузке', body: 'Собираем заказ. Срок отгрузки каждой позиции указан в таблице.',
    next: 'Передадим заказ в доставку.',
    actionRequired: false, actionText: 'Заказ оплачен и собирается. Мы сообщим, когда он будет готов.',
    invoice: { mode: 'ready', title: 'Оплаченный счёт', hint: '' },
    pending: pendingLate,
  },
]
