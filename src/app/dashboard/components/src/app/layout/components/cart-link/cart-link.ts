import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { IDecodedToken } from '../../../core/model/auth.model';
import { AuthServiceTs } from '../../../core/service/auth-service.ts';
import { CartService } from '../../../core/service/cart.service';
import { GuestCartService } from '../../../core/service/guest-cart.service';

@Component({
  imports: [RouterLink],
  selector: 'app-cart-link',
  templateUrl: './cart-link.html',
})
export class CartLink {
  private _auth = inject(AuthServiceTs);
  private _cart = inject(CartService);
  private _guestCart = inject(GuestCartService);
  private _cdr = inject(ChangeDetectorRef);

  user: IDecodedToken | null = null;
  count = 0;

  constructor() {
    this._cart.count$.pipe(takeUntilDestroyed()).subscribe((count) => {
      this.count = count;
      this._cdr.markForCheck();
    });

    // keep the bag counter in sync with the logged in user
    this._auth
      .getUserData()
      .pipe(takeUntilDestroyed())
      .subscribe((user) => {
        this.user = user;

        if (user && user.role === 'user') {
          // products added before logging in move to the real cart
          this._guestCart.merge().subscribe(() => this._cart.refreshCount());
        } else if (user) {
          this._cart.resetCount();
        } else {
          this._guestCart.refreshCount();
        }
        this._cdr.markForCheck();
      });
  }
}
