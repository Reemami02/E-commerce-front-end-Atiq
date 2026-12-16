import { Component, Input } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { IOrder } from '../../../core/model/order.model';
import { StatusBadge } from '../../../shared/components/status-badge/status-badge';
import { OrderItems } from '../../../shared/components/order-items/order-items';

@Component({
  imports: [DatePipe, DecimalPipe, StatusBadge, OrderItems],
  selector: 'app-order-details',
  templateUrl: './order-details.html',
})
export class OrderDetails {
  @Input({ required: true }) order!: IOrder;

  customerName(order: IOrder): string {
    return typeof order.userId === 'string' ? order.userId : `${order.userId.name} (${order.userId.email})`;
  }
}
