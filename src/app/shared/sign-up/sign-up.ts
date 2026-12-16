import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ICanDeactivate } from '../../core/model/canDeactivate.model';
import { AuthServiceTs } from '../../core/service/auth-service.ts';
import { controlError } from '../../core/utils/form-error';
import { apiErrorMessage } from '../../core/utils/api-error';
import { AuthCard } from '../components/auth-card/auth-card';
import { FormField } from '../components/form-field/form-field';

@Component({
  imports: [ReactiveFormsModule, RouterLink, AuthCard, FormField],
  selector: 'app-sign-up',
  templateUrl: './sign-up.html',
})
export class SignUp implements ICanDeactivate {
  private _cdr = inject(ChangeDetectorRef);
  private _authService = inject(AuthServiceTs);
  private fb = inject(NonNullableFormBuilder);

  protected err = controlError;
  errorMessage = '';
  loading = false;

  signupForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^\d{11}$/)]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    age: [18, [Validators.required, Validators.min(1)]],
  });

  canDeactivate() {
    if (this.signupForm.dirty) {
      return confirm('Are you sure you want to leave without saving?');
    }

    return true;
  }

  onSubmit() {
    if (this.signupForm.invalid) {
      this.signupForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    // the user is leaving on purpose after a successful sign up
    this.signupForm.markAsPristine();

    this._authService.register(this.signupForm.getRawValue()).subscribe({
      next: () => { this.loading = false; this._cdr.markForCheck(); },
      error: (err: HttpErrorResponse) => {
        this.errorMessage = apiErrorMessage(err, 'Registration failed');
        this.loading = false;
        this._cdr.markForCheck();
      },
    });
  }
}
