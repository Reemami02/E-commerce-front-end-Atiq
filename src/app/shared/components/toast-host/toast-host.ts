import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { IToast, ToastService } from '../../../core/service/toast.service';

@Component({
  selector: 'app-toast-host',
  templateUrl: './toast-host.html',
})
export class ToastHost {
  protected toast = inject(ToastService);
  private _cdr = inject(ChangeDetectorRef);

  toasts: IToast[] = [];

  constructor() {
    this.toast.toasts$.pipe(takeUntilDestroyed()).subscribe((list) => {
      this.toasts = list;
      this._cdr.markForCheck();
    });
  }
}
