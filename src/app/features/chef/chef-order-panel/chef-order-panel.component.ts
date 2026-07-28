import { Component, inject } from '@angular/core';
import { OrderData } from '@models/order-model';
import { ChefOrderCardComponent } from '../chef-order-card/chef-order-card.component';
import { Subscription } from 'rxjs';
import { OrderService } from '@core/shared-services/order.service';

@Component({
  selector: 'app-chef-order-panel',
  imports: [ChefOrderCardComponent],
  templateUrl: './chef-order-panel.component.html',
  styleUrl: './chef-order-panel.component.css',
})
export class ChefOrderPanelComponent {
  orderService = inject(OrderService);

  allOrders!: OrderData[];
  filteredOrders?: OrderData[];
  preparingOrdersCount = '0';
  filter: 'all' | 'preparing' = 'all';
  sub!: Subscription;

  ngOnInit() {
    this.init();
  }
  init() {
    this.sub = this.orderService.allOrders$.subscribe((orders) => {
      this.allOrders = orders;
      this.filterOrders();
      this.countPreparingOrders();
    });
  }
  filterOrders() {
    this.filteredOrders = this.allOrders.filter((order) => {
      const statusPreparing = order.status === 'preparing' && !order.chefReady;
      const statusNew = order.status === 'new';
      const kitchenProduct = order.items.some((item) => {
        return item.product.category === 'food';
      });
      if (this.filter === 'preparing') {
        return kitchenProduct && statusPreparing;
      }
      return kitchenProduct && !statusNew;
    });
  }

  countPreparingOrders() {
    const preparingOrders = this.filteredOrders?.filter((order) => {
      return order.status === 'preparing' && !order.chefReady;
    });
    if (!preparingOrders) {
      this.preparingOrdersCount = '0';
      return;
    }
    this.preparingOrdersCount =
      preparingOrders.length < 100 ? `${preparingOrders.length}` : '99+';
  }

  toggleFilter() {
    this.filter === 'all' ? (this.filter = 'preparing') : (this.filter = 'all');
    this.filterOrders();
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }
}
