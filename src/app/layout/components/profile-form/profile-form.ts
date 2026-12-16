import { Component, inject, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { IUser } from '../../../core/model/user.model';
import { controlError } from '../../../core/utils/form-error';
import { FormField } from '../../../shared/components/form-field/form-field';

export interface IProfileBody {
  name: string;
  email: string;
  phone: string;
  age: number;
  password?: string;
}

@Component({
  imports: [ReactiveFormsModule, FormField],
  selector: 'app-profile-form',
  templateUrl: './profile-form.html',
})
export class ProfileForm implements OnChanges {
  private fb = inject(NonNullableFormBuilder);

  @Input({ required: true }) user!: IUser;
  @Input() busy = false;
  @Output() submitted = new EventEmitter<IProfileBody>();
  @Output() cancelled = new EventEmitter<void>();

  protected err = controlError;

  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^\d{11}$/)]],
    age: [18, [Validators.required, Validators.min(1)]],
    password: ['', Validators.minLength(6)],
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['user']) {
      const u = this.user;
      this.form.patchValue({
        name: u.name,
        email: u.email,
        phone: u.phone,
        age: u.age ?? 18,
        password: '',
      });
    }
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { password, ...rest } = this.form.getRawValue();
    this.submitted.emit(password ? { ...rest, password } : rest);
  }
}
