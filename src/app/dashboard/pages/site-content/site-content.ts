import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { catchError, forkJoin, of } from 'rxjs';
import { IAbout } from '../../../core/model/about.model';
import { IContactInfo } from '../../../core/model/contact-info.model';
import { IPageContent, PAGE_NAMES } from '../../../core/model/page-content.model';
import { AboutService } from '../../../core/service/about.service';
import { ContactInfoService } from '../../../core/service/contact-info.service';
import { PageContentService } from '../../../core/service/page-content.service';
import { ToastService } from '../../../core/service/toast.service';
import { PageTitle } from '../../../shared/components/page-title/page-title';
import { Loader } from '../../../shared/components/loader/loader';
import { AboutForm } from '../../components/about-form/about-form';
import { ContactInfoForm } from '../../components/contact-info-form/contact-info-form';
import { PageContentForm } from '../../components/page-content-form/page-content-form';

type Tab = 'about' | 'contact' | 'legal';

@Component({
  imports: [PageTitle, Loader, AboutForm, ContactInfoForm, PageContentForm],
  selector: 'app-site-content',
  templateUrl: './site-content.html',
})
export class SiteContent implements OnInit {
  private _cdr = inject(ChangeDetectorRef);
  private _about = inject(AboutService);
  private _contact = inject(ContactInfoService);
  private _pages = inject(PageContentService);
  private _toast = inject(ToastService);

  tab: Tab = 'about';
  loading = true;
  busy = false;

  about: IAbout | null = null;
  contact: IContactInfo | null = null;
  pages: IPageContent[] = [];

  ngOnInit(): void {
    // a missing record (404) is fine: the admin will create it
    forkJoin({
      about: this._about.getAbout().pipe(catchError(() => of(null))),
      contact: this._contact.getContactInfo().pipe(catchError(() => of(null))),
      pages: forkJoin(PAGE_NAMES.map((n) => this._pages.getPage(n).pipe(catchError(() => of(null))))),
    }).subscribe(({ about, contact, pages }) => {
      this.about = about ? about.data : null;
      this.contact = contact ? contact.data : null;
      const found: IPageContent[] = [];
      for (const p of pages) {
        if (p) found.push(p.data);
      }
      this.pages = found;
      this.loading = false;
      this._cdr.markForCheck();
    });
  }

  saveAbout(data: FormData) {
    this.busy = true;
    this._about.updateAbout(data).subscribe({
      next: (res) => {
        this.about = res.data;
        this._toast.success(res.message);
        this.busy = false;
        this._cdr.markForCheck();
      },
      error: () => { this.busy = false; this._cdr.markForCheck(); },
    });
  }

  saveContact(body: IContactInfo) {
    const request = this.contact
      ? this._contact.updateContactInfo(body)
      : this._contact.addContactInfo(body);

    this.busy = true;
    request.subscribe({
      next: (res) => {
        this.contact = res.data;
        this._toast.success(res.message);
        this.busy = false;
        this._cdr.markForCheck();
      },
      error: () => { this.busy = false; this._cdr.markForCheck(); },
    });
  }

  savePage(body: IPageContent) {
    const exists = this.pages.some((p) => p.pageName === body.pageName);
    const request = exists
      ? this._pages.updatePage(body.pageName, { title: body.title, content: body.content })
      : this._pages.addPage(body);

    this.busy = true;
    request.subscribe({
      next: (res) => {
        this.pages = [...this.pages.filter((p) => p.pageName !== body.pageName), res.data];
        this._toast.success(res.message);
        this.busy = false;
        this._cdr.markForCheck();
      },
      error: () => { this.busy = false; this._cdr.markForCheck(); },
    });
  }
}
