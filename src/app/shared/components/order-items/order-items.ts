import { Component, Input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { IOrderItem } from '../../../core/model/order.model';
import { imageUrl } from '../../../core/utils/image-url';

@Component({
  imports: [DecimalPipe],
  selector: 'app-order-items',
  templateUrl: './order-items.html',
})
export class OrderItems {
  @Input({ required: true }) items!: IOrderItem[];

  // productId is only an id string when the api did not populate the product
  name(item: IOrderItem): string {
    return typeof item.productId === 'string' ? 'Product' : item.productId.name;
  }

  image(item: IOrderItem): string {
    return typeof item.productId === 'string' ? '' : imageUrl(item.productId.image);
  }
}
