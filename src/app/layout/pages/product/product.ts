import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { catchError, of, switchMap, tap } from 'rxjs';
import { IProduct, IProductFilters } from '../../../core/model/product.interface';
import { ProductService } from '../../../core/service/product.service';
import { PageTitle } from '../../../shared/components/page-title/page-title';
import { Loader } from '../../../shared/components/loader/loader';
import { ProductFilters } from '../../components/product-filters/product-filters';
import { ListProducts } from '../../components/list-products/list-products';

@Component({
  imports: [PageTitle, Loader, ProductFilters, ListProducts],
  selector: 'app-product',
  templateUrl: './product.html',
})
export class Product {
  private _cdr = inject(ChangeDetectorRef);
  private _route = inject(ActivatedRoute);
  private _router = inject(Router);
  private _productService = inject(ProductService);

  products: IProduct[] = [];
  filters: IProductFilters = {};
  loading = true;

  constructor() {
    // every change of the url query (search box, filters, footer links) reloads the list
    this._route.queryParamMap
      .pipe(
        tap(() => { this.loading = true; }),
        switchMap((params) => {
          const filters: IProductFilters = {};
          const type = params.get('type');
          const name = params.get('name');
          const category = params.get('category');
          const priceMin = params.get('priceMin');
          const priceMax = params.get('priceMax');

          if (type === 'men' || type === 'women') filters.type = type;
          if (name) filters.name = name;
          if (category) filters.category = category;
          if (priceMin) filters.priceMin = Number(priceMin);
          if (priceMax) filters.priceMax = Number(priceMax);

          this.filters = filters;
          return this._productService.getProducts(filters).pipe(catchError(() => of(null)));
        }),
        takeUntilDestroyed(),
      )
      .subscribe((res) => {
        this.products = res ? res.data : [];
        this.loading = false;
        this._cdr.markForCheck();
      });
  }

  applyFilters(filters: IProductFilters) {
    this._router.navigate([], { relativeTo: this._route, queryParams: filters });
  }
}
