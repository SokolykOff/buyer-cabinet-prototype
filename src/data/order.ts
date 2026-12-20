import raw from './order.json'
import type { Order } from '../types/order'

/** Учебная заявка из order.json — без изменений. */
export const order = raw as unknown as Order
