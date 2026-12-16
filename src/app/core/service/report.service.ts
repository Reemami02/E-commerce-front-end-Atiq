import { inject, Service } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { env } from '../../../../environments/env';
import { IResponse } from '../model/response.interface';
import { ISalesReport } from '../model/report.model';

@Service()
export class ReportService {
  private apiURL = env.apiURL + 'report';
  private _http = inject(HttpClient);

  getSalesReport(startDate: string, endDate: string) {
    const params = new HttpParams().set('startDate', startDate).set('endDate', endDate);
    return this._http.get<IResponse<ISalesReport>>(this.apiURL + '/sales-report', { params });
  }
}
