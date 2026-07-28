import { NgClass } from '@angular/common';
import { Component, ElementRef, inject, Input, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { LanguageService } from '@core/shared-services/language.service';
import { OrderService } from '@core/shared-services/order.service';
import { ORDER_STATUSES, OrderData, OrderStatus } from '@models/order-model';
import { ConfirmDialogComponent } from '@shared/admin-UI/confirm-dialog/confirm-dialog.component';
import { OrderListComponent } from '@shared/admin-UI/order-list/order-list.component';
import { filter, Observable, switchMap } from 'rxjs';

@Component({
  selector: 'app-waiter-order-card',
  imports: [OrderListComponent, NgClass],
  templateUrl: './waiter-order-card.component.html',
  styleUrl: './waiter-order-card.component.css',
})
export class WaiterOrderCardComponent {
  orderService = inject(OrderService);
  languageService = inject(LanguageService);
  dialog = inject(MatDialog);

  @Input() order!: OrderData;
  @ViewChild('text')
  text!: ElementRef;
  waiterNote = false;
  isOptionMenuOpen = false;
  isKitchenProduct = true;

  statusFilters = [
    { value: 'all', label: 'Wszystkie', className: 'all' },
    ...ORDER_STATUSES,
  ];

  ngOnInit() {
    const kitchenProducts = this.order.items.some((product) => {
      return product.product.category === 'food';
    });
    if (!kitchenProducts) {
      this.orderService.markOrderReady(this.order.id, 'chef').subscribe(() => {
        this.isKitchenProduct = false;
      });
    }

    const barProducts = this.order.items.some((product) => {
      return (
        product.product.category === 'drink' ||
        product.product.category === 'alcohol'
      );
    });
    if (!barProducts) {
      this.orderService.markOrderReady(this.order.id, 'waiter').subscribe();
    }
  }

  ngOnChanges() {
    this.waiterNote = !!this.order.waiterNote;
  }
  ngAfterViewInit() {
    if (!this.text) return;
    this.onInput(this.text.nativeElement);
  }
  changeStatus(newStatus: OrderStatus) {
    let request$: Observable<OrderData>;

    if (newStatus === 'completed' && !this.order.chefReady) {
      request$ = this.dialog
        .open(ConfirmDialogComponent, {
          width: '300px',
          enterAnimationDuration: '250ms',
          exitAnimationDuration: '150ms',
          data: {
            title: 'Zaznaczyć jako Wydane?',
            message: 'Kuchnia nie potwierdziła gotowości',
            confirmText: 'Tak - zamówienie wydane',
            cancelText: 'Anuluj',
            confirmButtonClass: 'accept',
          },
        })
        .afterClosed()
        .pipe(
          filter(Boolean),
          switchMap(() => {
            return this.orderService.changeOrderStatus(this.order, newStatus, {
              status: newStatus,
              changedAt: new Date().toISOString(),
            });
          })
        );
    } else if (newStatus === 'cancelled') {
      request$ = this.dialog
        .open(ConfirmDialogComponent, {
          width: '300px',
          enterAnimationDuration: '250ms',
          exitAnimationDuration: '150ms',
          data: {
            title: 'Zakończyć?',
            message: 'Zamównie zostanie odrzucone',
            confirmText: 'Tak - zakończ',
            cancelText: 'Anuluj',
            confirmButtonClass: 'danger',
          },
        })
        .afterClosed()
        .pipe(
          filter(Boolean),
          switchMap(() => {
            this.isOptionMenuOpen = false;
            return this.orderService.changeOrderStatus(this.order, newStatus, {
              status: newStatus,
              changedAt: new Date().toISOString(),
            });
          })
        );
    } else {
      request$ = this.orderService.changeOrderStatus(this.order, newStatus, {
        status: newStatus,
        changedAt: new Date().toISOString(),
      });
    }

    request$.subscribe(() => {
      this.orderService.loadAllProducts();
    });
  }

  waiterReadyStatus() {
    this.orderService.markOrderReady(this.order.id, 'waiter').subscribe(() => {
      this.orderService.loadAllProducts();
    });
  }
  toggleWaiterNote() {
    this.waiterNote = !this.waiterNote;
    setTimeout(() => {
      if (this.waiterNote) {
        this.isOptionMenuOpen = false;
        this.text.nativeElement.focus();
        this.orderService.stopPollingOrdersForStaff();
      }
      if (!this.waiterNote) {
        this.isOptionMenuOpen = false;
        this.orderService.addWaiterNoteToOrder(this.order, '').subscribe(() => {
          this.orderService.loadAllProducts();
        });
      }
    }, 0);
  }

  addWaiterNote() {
    this.orderService
      .addWaiterNoteToOrder(this.order, this.text.nativeElement.value)
      .subscribe(() => {
        this.orderService.loadAllProducts();
        this.orderService.startPollingOrdersForStaff();
      });
  }

  onInput(text: HTMLTextAreaElement) {
    text.style.height = 'auto';
    text.style.height = `${text.scrollHeight}px`;
  }
}
