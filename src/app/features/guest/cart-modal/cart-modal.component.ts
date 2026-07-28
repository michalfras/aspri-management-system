import { Component, inject } from '@angular/core';
import { CartService } from '@core/guest-services/cart.service';

import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { QtyPopupComponent } from '@shared/qty-popup/qty-popup.component';
import { CartItem } from '@models/product-model';
import { OrderButtonComponent } from '@shared/UI-elements/order-button/order-button.component';
import { UiService } from '@core/shared-services/ui.service';
import { LanguageService } from '@core/shared-services/language.service';
import { ConfirmOrderPopupComponent } from '@shared/confirm-order-popup/confirm-order-popup.component';

@Component({
  selector: 'app-cart-modal',
  imports: [
    CommonModule,
    OrderButtonComponent,
    TranslateModule,
    QtyPopupComponent,
    ConfirmOrderPopupComponent,
  ],
  templateUrl: './cart-modal.component.html',
  styleUrl: './cart-modal.component.css',
})
export class CartModalComponent {
  cartService = inject(CartService);
  UiService = inject(UiService);
  translateService = inject(LanguageService);

  translateButtonClicked = false;
  placeOrderButtonClicked = false;

  openQtyPopup(item: CartItem) {
    this.UiService.isQtyPopupOpen.set(true);
    this.cartService.selectedCartItemKeys.set({
      productId: item.product.id,
      productChoices:
        item.selectedChoice?.adminLabel?.pl ?? item.selectedChoice?.labelKey,
    });
  }
  showPlTranslation() {
    this.UiService.isPolishTranslationVisible.update((current) => !current);
    this.translateService.isWaiterMode.set(true);
  }
  closeModal() {
    this.UiService.closeCartModal();
    this.translateService.isWaiterMode.set(false);
  }
  onTranslateClick() {
    this.translateButtonClicked = true;
    setTimeout(() => (this.translateButtonClicked = false), 300);
    return;
  }
  onPlaceOrderClick() {
    this.placeOrderButtonClicked = true;
    setTimeout(() => (this.placeOrderButtonClicked = false), 300);
    return;
  }
}
