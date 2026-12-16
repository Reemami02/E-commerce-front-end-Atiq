import { Component, inject, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { IAddress } from '../../../core/model/user.model';
import { IAddressBody } from '../../../core/service/user.service';
import { controlError } from '../../../core/utils/form-error';
import { FormField } from '../../../shared/components/form-field/form-field';

@Component({
  imports: [ReactiveFormsModule, FormField],
  selector: 'app-address-form',
  templateUrl: './address-form.html',
})
export class AddressForm implements OnChanges {
  private fb = inject(NonNullableFormBuilder);

  // null = adding a new address
  @Input() address: IAddress | null = null;
  @Input() busy = false;
  @Output() submitted = new EventEmitter<IAddressBody>();
  @Output() cancelled = new EventEmitter<void>();

  protected err = controlError;

  form = this.fb.group({
    label: ['home', Validators.required],
    address: ['', [Validators.required, Validators.minLength(5)]],
    isDefault: [false],
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['address']) {
      const a = this.address;
      this.form.reset({
        label: a?.label ?? 'home',
        address: a?.address ?? '',
        isDefault: a?.isDefault ?? false,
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
