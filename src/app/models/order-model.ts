import { CartItem } from './product-model';

export type OrderData = {
  id: number;
  status: OrderStatus;
  waiterReady: boolean;
  chefReady: boolean;
  items: CartItem[];
  tableNumber: number;
  note?: string;
  waiterNote?: string;
  createdBy: 'guest' | 'waiter';
  history: OrderStatusHistory[];
  createdAt: string;
};

export type NewOrderData = Omit<OrderData, 'id'>;

export type OrderStatusHistory = {
  status: OrderStatus;
  changedAt: string;
};

export type OrderStatus = (typeof ORDER_STATUSES)[number]['value'];

export const ORDER_STATUSES = [
  { value: 'new', label: 'Nowe' },
  { value: 'preparing', label: 'W Przygotowaniu' },
  { value: 'ready', label: 'Gotowe' },
  { value: 'completed', label: 'Wydane' },
  { value: 'cancelled', label: 'Anulowane' },
] as const;
