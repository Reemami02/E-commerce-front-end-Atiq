import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, of, switchMap, tap } from 'rxjs';
import { IProduct } from '../../../core/model/product.interface';
import { ProductService } from '../../../core/service/product.service';
import { Loader } from '../../../shared/components/loader/loader';
import { EmptyState } from '../../../shared/components/empty-state/empty-state';
import { ProductGallery } from '../../components/product-gallery/product-gallery';
import { ProductInfo } from '../../components/product-info/product-info';
import { AddToCartBox } from '../../components/add-to-cart-box/add-to-cart-box';

@Component({
  imports: [RouterLink, Loader, EmptyState, ProductGallery, ProductInfo, AddToCartBox],
  selector: 'app-product-details',
  templateUrl: './product-details.html',
})
export class ProductDetails {
  private _cdr = inject(ChangeDetectorRef);
  private _route = inject(ActivatedRoute);
  private _productService = inject(ProductService);

  product: IProduct | null = null;
  loading = true;

  constructor() {
    this._route.paramMap
      .pipe(
        tap(() => { this.loading = true; }),
        switchMap((params) =>
          this._productService
            .getProductBySlug(params.get('slug') ?? '')
            .pipe(catchError(() => of(null))),
        ),
        takeUntilDestroyed(),
      )
      .subscribe((res) => {
        this.product = res ? res.data : null;
        this.loading = false;
        this._cdr.markForCheck();
      });
  }
}
