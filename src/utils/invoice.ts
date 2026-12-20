/** Путь к PDF с учётом base сборки (работает и в корне, и в подпапке). */
export const invoiceUrl = (filename: string): string => `${import.meta.env.BASE_URL}${filename}`
