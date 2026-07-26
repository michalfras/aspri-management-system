import { Component, inject, Input } from '@angular/core';
import { OrderService } from '@core/shared-services/order.service';
import { OrderData } from '@models/order-model';
import { OrderHistoryCardComponent } from './order-history-card/order-history-card.component';

@Component({
  selector: 'app-order-history',
  imports: [OrderHistoryCardComponent],
  templateUrl: './order-history.component.html',
  styleUrl: './order-history.component.css',
})
export class OrderHistoryComponent {
  orderService = inject(OrderService);
  allOrders!: OrderData[];
  filteredOrders?: OrderData[];

  ngOnInit() {
    this.init();
    this.orderService.startPollingOrdersForStaff();
  }
  init() {
    this.orderService.allOrders$.subscribe((orders) => {
      this.allOrders = orders;
      this.filteredOrders = orders.filter((order) => {
        return order.status === 'cancelled' || order.status === 'completed';
      });
    });
  }
  ngOnDestroy() {
    this.orderService.stopPollingOrdersForStaff();
  }
}
