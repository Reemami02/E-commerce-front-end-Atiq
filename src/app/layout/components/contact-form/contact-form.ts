import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MessageService } from '../../../core/service/message.service';
import { ToastService } from '../../../core/service/toast.service';
import { controlError } from '../../../core/utils/form-error';
import { FormField } from '../../../shared/components/form-field/form-field';

@Component({
  imports: [ReactiveFormsModule, FormField],
  selector: 'app-contact-form',
  templateUrl: './contact-form.html',
})
export class ContactForm {
  private _cdr = inject(ChangeDetectorRef);
  private fb = inject(NonNullableFormBuilder);
  private _messages = inject(MessageService);
  private _toast = inject(ToastService);

  protected err = controlError;
  loading = false;

  form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    this._messages.sendMessage(this.form.getRawValue()).subscribe({
      next: (res) => {
        this._toast.success(res.message);
        this.form.reset({ name: '', email: '', message: '' });
        this.loading = false;
        this._cdr.markForCheck();
      },
      error: () => { this.loading = false; this._cdr.markForCheck(); },
    });
  }
}
