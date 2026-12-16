import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { ICart } from '../../../core/model/cart.model';
import { ICreateOrder } from '../../../core/model/order.model';
import { IAddress, IUser } from '../../../core/model/user.model';
import { CartService } from '../../../core/service/cart.service';
import { OrderService } from '../../../core/service/order.service';
import { ToastService } from '../../../core/service/toast.service';
import { UserService } from '../../../core/service/user.service';
import { PageTitle } from '../../../shared/components/page-title/page-title';
import { Loader } from '../../../shared/components/loader/loader';
import { EmptyState } from '../../../shared/components/empty-state/empty-state';
import { CheckoutForm } from '../../components/checkout-form/checkout-form';
import { OrderSummary } from '../../components/order-summary/order-summary';

@Component({
  imports: [RouterLink, PageTitle, Loader, EmptyState, CheckoutForm, OrderSummary],
  selector: 'app-checkout',
  templateUrl: './checkout.html',
})
export class Checkout implements OnInit {
  private _cdr = inject(ChangeDetectorRef);
  private _cartService = inject(CartService);
  private _userService = inject(UserService);
  private _orderService = inject(OrderService);
  private _router = inject(Router);
  private _toast = inject(ToastService);

  cart: ICart = { items: [], totalPrice: 0 };
  user: IUser | null = null;
  loading = true;
  busy = false;

  addresses: IAddress[] = [];

  ngOnInit(): void {
    forkJoin({
      cart: this._cartService.getUserCart(),
      user: this._userService.getUserData(),
    }).subscribe({
      next: ({ cart, user }) => {
        this.cart = cart.data;
        this.user = user.data;
        this.addresses = (user.data.address ?? []).filter((a) => !a.isDeleted);
        this.loading = false;
        this._cdr.markForCheck();
      },
      error: () => { this.loading = false; this._cdr.markForCheck(); },
    });
  }

  placeOrder(body: ICreateOrder) {
    this.busy = true;
    this._orderService.createOrder(body).subscribe({
      next: (res) => {
        this._toast.success(res.message);
        this._cartService.resetCount();
        this._router.navigate(['/my-orders']);
        this._cdr.markForCheck();
      },
      error: () => { this.busy = false; this._cdr.markForCheck(); },
    });
  }
}
