import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-form-field',
  templateUrl: './form-field.html',
})
export class FormField {
  @Input({ required: true }) label!: string;
  @Input() error = '';
  @Input() hint = '';
}
