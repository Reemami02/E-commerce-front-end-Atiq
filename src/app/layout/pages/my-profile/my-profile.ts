import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { IAddress, IUser } from '../../../core/model/user.model';
import { IAddressBody, UserService } from '../../../core/service/user.service';
import { ToastService } from '../../../core/service/toast.service';
import { PageTitle } from '../../../shared/components/page-title/page-title';
import { Loader } from '../../../shared/components/loader/loader';
import { Modal } from '../../../shared/components/modal/modal';
import { ProfileInfo } from '../../components/profile-info/profile-info';
import { IProfileBody, ProfileForm } from '../../components/profile-form/profile-form';
import { AddressList } from '../../components/address-list/address-list';
import { AddressForm } from '../../components/address-form/address-form';

@Component({
  imports: [PageTitle, Loader, Modal, ProfileInfo, ProfileForm, AddressList, AddressForm],
  selector: 'app-my-profile',
  templateUrl: './my-profile.html',
})
export class MyProfile implements OnInit {
  private _cdr = inject(ChangeDetectorRef);
  private _userService = inject(UserService);
  private _toast = inject(ToastService);

  user: IUser | null = null;
  loading = true;
  busy = false;

  editing = false;
  addressOpen = false;
  editingAddress: IAddress | null = null;

  // soft deleted addresses are still returned by the api
  addresses: IAddress[] = [];

  ngOnInit(): void {
    this._userService.getUserData().subscribe({
      next: (res) => {
        this.user = res.data;
        this.addresses = this.activeAddresses(res.data.address);
        this.loading = false;
        this._cdr.markForCheck();
      },
      error: () => { this.loading = false; this._cdr.markForCheck(); },
    });
  }

  saveProfile(body: IProfileBody) {
    this.busy = true;
    this._userService.updateUserData(body).subscribe({
      next: (res) => {
        this.user = res.data;
        this.addresses = this.activeAddresses(res.data.address);
        this.editing = false;
        this.busy = false;
        this._toast.success('Profile updated');
        this._cdr.markForCheck();
      },
      error: () => { this.busy = false; this._cdr.markForCheck(); },
    });
  }

  openAddress(address: IAddress | null) {
    this.editingAddress = address;
    this.addressOpen = true;
  }

  saveAddress(body: IAddressBody) {
    const editing = this.editingAddress;
    const request = editing
      ? this._userService.updateAddress(editing._id, body)
      : this._userService.addAddress(body);

    this.busy = true;
    request.subscribe({
      next: (res) => {
        this.setAddresses(res.data);
        this.addressOpen = false;
        this.busy = false;
        this._toast.success('Address saved');
        this._cdr.markForCheck();
      },
      error: () => { this.busy = false; this._cdr.markForCheck(); },
    });
  }

  makeDefault(address: IAddress) {
    this._userService.updateAddress(address._id, { isDefault: true }).subscribe((res) => {
      this.setAddresses(res.data);
      this._cdr.markForCheck();
    });
  }

  removeAddress(address: IAddress) {
    if (!confirm('Delete this address?')) return;
    this._userService.deleteAddress(address._id).subscribe((res) => {
      this.setAddresses(res.data);
      this._toast.success('Address deleted');
      this._cdr.markForCheck();
    });
  }

  private setAddresses(list: IAddress[]) {
    this.user = this.user ? { ...this.user, address: list } : this.user;
    this.addresses = this.activeAddresses(list);
  }

  // soft deleted addresses are still returned by the api
  private activeAddresses(list: IAddress[] | undefined): IAddress[] {
    return (list ?? []).filter((a) => !a.isDeleted);
  }
}
