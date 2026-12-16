import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IOrder } from '../../../core/model/order.model';
import { OrderService } from '../../../core/service/order.service';
import { PageTitle } from '../../../shared/components/page-title/page-title';
import { Loader } from '../../../shared/components/loader/loader';
import { EmptyState } from '../../../shared/components/empty-state/empty-state';
import { OrderCard } from '../../components/order-card/order-card';

@Component({
  imports: [RouterLink, PageTitle, Loader, EmptyState, OrderCard],
  selector: 'app-my-orders',
  templateUrl: './my-orders.html',
})
export class MyOrders implements OnInit {
  private _cdr = inject(ChangeDetectorRef);
  private _orderService = inject(OrderService);

  orders: IOrder[] = [];
  loading = true;

  ngOnInit(): void {
    this._orderService.getMyOrders().subscribe({
      next: (res) => {
        this.orders = res.data;
        this.loading = false;
        this._cdr.markForCheck();
      },
      error: () => { this.loading = false; this._cdr.markForCheck(); },
    });
  }
}
