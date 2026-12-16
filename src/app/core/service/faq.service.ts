import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { env } from '../../../../environments/env';
import { IResponse } from '../model/response.interface';
import { IFaq, IFaqBody } from '../model/faq.model';

@Service()
export class FaqService {
  private apiURL = env.apiURL + 'faq';
  private _http = inject(HttpClient);

  getFaqs() {
    return this._http.get<IResponse<IFaq[]>>(this.apiURL);
  }

  addFaq(body: IFaqBody) {
    return this._http.post<IResponse<IFaq>>(this.apiURL, body);
  }

  updateFaq(id: string, body: IFaqBody) {
    return this._http.put<IResponse<IFaq>>(`${this.apiURL}/${id}`, body);
  }

  deleteFaq(id: string) {
    return this._http.delete<IResponse<IFaq>>(`${this.apiURL}/${id}`);
  }
}
