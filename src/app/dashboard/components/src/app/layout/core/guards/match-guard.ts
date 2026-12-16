import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { AuthServiceTs } from '../service/auth-service.ts';

export const matchGuard: CanMatchFn = (route, segments) => {
   const _authService = inject(AuthServiceTs);
  const _router = inject(Router);
  if(_authService.checkIfLogedInWithRole('user')){
 return true;
  }
_router.navigate(['/login']);
  return false;
 
};
