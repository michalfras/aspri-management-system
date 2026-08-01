import { Component, inject, Input, ViewChild } from '@angular/core';
import { UiService } from '../../../core/shared-services/ui.service';
import { AuthService } from '../../../core/admin-services/auth.service';
import { AsyncPipe } from '@angular/common';
import { LoginPanelComponent } from '../login-panel/login-panel.component';
import { AccountMenuComponent } from '../account-menu/account-menu.component';

@Component({
  selector: 'app-staff-menu',
  imports: [AsyncPipe, LoginPanelComponent, AccountMenuComponent],
  templateUrl: './staff-menu.component.html',
  styleUrl: './staff-menu.component.css',
})
export class StaffMenuComponent {
  uiService = inject(UiService);
  authService = inject(AuthService);

  @Input() isHome!: boolean;
  @ViewChild(LoginPanelComponent) loginPanel!: LoginPanelComponent;
  user$ = this.authService.user$;

  toggleMenu() {
    this.uiService.isAccountMenuOpen.set(!this.uiService.isAccountMenuOpen());
    if (this.uiService.isAccountMenuOpen()) {
      window.scrollBy(0, -1);
      document.body.classList.add('no-scroll');
    }
    if (!this.uiService.isAccountMenuOpen()) {
      document.body.classList.remove('no-scroll');
      this.loginPanel?.resetControls();
    }
  }
  showRoleName(role: 'waiter' | 'chef' | 'admin') {
    if (role === 'waiter') {
      return 'kelner';
    }
    if (role === 'chef') {
      return 'kucharz';
    }
    return 'admin';
  }
}
