import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { AdminService } from '../../../core/service/admin.service';
import { ToastService } from '../../../core/service/toast.service';
import { PageTitle } from '../../../shared/components/page-title/page-title';
import { BackupActions } from '../../components/backup-actions/backup-actions';
import { RestoreForm } from '../../components/restore-form/restore-form';

@Component({
  imports: [PageTitle, BackupActions, RestoreForm],
  selector: 'app-backup',
  templateUrl: './backup.html',
})
export class Backup {
  private _cdr = inject(ChangeDetectorRef);
  private _admin = inject(AdminService);
  private _toast = inject(ToastService);

  busy = false;

  create() {
    this.busy = true;
    this._admin.createBackup().subscribe({
      next: (res) => {
        this._toast.success(res.message);
        this.busy = false;
        this._cdr.markForCheck();
      },
      error: () => { this.busy = false; this._cdr.markForCheck(); },
    });
  }

  restore(folderName: string) {
    if (!confirm('This will replace the current database. Continue?')) return;

    this.busy = true;
    this._admin.restoreBackup(folderName).subscribe({
      next: (res) => {
        this._toast.success(res.message);
        this.busy = false;
        this._cdr.markForCheck();
      },
      error: () => { this.busy = false; this._cdr.markForCheck(); },
    });
  }
}
