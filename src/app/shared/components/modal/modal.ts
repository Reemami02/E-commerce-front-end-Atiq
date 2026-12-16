import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.html',
  host: { '(document:keydown.escape)': 'closed.emit()' },
})
export class Modal {
  @Input() title = '';
  @Output() closed = new EventEmitter<void>();
}
