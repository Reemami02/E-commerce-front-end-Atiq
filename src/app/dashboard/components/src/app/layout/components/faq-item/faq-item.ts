import { Component, Input } from '@angular/core';
import { IFaq } from '../../../core/model/faq.model';

@Component({
  selector: 'app-faq-item',
  templateUrl: './faq-item.html',
})
export class FaqItem {
  @Input({ required: true }) faq!: IFaq;
  open = false;
}
