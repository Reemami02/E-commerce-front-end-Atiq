import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TestimonialService } from '../../../core/service/testimonial.service';
import { ToastService } from '../../../core/service/toast.service';
import { controlError } from '../../../core/utils/form-error';
import { FormField } from '../../../shared/components/form-field/form-field';

@Component({
  imports: [ReactiveFormsModule, FormField],
  selector: 'app-testimonial-form',
  templateUrl: './testimonial-form.html',
})
export class TestimonialForm {
  private _cdr = inject(ChangeDetectorRef);
  private fb = inject(NonNullableFormBuilder);
  private _testimonials = inject(TestimonialService);
  private _toast = inject(ToastService);

  protected err = controlError;
  loading = false;

  form = this.fb.group({
    name: ['', Validators.required],
    rating: [5, [Validators.required, Validators.min(1), Validators.max(5)]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    this._testimonials.addTestimonial(this.form.getRawValue()).subscribe({
      next: (res) => {
        this._toast.success(res.message);
        this.form.reset({ name: '', rating: 5, message: '' });
        this.loading = false;
        this._cdr.markForCheck();
      },
      error: () => { this.loading = false; this._cdr.markForCheck(); },
    });
  }
}
