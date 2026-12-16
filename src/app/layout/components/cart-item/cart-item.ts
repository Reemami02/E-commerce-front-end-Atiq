import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { ICartItem, ICartProduct } from '../../../core/model/cart.model';
import { imageUrl } from '../../../core/utils/image-url';
import { QuantityControl } from '../../../shared/components/quantity-control/quantity-control';

@Component({
  imports: [DecimalPipe, QuantityControl],
  selector: 'app-cart-item',
  templateUrl: './cart-item.html',
})
export class CartItem {
  @Input({ required: true }) item!: ICartItem;
  @Input() busy = false;

  @Output() increase = new EventEmitter<string>();
  @Output() decrease = new EventEmitter<string>();
  @Output() remove = new EventEmitter<ICartItem>();

  // unavailable products come back as a plain id
  get product(): ICartProduct | null {
    const id = this.item.productId;
    return typeof id === 'string' ? null : id;
  }
  get id() {
    const id = this.item.productId;
    return typeof id === 'string' ? id : id._id;
  }
  get available() {
    return this.item.isAvailable !== false;
  }
  get image() {
    return imageUrl(this.product?.image);
  }
  get unitPrice() {
    return this.item.currentPrice ?? this.item.productPrice ?? 0;
  }
  get lineTotal() {
    return this.unitPrice * this.item.quantity;
  }
}
