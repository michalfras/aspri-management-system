import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { OrderService } from '@core/shared-services/order.service';
import { ORDER_STATUSES, OrderData } from '@models/order-model';
import { WaiterOrderCardComponent } from '../waiter-order-card/waiter-order-card.component';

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
  ];

  allOrders?: OrderData[];

  ngOnInit() {
    this.init();
  }
  init() {
    this.orderService.allOrders$.subscribe((orders) => {
      this.allOrders = orders;
    });
  }
}
