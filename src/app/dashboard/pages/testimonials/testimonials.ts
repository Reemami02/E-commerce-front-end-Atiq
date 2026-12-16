import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ITestimonial } from '../../../core/model/testimonial.model';
import { TestimonialService } from '../../../core/service/testimonial.service';
import { ToastService } from '../../../core/service/toast.service';
import { PageTitle } from '../../../shared/components/page-title/page-title';
import { Loader } from '../../../shared/components/loader/loader';
import {
  ITestimonialStatusChange,
  TestimonialsTable,
} from '../../components/testimonials-table/testimonials-table';

@Component({
  imports: [PageTitle, Loader, TestimonialsTable],
  selector: 'app-testimonials',
  templateUrl: './testimonials.html',
})
export class Testimonials implements OnInit {
  private _cdr = inject(ChangeDetectorRef);
  private _testimonials = inject(TestimonialService);
  private _toast = inject(ToastService);

  testimonials: ITestimonial[] = [];
  loading = true;

  ngOnInit(): void {
    this._testimonials.getAll().subscribe({
      next: (res) => {
        this.testimonials = res.data;
        this.loading = false;
        this._cdr.markForCheck();
      },
      error: () => { this.loading = false; this._cdr.markForCheck(); },
    });
  }

  changeStatus({ testimonial, status }: ITestimonialStatusChange) {
    this._testimonials.updateStatus(testimonial._id, status).subscribe({
      next: (res) => {
        this.testimonials = this.testimonials.map((t) => (t._id === testimonial._id ? res.data : t));
        this._toast.success('Review updated');
        this._cdr.markForCheck();
      },
      error: () => { this.testimonials = [...this.testimonials]; this._cdr.markForCheck(); },
    });
  }

  remove(testimonial: ITestimonial) {
    if (!confirm('Delete this review?')) return;

    this._testimonials.deleteTestimonial(testimonial._id).subscribe((res) => {
      this.testimonials = this.testimonials.filter((t) => t._id !== testimonial._id);
      this._toast.success(res.message);
      this._cdr.markForCheck();
    });
  }
}
