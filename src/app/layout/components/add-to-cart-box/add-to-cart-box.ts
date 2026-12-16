import { ChangeDetectorRef, Component, inject, Input } from '@angular/core';
import { IProduct } from '../../../core/model/product.interface';
import { AuthServiceTs } from '../../../core/service/auth-service.ts';
import { CartService } from '../../../core/service/cart.service';
import { GuestCartService } from '../../../core/service/guest-cart.service';
import { ToastService } from '../../../core/service/toast.service';
import { QuantityControl } from '../../../shared/components/quantity-control/quantity-control';

@Component({
  imports: [QuantityControl],
  selector: 'app-add-to-cart-box',
  templateUrl: './add-to-cart-box.html',
})
export class AddToCartBox {
  private _cdr = inject(ChangeDetectorRef);
  private _auth = inject(AuthServiceTs);
  private _cart = inject(CartService);
  private _guestCart = inject(GuestCartService);
  private _toast = inject(ToastService);

  @Input({ required: true }) product!: IProduct;
  quantity = 1;
  busy = false;

  add() {
    const product = this.product;

    // a visitor keeps the cart in the browser until the login
    if (!this._auth.checkIfLogedInWithRole('user')) {
      if (this._auth.checkIfLogedInWithRole('admin')) {
        this._toast.error('Admin accounts cannot shop');
        return;
      }

      this._guestCart.add(
        {
          _id: product._id,
          name: product.name,
          price: product.price,
          image: product.image,
          slug: product.slug,
          stock: product.stock,
        },
        this.quantity,
      );
      this._toast.success('Added to your cart');
      return;
    }

    this.busy = true;
    this._cart.addToCart(this.product._id, this.quantity).subscribe({
      next: () => {
        this._toast.success('Added to your cart');
        this.busy = false;
        this._cdr.markForCheck();
      },
      error: () => { this.busy = false; this._cdr.markForCheck(); },
    });
  }
}
