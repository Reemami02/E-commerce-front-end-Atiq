import { Component, Input } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { IOrder } from '../../../core/model/order.model';
import { shortId } from '../../../core/utils/format';
import { StatusBadge } from '../../../shared/components/status-badge/status-badge';
import { OrderItems } from '../../../shared/components/order-items/order-items';

@Component({
  imports: [DatePipe, DecimalPipe, StatusBadge, OrderItems],
  selector: 'app-order-card',
  templateUrl: './order-card.html',
})
export class OrderCard {
  @Input({ required: true }) order!: IOrder;
  protected shortId = shortId;
}
