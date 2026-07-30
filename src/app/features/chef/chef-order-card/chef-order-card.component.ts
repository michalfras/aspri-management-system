import { NgClass } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { OrderService } from '@core/shared-services/order.service';
import { OrderData } from '@models/order-model';
import { OrderListComponent } from '@shared/admin-UI/order-list/order-list.component';

@Component({
  selector: 'app-chef-order-card',
  imports: [NgClass, OrderListComponent],
  templateUrl: './chef-order-card.component.html',
  styleUrl: './chef-order-card.component.css',
})
export class ChefOrderCardComponent {
  orderService = inject(OrderService);

  @Input() order!: OrderData;

  chefReadyStatus() {
    this.orderService.markOrderReady(this.order.id, 'chef').subscribe({
      next: () => {
        this.orderService.loadAllProducts();
      },
      error: (err) => {
        console.error('markOrderReady chef error', err);
      },
    });
  }
}
