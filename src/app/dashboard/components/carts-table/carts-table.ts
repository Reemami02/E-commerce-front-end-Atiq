import { Component, Input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { ICart } from '../../../core/model/cart.model';
import { shortId } from '../../../core/utils/format';

@Component({
  imports: [DecimalPipe],
  selector: 'app-carts-table',
  templateUrl: './carts-table.html',
})
export class CartsTable {
  @Input({ required: true }) carts!: ICart[];
  protected shortId = shortId;

  availableCount(cart: ICart): number {
    return cart.items.filter((i) => i.isAvailable !== false).length;
  }
}
