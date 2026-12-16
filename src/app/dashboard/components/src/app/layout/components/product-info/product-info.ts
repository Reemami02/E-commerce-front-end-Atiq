import { Component, Input } from '@angular/core';
import { DecimalPipe, TitleCasePipe } from '@angular/common';
import { IProduct } from '../../../core/model/product.interface';

@Component({
  imports: [DecimalPipe, TitleCasePipe],
  selector: 'app-product-info',
  templateUrl: './product-info.html',
})
export class ProductInfo {
  @Input({ required: true }) product!: IProduct;
}
