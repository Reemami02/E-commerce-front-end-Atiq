import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { env } from '../../../../environments/env';
import { IResponse } from '../model/response.interface';
import { IAddTestimonial, ITestimonial, TestimonialStatus } from '../model/testimonial.model';

@Service()
export class TestimonialService {
  private apiURL = env.apiURL + 'testimonial';
  private _http = inject(HttpClient);

  addTestimonial(body: IAddTestimonial) {
    return this._http.post<IResponse<ITestimonial>>(this.apiURL, body);
  }

  getAccepted() {
    return this._http.get<IResponse<ITestimonial[]>>(this.apiURL);
  }

  // admin
  getAll() {
    return this._http.get<IResponse<ITestimonial[]>>(this.apiURL + '/admin');
  }

  updateStatus(id: string, status: TestimonialStatus) {
    return this._http.put<IResponse<ITestimonial>>(`${this.apiURL}/${id}/status`, { status });
  }

  deleteTestimonial(id: string) {
    return this._http.delete<IResponse<ITestimonial>>(`${this.apiURL}/${id}`);
  }
}
