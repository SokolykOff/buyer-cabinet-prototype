const nf = new Intl.NumberFormat('ru-RU', { minimumFractionDigits: 0, maximumFractionDigits: 2 })

/** Копейки → «131 786 ₽» (неразрывные пробелы; копейки показываются, только если они есть). */
export const formatRub = (kopecks: number): string => `${nf.format(kopecks / 100)}\u00A0₽`
