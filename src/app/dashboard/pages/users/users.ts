import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ISignupData } from '../../../core/model/auth.model';
import { IUser } from '../../../core/model/user.model';
import { AuthServiceTs } from '../../../core/service/auth-service.ts';
import { ToastService } from '../../../core/service/toast.service';
import { UserService } from '../../../core/service/user.service';
import { PageTitle } from '../../../shared/components/page-title/page-title';
import { Loader } from '../../../shared/components/loader/loader';
import { Modal } from '../../../shared/components/modal/modal';
import { UsersTable } from '../../components/users-table/users-table';
import { AdminForm } from '../../components/admin-form/admin-form';

@Component({
  imports: [PageTitle, Loader, Modal, UsersTable, AdminForm],
  selector: 'app-users',
  templateUrl: './users.html',
})
export class Users implements OnInit {
  private _cdr = inject(ChangeDetectorRef);
  private _users = inject(UserService);
  private _auth = inject(AuthServiceTs);
  private _toast = inject(ToastService);

  users: IUser[] = [];
  loading = true;
  busy = false;
  formOpen = false;

  ngOnInit(): void {
    this.load();
  }

  load() {
    this._users.getAllUsers().subscribe({
      next: (res) => {
        this.users = res.data;
        this.loading = false;
        this._cdr.markForCheck();
      },
      error: () => { this.loading = false; this._cdr.markForCheck(); },
    });
  }

  toggle(user: IUser) {
    this._users.updateUserStatus(user._id, user.isActive === false).subscribe((res) => {
      this.users = this.users.map((u) => (u._id === user._id ? res.data : u));
      this._toast.success(res.message);
      this._cdr.markForCheck();
    });
  }

  remove(user: IUser) {
    if (!confirm(`Delete ${user.name}?`)) return;

    this._users.deleteUser(user._id).subscribe((res) => {
      this.users = this.users.filter((u) => u._id !== user._id);
      this._toast.success(res.message);
      this._cdr.markForCheck();
    });
  }

  createAdmin(body: ISignupData) {
    this.busy = true;
    this._auth.registerAdmin(body).subscribe({
      next: () => {
        this._toast.success('Admin created');
        this.formOpen = false;
        this.busy = false;
        this.load();
        this._cdr.markForCheck();
      },
      error: () => { this.busy = false; this._cdr.markForCheck(); },
    });
  }
}
