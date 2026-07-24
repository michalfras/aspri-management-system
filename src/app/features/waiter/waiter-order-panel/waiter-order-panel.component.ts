import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { OrderService } from '@core/shared-services/order.service';
import { ORDER_STATUSES, OrderData, OrderStatus } from '@models/order-model';
import { WaiterOrderCardComponent } from '../waiter-order-card/waiter-order-card.component';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-waiter-order-panel',
  imports: [
    MatFormFieldModule,
    MatSelectModule,
    ReactiveFormsModule,
    WaiterOrderCardComponent,
  ],
  templateUrl: './waiter-order-panel.component.html',
  styleUrl: './waiter-order-panel.component.css',
})
export class WaiterOrderPanelComponent {
  orderService = inject(OrderService);

  statusFilters = [
    { value: 'all', label: 'Wszystkie', className: 'all' },
    ...ORDER_STATUSES,
  ] as const;

  allOrders!: OrderData[];
  filteredOrders?: OrderData[];
  sub!: Subscription;
  selectedFilter: OrderStatus | 'all' = 'all';

  ngOnInit() {
    this.init();
  }
  init() {
    this.sub = this.orderService.allOrders$.subscribe((orders) => {
      this.allOrders = orders;
      this.setFilter(this.selectedFilter);
    });
  }
  setFilter(filter: OrderStatus | 'all') {
    this.selectedFilter = filter;
    if (filter === 'all') {
      this.filteredOrders = this.allOrders;
      return;
    }
    this.filteredOrders = this.allOrders.filter((order) => {
      return order.status === filter;
    });
  }
  getOrdersCount(selectedFilter: OrderStatus | 'all') {
    if (selectedFilter === 'all') {
      return this.allOrders.length;
    }
    return this.allOrders.filter((order) => {
      return order.status === selectedFilter;
    }).length;
  }
  ngOnDestroy() {
    this.sub.unsubscribe();
  }
}
