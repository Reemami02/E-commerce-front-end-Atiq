import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { env } from '../../../../environments/env';
import { IResponse } from '../model/response.interface';
import { IAddress, IUser } from '../model/user.model';

export interface IAddressBody {
  label: string;
  address: string;
  isDefault?: boolean;
}

@Service()
export class UserService {
  private _http = inject(HttpClient);
  private _apiURL = env.apiURL + 'user';

  // admin
  getAllUsers() {
    return this._http.get<IResponse<IUser[]>>(this._apiURL);
  }

  updateUserStatus(userId: string, isActive: boolean) {
    return this._http.put<IResponse<IUser>>(`${this._apiURL}/${userId}/status`, { isActive });
  }

  deleteUser(userId: string) {
    return this._http.delete<IResponse<IUser>>(`${this._apiURL}/${userId}`);
  }

  // current user
  getUserData() {
    return this._http.get<IResponse<IUser>>(this._apiURL + '/me');
  }

  updateUserData(data: Partial<IUser> & { password?: string }) {
    return this._http.put<IResponse<IUser>>(this._apiURL + '/me', data);
  }

  // the api answers with the whole addresses list
  addAddress(data: IAddressBody) {
    return this._http.post<IResponse<IAddress[]>>(this._apiURL + '/me/addresses', data);
  }

  updateAddress(addressId: string, data: Partial<IAddressBody>) {
    return this._http.put<IResponse<IAddress[]>>(`${this._apiURL}/me/addresses/${addressId}`, data);
  }

  deleteAddress(addressId: string) {
    return this._http.delete<IResponse<IAddress[]>>(`${this._apiURL}/me/addresses/${addressId}`);
  }
}
