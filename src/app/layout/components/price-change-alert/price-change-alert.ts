import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { ICartItem } from '../../../core/model/cart.model';

export interface IPriceChange {
  name: string;
  oldPrice: number;
  newPrice: number;
}

@Component({
  imports: [DecimalPipe],
  selector: 'app-price-change-alert',
  templateUrl: './price-change-alert.html',
})
export class PriceChangeAlert implements OnChanges {
  @Input({ required: true }) items!: ICartItem[];
  @Input() busy = false;
  @Output() accepted = new EventEmitter<void>();

  changes: IPriceChange[] = [];

  // only available products whose price is different from the one saved in the cart
  ngOnChanges(changes: SimpleChanges): void {
    if (!changes['items']) return;

    const list: IPriceChange[] = [];

    for (const item of this.items) {
      if (item.isAvailable === false || !item.isPriceChanged) continue;
      if (typeof item.productId === 'string') continue;

      list.push({
        name: item.productId.name,
        oldPrice: item.oldPrice ?? 0,
        newPrice: item.currentPrice ?? 0,
      });
    }

    this.changes = list;
  }
}
