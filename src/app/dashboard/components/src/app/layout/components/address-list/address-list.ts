import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IAddress } from '../../../core/model/user.model';

@Component({
  selector: 'app-address-list',
  templateUrl: './address-list.html',
})
export class AddressList {
  @Input({ required: true }) addresses!: IAddress[];

  @Output() add = new EventEmitter<void>();
  @Output() edit = new EventEmitter<IAddress>();
  @Output() remove = new EventEmitter<IAddress>();
  @Output() makeDefault = new EventEmitter<IAddress>();
}
