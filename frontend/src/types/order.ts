import type { Address } from "./address"

export interface OrderItem {
  item: number;
  quantity: number
}

export interface CreateOrderRequest extends Address {
  items: OrderItem[];
}
