import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { env } from '../../../../environments/env';
import { IResponse } from '../model/response.interface';
import { IAbout } from '../model/about.model';

@Service()
export class AboutService {
  private apiURL = env.apiURL + 'about';
  private _http = inject(HttpClient);

  getAbout() {
    return this._http.get<IResponse<IAbout>>(this.apiURL);
  }

  // multipart: text fields + optional "storyImage" file
  updateAbout(body: FormData) {
    return this._http.put<IResponse<IAbout>>(this.apiURL, body);
  }
}
