import { Component, inject, EventEmitter, Input, Output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ISignupData } from '../../../core/model/auth.model';
import { controlError } from '../../../core/utils/form-error';
import { FormField } from '../../../shared/components/form-field/form-field';

@Component({
  imports: [ReactiveFormsModule, FormField],
  selector: 'app-admin-form',
  templateUrl: './admin-form.html',
})
export class AdminForm {
  private fb = inject(NonNullableFormBuilder);

  @Input() busy = false;
  @Output() submitted = new EventEmitter<ISignupData>();
  @Output() cancelled = new EventEmitter<void>();

  protected err = controlError;

  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^\d{11}$/)]],
    age: [25, [Validators.required, Validators.min(1)]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitted.emit(this.form.getRawValue());
  }
}
