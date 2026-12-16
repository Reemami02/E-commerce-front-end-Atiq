import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { IFaq, IFaqBody } from '../../../core/model/faq.model';
import { FaqService } from '../../../core/service/faq.service';
import { ToastService } from '../../../core/service/toast.service';
import { PageTitle } from '../../../shared/components/page-title/page-title';
import { Loader } from '../../../shared/components/loader/loader';
import { Modal } from '../../../shared/components/modal/modal';
import { FaqsTable } from '../../components/faqs-table/faqs-table';
import { FaqForm } from '../../components/faq-form/faq-form';

@Component({
  imports: [PageTitle, Loader, Modal, FaqsTable, FaqForm],
  selector: 'app-faqs',
  templateUrl: './faqs.html',
})
export class Faqs implements OnInit {
  private _cdr = inject(ChangeDetectorRef);
  private _faqs = inject(FaqService);
  private _toast = inject(ToastService);

  faqs: IFaq[] = [];
  loading = true;
  busy = false;

  formOpen = false;
  editing: IFaq | null = null;

  ngOnInit(): void {
    this.load();
  }

  load() {
    this._faqs.getFaqs().subscribe({
      next: (res) => {
        this.faqs = res.data;
        this.loading = false;
        this._cdr.markForCheck();
      },
      error: () => { this.loading = false; this._cdr.markForCheck(); },
    });
  }

  openForm(faq: IFaq | null) {
    this.editing = faq;
    this.formOpen = true;
  }

  save(body: IFaqBody) {
    const editing = this.editing;
    const request = editing ? this._faqs.updateFaq(editing._id, body) : this._faqs.addFaq(body);

    this.busy = true;
    request.subscribe({
      next: (res) => {
        this._toast.success(res.message);
        this.formOpen = false;
        this.busy = false;
        this.load();
        this._cdr.markForCheck();
      },
      error: () => { this.busy = false; this._cdr.markForCheck(); },
    });
  }

  remove(faq: IFaq) {
    if (!confirm('Delete this question?')) return;

    this._faqs.deleteFaq(faq._id).subscribe((res) => {
      this.faqs = this.faqs.filter((f) => f._id !== faq._id);
      this._toast.success(res.message);
      this._cdr.markForCheck();
    });
  }
}
