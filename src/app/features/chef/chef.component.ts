import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { OrderService } from '@core/shared-services/order.service';
import { ThemeService } from '@core/shared-services/theme.service';
import { AdminNavbarComponent } from '@shared/admin-UI/admin-navbar/admin-navbar.component';

@Component({
  selector: 'app-chef',
  imports: [RouterOutlet, AdminNavbarComponent],
  templateUrl: './chef.component.html',
  styleUrl: './chef.component.css',
})
export class ChefComponent {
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
