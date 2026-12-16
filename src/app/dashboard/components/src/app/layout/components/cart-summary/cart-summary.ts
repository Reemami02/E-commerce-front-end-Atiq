import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ICart } from '../../../core/model/cart.model';

@Component({
  imports: [DecimalPipe, RouterLink],
  selector: 'app-cart-summary',
  templateUrl: './cart-summary.html',
})
export class CartSummary {
  @Input({ required: true }) cart!: ICart;
  @Input() busy = false;
  // a visitor can fill the cart but has to log in to order
  @Input() guest = false;
  @Output() clear = new EventEmitter<void>();

  get hasUnavailable() {

    return this.cart.items.some((i) => i.isAvailable === false);

  }
  // the customer must press "Got it" on the price notice before paying
  get hasPriceChange() {
    return this.cart.items.some((i) => i.isAvailable !== false && i.isPriceChanged);
  }
  get blocked() {
    return this.hasUnavailable || this.hasPriceChange;
  }
}
