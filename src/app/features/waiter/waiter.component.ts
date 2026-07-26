import { Component, inject } from '@angular/core';
import { AdminNavbarComponent } from '@shared/admin-UI/admin-navbar/admin-navbar.component';
import { RouterOutlet } from '@angular/router';
import { ThemeService } from '@core/shared-services/theme.service';
import { OrderService } from '@core/shared-services/order.service';

@Component({
  selector: 'app-waiter',
  imports: [AdminNavbarComponent, RouterOutlet],
  templateUrl: './waiter.component.html',
  styleUrl: './waiter.component.css',
})
export class WaiterComponent {
  themeService = inject(ThemeService);
  orderService = inject(OrderService);

  ngOnInit() {
    this.themeService.forceLightTheme();
    this.orderService.startPollingOrdersForStaff();
  }

  ngOnDestroy() {
    this.themeService.loadTheme();
    this.orderService.stopPollingOrdersForStaff();
  }
}
