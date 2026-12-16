import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthServiceTs } from '../../core/service/auth-service.ts';
import { controlError } from '../../core/utils/form-error';
import { apiErrorMessage } from '../../core/utils/api-error';
import { AuthCard } from '../components/auth-card/auth-card';
import { FormField } from '../components/form-field/form-field';

@Component({
  imports: [ReactiveFormsModule, RouterLink, AuthCard, FormField],
  selector: 'app-login',
  templateUrl: './login.html',
})
export class Login {
  private _cdr = inject(ChangeDetectorRef);
  private _authService = inject(AuthServiceTs);
  private fb = inject(NonNullableFormBuilder);

  protected err = controlError;
  errorMessage = '';
  loading = false;

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this._authService.login(this.form.getRawValue()).subscribe({
      next: () => { this.loading = false; this._cdr.markForCheck(); },
      error: (err: HttpErrorResponse) => {
        this.errorMessage = apiErrorMessage(err, 'Email or password is incorrect');
        this.loading = false;
        this._cdr.markForCheck();
      },
    });
  }
}
