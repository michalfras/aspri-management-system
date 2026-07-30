import { Component, inject } from '@angular/core';
import { AuthService } from '@core/admin-services/auth.service';
import { AccessService } from '@core/guest-services/access.service';
import { CartService } from '@core/guest-services/cart.service';
import { LanguageService } from '@core/shared-services/language.service';
import { OrderService } from '@core/shared-services/order.service';
import { UiService } from '@core/shared-services/ui.service';
import { NewOrderData } from '@models/order-model';
import { TranslateModule } from '@ngx-translate/core';
import {
  FormControl,
  ReactiveFormsModule,
  Validators,
  ɵInternalFormsSharedModule,
} from '@angular/forms';
import { AlertService } from '@core/guest-services/alert.service';

@Component({
  selector: 'app-confirm-order-popup',
  imports: [TranslateModule, ɵInternalFormsSharedModule, ReactiveFormsModule],
  templateUrl: './confirm-order-popup.component.html',
  styleUrl: './confirm-order-popup.component.css',
})
export class ConfirmOrderPopupComponent {
  cartService = inject(CartService);
  accessService = inject(AccessService);
  authService = inject(AuthService);
  UiService = inject(UiService);
  orderService = inject(OrderService);
  alertService = inject(AlertService);
  readonly languageService = inject(LanguageService);

  isConfirmed = false;

  note = new FormControl<string>('', {
    validators: [Validators.maxLength(300)],
    nonNullable: true,
  });

  placeOrder() {
    const createdAt = new Date().toISOString();
    const staffUser = this.authService.currentUser;
    const isOwnerToken = localStorage.getItem('accessType') === 'owner';

    const order: NewOrderData = {
      status: 'new',
      waiterReady: !this.isOrderForRole('waiter'),
      chefReady: !this.isOrderForRole('chef'),
      items: this.cartService.cartItems(),
      tableNumber: staffUser ? 0 : this.accessService.table,
      note: staffUser || isOwnerToken ? '' : this.note.value,
      waiterNote: staffUser || isOwnerToken ? this.note.value : '',
      createdBy: staffUser ? 'waiter' : 'guest',
      history: [{ status: 'new', changedAt: createdAt }],
      createdAt,
    };
    this.orderService.placeOrder(order).subscribe(() => {
      this.isConfirmed = true;
      this.UiService.closeCartModal();
      this.cartService.removeAllFromCart(false);
    });
  }

  isOrderForRole(role: 'waiter' | 'chef') {
    return this.cartService.cartItems().some((item) => {
      const isForKitchen = item.product.category === 'food';
      const isForBar =
        item.product.category === 'drink' ||
        item.product.category === 'alcohol';
      return role === 'chef' ? isForKitchen : isForBar;
    });
  }

  closePopup() {
    this.UiService.closeConfirmPlaceOrderPopup();
    this.isConfirmed = false;
    this.note.reset();
  }
}
