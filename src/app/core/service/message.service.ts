import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { env } from '../../../../environments/env';
import { IResponse } from '../model/response.interface';
import { IMessage, ISendMessage } from '../model/message.model';

@Service()
export class MessageService {
  private apiURL = env.apiURL + 'message';
  private _http = inject(HttpClient);

  sendMessage(body: ISendMessage) {
    return this._http.post<IResponse<IMessage>>(this.apiURL, body);
  }

  // admin
  getAllMessages() {
    return this._http.get<IResponse<IMessage[]>>(this.apiURL);
  }

  getUnseenMessages() {
    return this._http.get<IResponse<IMessage[]>>(this.apiURL + '/unseen');
  }

  markAsSeen(id: string) {
    return this._http.put<IResponse<IMessage>>(`${this.apiURL}/${id}/seen`, {});
  }

  updateStatus(id: string, status: 'Pending' | 'Rejected') {
    return this._http.put<IResponse<IMessage>>(`${this.apiURL}/${id}/status`, { status });
  }
}
