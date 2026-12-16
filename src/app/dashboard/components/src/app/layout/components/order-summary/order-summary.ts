import { Component, Input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { ICart, ICartItem } from '../../../core/model/cart.model';

@Component({
  imports: [DecimalPipe],
  selector: 'app-order-summary',
  templateUrl: './order-summary.html',
})
export class OrderSummary {
  @Input({ required: true }) cart!: ICart;

  name(item: ICartItem): string {
    return typeof item.productId === 'string' ? 'Product' : item.productId.name;
  }
}
