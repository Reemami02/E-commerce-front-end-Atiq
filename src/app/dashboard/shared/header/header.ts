import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { IDecodedToken } from '../../../core/model/auth.model';
import { RouterLink } from '@angular/router';
import { AuthServiceTs } from '../../../core/service/auth-service.ts';

@Component({
  imports: [RouterLink],
  selector: 'app-dashboard-header',
  templateUrl: './header.html',
})
export class DashboardHeader {
  private _cdr = inject(ChangeDetectorRef);
  private _auth = inject(AuthServiceTs);
  user: IDecodedToken | null = null;

  constructor() {
    this._auth
      .getUserData()
      .pipe(takeUntilDestroyed())
      .subscribe((user) => { this.user = user; this._cdr.markForCheck(); });
  }

  logout() {
    this._auth.logout();
  }
}
