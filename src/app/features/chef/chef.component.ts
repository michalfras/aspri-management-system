import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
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

  ngOnInit() {
    this.themeService.forceLightTheme();
  }

  ngOnDestroy() {
    this.themeService.loadTheme();
  }
}
