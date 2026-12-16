import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { IOrder, ORDER_STATUSES, OrderStatus } from '../../../core/model/order.model';
import { shortId } from '../../../core/utils/format';

export interface IStatusChange {
  order: IOrder;
  status: OrderStatus;
}

@Component({
  imports: [DatePipe, DecimalPipe],
  selector: 'app-orders-table',
  templateUrl: './orders-table.html',
})
export class OrdersTable {
  @Input({ required: true }) orders!: IOrder[];

  @Output() view = new EventEmitter<IOrder>();
  @Output() statusChange = new EventEmitter<IStatusChange>();

  statuses = ORDER_STATUSES;
  protected shortId = shortId;

  customer(order: IOrder): string {
    return typeof order.userId === 'string' ? shortId(order.userId) : order.userId.name;
  }

  change(order: IOrder, value: string) {
    this.statusChange.emit({ order, status: value as OrderStatus });
  }
}
