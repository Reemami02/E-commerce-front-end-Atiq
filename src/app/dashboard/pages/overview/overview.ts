import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { IOrder } from '../../../core/model/order.model';
import { MessageService } from '../../../core/service/message.service';
import { OrderService } from '../../../core/service/order.service';
import { ProductService } from '../../../core/service/product.service';
import { UserService } from '../../../core/service/user.service';
import { PageTitle } from '../../../shared/components/page-title/page-title';
import { Loader } from '../../../shared/components/loader/loader';
import { StatCard } from '../../components/stat-card/stat-card';
import { RecentOrders } from '../../components/recent-orders/recent-orders';

@Component({
  imports: [RouterLink, PageTitle, Loader, StatCard, RecentOrders],
  selector: 'app-overview',
  templateUrl: './overview.html',
})
export class Overview implements OnInit {
  private _cdr = inject(ChangeDetectorRef);
  private _orders = inject(OrderService);
  private _users = inject(UserService);
  private _products = inject(ProductService);
  private _messages = inject(MessageService);

  loading = true;
  orders: IOrder[] = [];
  usersCount = 0;
  productsCount = 0;
  unseenCount = 0;

  recent: IOrder[] = [];
  pendingCount = 0;

  ngOnInit(): void {
    forkJoin({
      orders: this._orders.getAllOrders(),
      users: this._users.getAllUsers(),
      products: this._products.getProducts(),
      unseen: this._messages.getUnseenMessages(),
    }).subscribe({
      next: ({ orders, users, products, unseen }) => {
        this.orders = orders.data;
        this.recent = orders.data.slice(0, 6);
        this.pendingCount = orders.data.filter((o) => o.status === 'Pending').length;
        this.usersCount = users.count ?? users.data.length;
        this.productsCount = products.count ?? products.data.length;
        this.unseenCount = unseen.count ?? unseen.data.length;
        this.loading = false;
        this._cdr.markForCheck();
      },
      error: () => { this.loading = false; this._cdr.markForCheck(); },
    });
  }
}
