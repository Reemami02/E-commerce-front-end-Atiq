import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-backup-actions',
  templateUrl: './backup-actions.html',
})
export class BackupActions {
  @Input() busy = false;
  @Output() create = new EventEmitter<void>();
}
