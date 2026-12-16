import { Component, Input } from '@angular/core';
import { IContactInfo } from '../../../core/model/contact-info.model';

@Component({
  selector: 'app-contact-details',
  templateUrl: './contact-details.html',
})
export class ContactDetails {
  @Input() info: IContactInfo | null = null;
}
