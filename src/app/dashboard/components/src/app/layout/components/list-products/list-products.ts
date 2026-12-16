import { Component, Input } from '@angular/core';
import { IProduct } from '../../../core/model/product.interface';
import { ProductCard } from '../product-card/product-card';
import { EmptyState } from '../../../shared/components/empty-state/empty-state';

@Component({
  imports: [ProductCard, EmptyState],
  selector: 'app-list-products',
  templateUrl: './list-products.html',
})
export class ListProducts {
  @Input({ required: true }) products!: IProduct[];
  @Input() emptyTitle = 'No products found';
  @Input() emptyText = 'Try changing your filters.';
}
