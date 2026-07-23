import { Component, inject, Input } from '@angular/core';
import { LanguageService } from '@core/shared-services/language.service';
import { OrderData } from '@models/order-model';
import { CartItem, ProductData } from '@models/product-model';

@Component({
  selector: 'app-order-list',
  imports: [],
  templateUrl: './order-list.component.html',
  styleUrl: './order-list.component.css',
})
export class OrderListComponent {
  languageService = inject(LanguageService);

  @Input() usedBy!: 'waiter' | 'chef';
  @Input() title!: 'Bar' | 'Kuchnia';
  @Input() order!: OrderData;
  selectedProducts!: CartItem[];

  ngOnInit() {
    if (this.title === 'Kuchnia') {
      this.selectedProducts = this.order.items.filter((product) => {
        return product.product.category === 'food';
      });
    }
    if (this.title === 'Bar') {
      this.selectedProducts = this.order.items.filter((product) => {
        return (
          product.product.category === 'drink' ||
          product.product.category === 'alcohol'
        );
      });
    }
  }
}
