import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthServiceTs } from '../service/auth-service.ts';
import { ToastService } from '../service/toast.service';
import { apiErrorMessage } from '../utils/api-error';

export const errorHandlerInterceptor: HttpInterceptorFn = (req, next) => {
  const _authService = inject(AuthServiceTs);
  const _toast = inject(ToastService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      // login / register show their own message inside the form
      const isAuthCall = req.url.includes('/auth/');
      // a missing GET (about, contact info...) is handled by the page itself
      const isEmptyGet = req.method === 'GET' && error.status === 404;

      if (error.status === 401 && !isAuthCall) {
        _authService.logout();
      } else if (!isAuthCall && !isEmptyGet) {
        const message =
          error.status === 0
            ? 'Server is not reachable'
            : apiErrorMessage(error, 'Something went wrong, please try again');
        _toast.error(message);
      }

      return throwError(() => error);
    }),
  );
};
