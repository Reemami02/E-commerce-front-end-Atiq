import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { IMessage } from '../../../core/model/message.model';
import { MessageService } from '../../../core/service/message.service';
import { ToastService } from '../../../core/service/toast.service';
import { PageTitle } from '../../../shared/components/page-title/page-title';
import { Loader } from '../../../shared/components/loader/loader';
import { Modal } from '../../../shared/components/modal/modal';
import { IMessageStatusChange, MessagesTable } from '../../components/messages-table/messages-table';
import { MessageDetails } from '../../components/message-details/message-details';

@Component({
  imports: [PageTitle, Loader, Modal, MessagesTable, MessageDetails],
  selector: 'app-messages',
  templateUrl: './messages.html',
})
export class Messages implements OnInit {
  private _cdr = inject(ChangeDetectorRef);
  private _messages = inject(MessageService);
  private _toast = inject(ToastService);

  messages: IMessage[] = [];
  visible: IMessage[] = [];
  loading = true;
  onlyUnseen = false;
  selected: IMessage | null = null;

  unseenCount = 0;

  ngOnInit(): void {
    this._messages.getAllMessages().subscribe({
      next: (res) => {
        this.messages = res.data;
        this.refresh();
        this.loading = false;
        this._cdr.markForCheck();
      },
      error: () => { this.loading = false; this._cdr.markForCheck(); },
    });
  }

  read(message: IMessage) {
    this.selected = message;

    if (!message.isSeen) {
      this._messages.markAsSeen(message._id).subscribe(() => { this.patch(message._id, { isSeen: true }); this._cdr.markForCheck(); });
    }
  }

  changeStatus({ message, status }: IMessageStatusChange) {
    this._messages.updateStatus(message._id, status).subscribe({
      next: () => {
        this.patch(message._id, { status });
        this._toast.success('Message updated');
        this._cdr.markForCheck();
      },
      error: () => { this.refresh(); this._cdr.markForCheck(); },
    });
  }

  private patch(id: string, changes: Partial<IMessage>) {
    this.messages = this.messages.map((m) => (m._id === id ? { ...m, ...changes } : m));
    this.refresh();
  }

  showOnlyUnseen(value: boolean) {
    this.onlyUnseen = value;
    this.refresh();
  }

  private refresh() {
    this.unseenCount = this.messages.filter((m) => !m.isSeen).length;
    this.visible = this.onlyUnseen ? this.messages.filter((m) => !m.isSeen) : [...this.messages];
  }
}
