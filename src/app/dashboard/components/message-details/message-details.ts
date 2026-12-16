import { Component, Input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { IMessage } from '../../../core/model/message.model';

@Component({
  imports: [DatePipe],
  selector: 'app-message-details',
  templateUrl: './message-details.html',
})
export class MessageDetails {
  @Input({ required: true }) message!: IMessage;
}
