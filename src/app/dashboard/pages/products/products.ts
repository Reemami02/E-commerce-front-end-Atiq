import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ICategory } from '../../../core/model/category.interface';
import { IProduct } from '../../../core/model/product.interface';
import { CategoryService } from '../../../core/service/category.service';
import { ProductService } from '../../../core/service/product.service';
import { ToastService } from '../../../core/service/toast.service';
import { PageTitle } from '../../../shared/components/page-title/page-title';
import { Loader } from '../../../shared/components/loader/loader';
import { Modal } from '../../../shared/components/modal/modal';
import { ProductsTable } from '../../components/products-table/products-table';
import { ProductForm } from '../../components/product-form/product-form';

@Component({
  imports: [PageTitle, Loader, Modal, ProductsTable, ProductForm],
  selector: 'app-products',
  templateUrl: './products.html',
})
export class Products implements OnInit {
  private _cdr = inject(ChangeDetectorRef);
  private _products = inject(ProductService);
  private _categories = inject(CategoryService);
  private _toast = inject(ToastService);

  products: IProduct[] = [];
  categories: ICategory[] = [];
  loading = true;
  busy = false;

  formOpen = false;
  editing: IProduct | null = null;

  ngOnInit(): void {
    this._categories.getCategories().subscribe((res) => { this.categories = res.data; this._cdr.markForCheck(); });
    this.load();
  }

  load() {
    this._products.getProducts().subscribe({
      next: (res) => {
        this.products = res.data;
        this.loading = false;
        this._cdr.markForCheck();
      },
      error: () => { this.loading = false; this._cdr.markForCheck(); },
    });
  }

  openForm(product: IProduct | null) {
    this.editing = product;
    this.formOpen = true;
  }

  save(data: FormData) {
    const editing = this.editing;
    const request = editing
      ? this._products.updateProduct(editing._id, data)
      : this._products.addProduct(data);

    this.busy = true;
    request.subscribe({
      next: (res) => {
        this._toast.success(res.message);
        this.formOpen = false;
        this.busy = false;
        this.load();
        this._cdr.markForCheck();
      },
      error: () => { this.busy = false; this._cdr.markForCheck(); },
    });
  }

  remove(product: IProduct) {
    if (!confirm(`Delete "${product.name}"?`)) return;

    this._products.deleteProduct(product._id).subscribe((res) => {
      this._toast.success(res.message);
      this.products = this.products.filter((p) => p._id !== product._id);
      this._cdr.markForCheck();
    });
  }
}
