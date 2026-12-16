import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthServiceTs } from '../service/auth-service.ts';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const _authService = inject(AuthServiceTs);
  const token = _authService.getTokenAfterCheck();
  if(token){
    const cloned = req.clone({
      setHeaders:{
          Authorization :`Bearer ${token}`
      }
    });
    return next(cloned);
  }

  return next(req);
};
