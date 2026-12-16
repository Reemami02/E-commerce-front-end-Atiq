import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IFaq } from '../../../core/model/faq.model';

@Component({
  selector: 'app-faqs-table',
  templateUrl: './faqs-table.html',
})
export class FaqsTable {
  @Input({ required: true }) faqs!: IFaq[];

  @Output() edit = new EventEmitter<IFaq>();
  @Output() remove = new EventEmitter<IFaq>();
}
