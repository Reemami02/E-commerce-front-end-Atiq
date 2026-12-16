import { ChangeDetectorRef, Component, ElementRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { IDecodedToken } from '../../../core/model/auth.model';
import { RouterLink } from '@angular/router';
import { AuthServiceTs } from '../../../core/service/auth-service.ts';

@Component({
  imports: [RouterLink],
  selector: 'app-user-menu',
  templateUrl: './user-menu.html',
  host: { '(document:click)': 'onDocumentClick($event)' },
})
export class UserMenu {
  private _cdr = inject(ChangeDetectorRef);
  private _auth = inject(AuthServiceTs);
  private _el = inject<ElementRef<HTMLElement>>(ElementRef);

  user: IDecodedToken | null = null;
  open = false;

  constructor() {
    this._auth
      .getUserData()
      .pipe(takeUntilDestroyed())
      .subscribe((user) => { this.user = user; this._cdr.markForCheck(); });
  }

  toggle() {
    this.open = !this.open;
  }

  logout() {
    this.open = false;
    this._auth.logout();
  }

  onDocumentClick(event: Event) {
    if (!this._el.nativeElement.contains(event.target as Node | null)) {
      this.open = false;
    }
  }
}
