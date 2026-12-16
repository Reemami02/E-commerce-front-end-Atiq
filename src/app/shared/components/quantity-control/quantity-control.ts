import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-quantity-control',
  templateUrl: './quantity-control.html',
})
export class QuantityControl {
  @Input({ required: true }) value!: number;
  @Input() min = 1;
  @Input() max: number | null = null;
  @Input() busy = false;

  @Output() increase = new EventEmitter<void>();
  @Output() decrease = new EventEmitter<void>();
}
