import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { IContactInfo } from '../../../core/model/contact-info.model';
import { ContactInfoService } from '../../../core/service/contact-info.service';
import { PageTitle } from '../../../shared/components/page-title/page-title';
import { ContactDetails } from '../../components/contact-details/contact-details';
import { ContactForm } from '../../components/contact-form/contact-form';

@Component({
  imports: [PageTitle, ContactDetails, ContactForm],
  selector: 'app-contact-us',
  templateUrl: './contact-us.html',
})
export class ContactUs implements OnInit {
  private _cdr = inject(ChangeDetectorRef);
  private _contactService = inject(ContactInfoService);

  info: IContactInfo | null = null;

  ngOnInit(): void {
    // 404 just means the admin has not added contact details yet
    this._contactService.getContactInfo().subscribe({
      next: (res) => { this.info = res.data; this._cdr.markForCheck(); },
      error: () => { this.info = null; this._cdr.markForCheck(); },
    });
  }
}
