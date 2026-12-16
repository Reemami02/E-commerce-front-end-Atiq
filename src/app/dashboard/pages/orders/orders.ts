import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { IOrder, ORDER_STATUSES } from '../../../core/model/order.model';
import { OrderService } from '../../../core/service/order.service';
import { ToastService } from '../../../core/service/toast.service';
import { PageTitle } from '../../../shared/components/page-title/page-title';
import { Loader } from '../../../shared/components/loader/loader';
import { Modal } from '../../../shared/components/modal/modal';
import { IStatusChange, OrdersTable } from '../../components/orders-table/orders-table';
import { OrderDetails } from '../../components/order-details/order-details';

@Component({
  imports: [PageTitle, Loader, Modal, OrdersTable, OrderDetails],
  selector: 'app-orders',
  templateUrl: './orders.html',
})
export class Orders implements OnInit {
  private _cdr = inject(ChangeDetectorRef);
  private _orders = inject(OrderService);
  private _toast = inject(ToastService);

  orders: IOrder[] = [];
  visible: IOrder[] = [];
  loading = true;
  statusFilter = '';
  selected: IOrder | null = null;
  statuses = ORDER_STATUSES;

  ngOnInit(): void {
    this._orders.getAllOrders().subscribe({
      next: (res) => {
        this.orders = res.data;
        this.applyFilter();
        this.loading = false;
        this._cdr.markForCheck();
      },
      error: () => { this.loading = false; this._cdr.markForCheck(); },
    });
  }

  changeStatus({ order, status }: IStatusChange) {
    this._orders.updateStatus(order._id, status).subscribe({
      next: (res) => {
        // only the status is taken from the answer, the list keeps its customer / product names
        this.orders = this.orders.map((o) => (o._id === order._id ? { ...o, status: res.data.status } : o));
        this.applyFilter();
        this._toast.success('Order status updated');
        this._cdr.markForCheck();
      },
      // put the select back to the real status
      error: () => { this.applyFilter(); this._cdr.markForCheck(); },
    });
  }

  filterBy(status: string) {
    this.statusFilter = status;
    this.applyFilter();
  }

  private applyFilter() {
    const status = this.statusFilter;
    this.visible = status ? this.orders.filter((o) => o.status === status) : [...this.orders];
  }
}
