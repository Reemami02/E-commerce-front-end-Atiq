import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { env } from '../../../../environments/env';
import { IResponse } from '../model/response.interface';
import { IPageContent } from '../model/page-content.model';

@Service()
export class PageContentService {
  private apiURL = env.apiURL + 'pageContent';
  private _http = inject(HttpClient);

  getPage(pageName: string) {
    return this._http.get<IResponse<IPageContent>>(`${this.apiURL}/${pageName}`);
  }

  addPage(body: IPageContent) {
    return this._http.post<IResponse<IPageContent>>(this.apiURL, body);
  }

  updatePage(pageName: string, body: { title: string; content: string }) {
    return this._http.put<IResponse<IPageContent>>(`${this.apiURL}/${pageName}`, body);
  }
}
