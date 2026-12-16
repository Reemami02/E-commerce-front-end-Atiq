import { Component, inject, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { IContactInfo } from '../../../core/model/contact-info.model';
import { controlError } from '../../../core/utils/form-error';
import { FormField } from '../../../shared/components/form-field/form-field';

@Component({
  imports: [ReactiveFormsModule, FormField],
  selector: 'app-contact-info-form',
  templateUrl: './contact-info-form.html',
})
export class ContactInfoForm implements OnChanges {
  private fb = inject(NonNullableFormBuilder);

  @Input() info: IContactInfo | null = null;
  @Input() busy = false;
  @Output() submitted = new EventEmitter<IContactInfo>();

  protected err = controlError;

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    address: ['', Validators.required],
    facebookLink: [''],
    instagramLink: [''],
    twitterLink: [''],
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['info']) {
      const i = this.info;
      this.form.reset({
        email: i?.email ?? '',
        phone: i?.phone ?? '',
        address: i?.address ?? '',
        facebookLink: i?.facebookLink ?? '',
        instagramLink: i?.instagramLink ?? '',
        twitterLink: i?.twitterLink ?? '',
      });
    }
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitted.emit(this.form.getRawValue());
  }
}
