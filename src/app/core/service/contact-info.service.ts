import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { env } from '../../../../environments/env';
import { IResponse } from '../model/response.interface';
import { IContactInfo } from '../model/contact-info.model';

@Service()
export class ContactInfoService {
  private apiURL = env.apiURL + 'contactUs';
  private _http = inject(HttpClient);

  getContactInfo() {
    return this._http.get<IResponse<IContactInfo>>(this.apiURL);
  }

  addContactInfo(body: IContactInfo) {
    return this._http.post<IResponse<IContactInfo>>(this.apiURL, body);
  }

  updateContactInfo(body: IContactInfo) {
    return this._http.put<IResponse<IContactInfo>>(this.apiURL, body);
  }
}
