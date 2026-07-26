import { NgClass } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { OrderService } from '@core/shared-services/order.service';
import { ORDER_STATUSES, OrderData, OrderStatus } from '@models/order-model';
import { OrderListComponent } from '@shared/admin-UI/order-list/order-list.component';

@Component({
  selector: 'app-order-history-card',
  imports: [OrderListComponent, NgClass],
  templateUrl: './order-history-card.component.html',
  styleUrl: './order-history-card.component.css',
})
export class OrderHistoryCardComponent {
  orderService = inject(OrderService);

  @Input({ required: true }) order!: OrderData;
  ORDER_STATUSES = ORDER_STATUSES;

  isStatusInHistory(status: OrderStatus) {
    return this.order.history.find((order) => {
      return order.status === status;
    });
  }
}
