// Проверка учебных данных: qty × цена = сумма строки; сумма 9 позиций = 131 786 ₽
import { readFileSync } from 'node:fs'
const o = JSON.parse(readFileSync(new URL('../src/data/order.json', import.meta.url), 'utf8'))
let sum = 0, ok = true
for (const i of o.items) {
  if (i.status !== 'matched') continue
  if (i.quantity * i.unitPriceKopecks !== i.lineTotalKopecks) { ok = false; console.error('Строка', i.id, 'не сходится') }
  sum += i.lineTotalKopecks
}
const matched = o.items.filter(i => i.status === 'matched').length
console.log(`Позиций: ${o.items.length}, подобрано: ${matched}, сумма: ${sum / 100} ₽`)
if (!ok || sum !== o.totalKopecks || sum !== 13178600 || matched !== o.processedCount) { console.error('ОШИБКА'); process.exit(1) }
console.log('OK: сумма 131 786 ₽ сходится')
