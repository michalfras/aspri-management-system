import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import {
  ORDER_STATUSES,
  OrderData,
  OrderStatus,
  OrderStatusHistory,
} from '@models/order-model';
import { environment } from 'environments/environment';
import { BehaviorSubject, map, Observable, of, switchMap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  http = inject(HttpClient);

  private allOrdersSubject = new BehaviorSubject<OrderData[]>([]);
  allOrders$ = this.allOrdersSubject.asObservable();

  constructor() {
    this.loadAllProducts();
  }

  get allOrders() {
    return this.allOrdersSubject.value;
  }

  loadAllProducts() {
    this.http
      .get<OrderData[]>(`${environment.apiUrl}/orders`)
      .subscribe((orders) => {
        this.allOrdersSubject.next(orders);
      });
  }

  changeOrderStatus(
    order: OrderData,
    newStatus: OrderStatus,
    statusHistory: OrderStatusHistory
  ) {
    return this.http.patch<OrderData>(
      `${environment.apiUrl}/orders/${order.id}`,
      {
        status: newStatus,
        history: [...order.history, statusHistory],
      }
    );
  }
  markOrderReady(id: number, role: 'waiter' | 'chef') {
    return this.http
      .patch<OrderData>(
        `${environment.apiUrl}/orders/${id}`,
        role === 'chef' ? { chefReady: true } : { waiterReady: true }
      )
      .pipe(
        switchMap((order) => {
          if (order.chefReady && order.waiterReady) {
            return this.http.patch<OrderData>(
              `${environment.apiUrl}/orders/${id}`,
              {
                status: 'ready',
              }
            );
          }
          return of(order);
        })
      );
  }
  addWaiterNoteToOrder(order: OrderData, note: string) {
    return this.http.patch<OrderData>(
      `${environment.apiUrl}/orders/${order.id}`,
      {
        waiterNote: note,
      }
    );
  }

  getStatusLabel(orderStatus: OrderStatus) {
    return ORDER_STATUSES.find((status) => {
      return status.value === orderStatus;
    })?.label;
  }
  getOrderTime(createdAt: string) {
    return new Date(createdAt).toLocaleTimeString('pl-Pl', {
      hour: '2-digit',
      minute: '2-digit',
    });
  }
}
