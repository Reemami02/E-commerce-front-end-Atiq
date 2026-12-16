import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { IMessage } from '../../../core/model/message.model';

export interface IMessageStatusChange {
  message: IMessage;
  status: 'Pending' | 'Rejected';
}

@Component({
  imports: [DatePipe],
  selector: 'app-messages-table',
  templateUrl: './messages-table.html',
})
export class MessagesTable {
  @Input({ required: true }) messages!: IMessage[];

  @Output() read = new EventEmitter<IMessage>();
  @Output() statusChange = new EventEmitter<IMessageStatusChange>();

  change(message: IMessage, value: string) {
    this.statusChange.emit({ message, status: value as IMessageStatusChange['status'] });
  }
}
