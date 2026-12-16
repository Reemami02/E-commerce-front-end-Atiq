import { Component, Input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IProduct } from '../../../core/model/product.interface';
import { imageUrl } from '../../../core/utils/image-url';

@Component({
  imports: [RouterLink, DecimalPipe],
  selector: 'app-product-card',
  templateUrl: './product-card.html',
})
export class ProductCard {
  @Input({ required: true }) product!: IProduct;
  get image() {
    return imageUrl(this.product.image);
  }
}
