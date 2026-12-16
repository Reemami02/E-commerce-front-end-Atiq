import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ICart } from '../../../core/model/cart.model';
import { CartService } from '../../../core/service/cart.service';
import { PageTitle } from '../../../shared/components/page-title/page-title';
import { Loader } from '../../../shared/components/loader/loader';
import { CartsTable } from '../../components/carts-table/carts-table';

@Component({
  imports: [PageTitle, Loader, CartsTable],
  selector: 'app-carts',
  templateUrl: './carts.html',
})
export class Carts implements OnInit {
  private _cdr = inject(ChangeDetectorRef);
  private _cart = inject(CartService);

  carts: ICart[] = [];
  loading = true;

  ngOnInit(): void {
    this._cart.getAllCarts().subscribe({
      next: (res) => {
        this.carts = res.data;
        this.loading = false;
        this._cdr.markForCheck();
      },
      error: () => { this.loading = false; this._cdr.markForCheck(); },
    });
  }
}
