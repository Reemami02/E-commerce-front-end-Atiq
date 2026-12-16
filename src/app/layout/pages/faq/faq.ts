import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { IFaq } from '../../../core/model/faq.model';
import { FaqService } from '../../../core/service/faq.service';
import { PageTitle } from '../../../shared/components/page-title/page-title';
import { Loader } from '../../../shared/components/loader/loader';
import { EmptyState } from '../../../shared/components/empty-state/empty-state';
import { FaqItem } from '../../components/faq-item/faq-item';

@Component({
  imports: [PageTitle, Loader, EmptyState, FaqItem],
  selector: 'app-faq',
  templateUrl: './faq.html',
})
export class Faq implements OnInit {
  private _cdr = inject(ChangeDetectorRef);
  private _faqService = inject(FaqService);

  faqs: IFaq[] = [];
  loading = true;

  ngOnInit(): void {
    this._faqService.getFaqs().subscribe({
      next: (res) => {
        this.faqs = res.data;
        this.loading = false;
        this._cdr.markForCheck();
      },
      error: () => { this.loading = false; this._cdr.markForCheck(); },
    });
  }
}
