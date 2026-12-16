import { Component, EventEmitter, inject, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { IAddress } from '../../../core/model/user.model';
import { ICreateOrder } from '../../../core/model/order.model';
import { controlError } from '../../../core/utils/form-error';
import { FormField } from '../../../shared/components/form-field/form-field';

@Component({
  imports: [ReactiveFormsModule, FormField],
  selector: 'app-checkout-form',
  templateUrl: './checkout-form.html',
})
export class CheckoutForm implements OnChanges {
  private fb = inject(NonNullableFormBuilder);

  @Input() addresses: IAddress[] = [];
  @Input() phone = '';
  @Input() busy = false;
  @Output() submitted = new EventEmitter<ICreateOrder>();

  protected err = controlError;

  form = this.fb.group({
    address: ['', [Validators.required, Validators.minLength(5)]],
    phone: ['', [Validators.required, Validators.pattern(/^\d{11}$/)]],
  });

  // start from the default saved address and the profile phone
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['addresses'] || changes['phone']) {
      const preferred = this.addresses.find((a) => a.isDefault) ?? this.addresses[0];
      this.form.patchValue({
        address: preferred ? preferred.address : '',
        phone: this.phone,
      });
    }
  }

  pick(addressId: string) {
    const found = this.addresses.find((a) => a._id === addressId);
    if (found) this.form.patchValue({ address: found.address });
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitted.emit(this.form.getRawValue());
  }
}
