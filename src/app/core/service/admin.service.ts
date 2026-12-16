import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { env } from '../../../../environments/env';

@Service()
export class AdminService {
  private apiURL = env.apiURL + 'admin';
  private _http = inject(HttpClient);

  createBackup() {
    return this._http.post<{ message: string }>(this.apiURL + '/create-backup', {});
  }

  restoreBackup(folderName: string) {
    return this._http.put<{ message: string }>(this.apiURL + '/restore', { folderName });
  }
}
