import { Component, inject } from '@angular/core';
import { AdminNavbarComponent } from '@shared/admin-UI/admin-navbar/admin-navbar.component';
import { RouterOutlet } from '@angular/router';
import { ThemeService } from '@core/shared-services/theme.service';

@Component({
  selector: 'app-waiter',
  imports: [AdminNavbarComponent, RouterOutlet],
  templateUrl: './waiter.component.html',
  styleUrl: './waiter.component.css',
})
export class WaiterComponent {
  themeService = inject(ThemeService);

  ngOnInit() {
    this.themeService.forceLightTheme();
  }

  ngOnDestroy() {
    this.themeService.loadTheme();
  }
}
