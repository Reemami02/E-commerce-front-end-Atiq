import { inject, Service } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  MaybeAsync,
  RedirectCommand,
  Resolve,
  RouterStateSnapshot,
} from '@angular/router';
import { IUser } from '../model/user.model';
import { UserService } from '../service/user.service';
import { IResponse } from '../model/response.interface';
import { catchError, of } from 'rxjs';

@Service()
export class UserResolver implements Resolve<IResponse<IUser[]> | null> {
  private _userService = inject(UserService);
  resolve(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
  ): MaybeAsync<IResponse<IUser[]> | RedirectCommand | null> {
    return this._userService.getAllUsers().pipe(
      catchError(() => of(null)),
    );
  }
}
