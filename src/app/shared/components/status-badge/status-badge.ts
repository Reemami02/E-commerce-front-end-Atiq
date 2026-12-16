import { Component, Input } from '@angular/core';

const TONES: Record<string, string> = {
  Delivered: 'ok',
  Accepted: 'ok',
  Active: 'ok',
  Shipped: 'info',
  Preparing: 'info',
  Pending: 'warn',
  Rejected: 'danger',
  'Cancelled by Admin': 'danger',
  'Cancelled by User': 'danger',
  Refund: 'muted',
  Inactive: 'muted',
};

@Component({
  selector: 'app-status-badge',
  templateUrl: './status-badge.html',
})
export class StatusBadge {
  @Input({ required: true }) status!: string;
  get cls() {
    return 'badge badge-' + (TONES[this.status] ?? 'muted');
  }
}
