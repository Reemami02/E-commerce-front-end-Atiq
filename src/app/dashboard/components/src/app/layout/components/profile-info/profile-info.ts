import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IUser } from '../../../core/model/user.model';

@Component({
  selector: 'app-profile-info',
  templateUrl: './profile-info.html',
})
export class ProfileInfo {
  @Input({ required: true }) user!: IUser;
  @Output() edit = new EventEmitter<void>();
}
