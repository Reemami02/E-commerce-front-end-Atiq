import { Component, EventEmitter, inject, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ICategory } from '../../../core/model/category.interface';
import { IProduct } from '../../../core/model/product.interface';
import { controlError } from '../../../core/utils/form-error';
import { FormField } from '../../../shared/components/form-field/form-field';

@Component({
  imports: [ReactiveFormsModule, FormField],
  selector: 'app-product-form',
  templateUrl: './product-form.html',
})
export class ProductForm implements OnChanges {
  private fb = inject(NonNullableFormBuilder);

  // null = creating a new product
  @Input() product: IProduct | null = null;
  @Input() categories: ICategory[] = [];
  @Input() busy = false;

  @Output() submitted = new EventEmitter<FormData>();
  @Output() cancelled = new EventEmitter<void>();

  protected err = controlError;
  private file: File | null = null;
  fileName = '';

  form = this.fb.group({
    name: ['', Validators.required],
    description: [''],
    price: this.fb.control<number | null>(null, [Validators.required, Validators.min(0)]),
    stock: this.fb.control<number | null>(0, [Validators.required, Validators.min(0)]),
    type: ['men', Validators.required],
    category: ['', Validators.required],
    season: ['all'],
    isNewArrival: [false],
  });

  // a product can only use a category of the same type
  visibleCategories: ICategory[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['product']) {
      const p = this.product;
      this.file = null;
      this.fileName = '';
      this.form.reset({
        name: p?.name ?? '',
        description: p?.description ?? '',
        price: p?.price ?? null,
        stock: p?.stock ?? 0,
        type: p?.type ?? 'men',
        category: p ? (typeof p.category === 'string' ? p.category : p.category._id) : '',
        season: p?.season ?? 'all',
        isNewArrival: p?.isNewArrival ?? false,
      });
    }

    if (changes['product'] || changes['categories']) {
      this.updateVisible();
    }
  }

  updateVisible() {
    const type = this.form.controls.type.value;
    this.visibleCategories = this.categories.filter((c) => c.type === type);
  }

  typeChanged() {
    this.form.patchValue({ category: '' });
    this.updateVisible();
  }

  pickFile(event: Event) {
    this.file = (event.target as HTMLInputElement).files?.[0] ?? null;
    this.fileName = this.file ? this.file.name : '';
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.getRawValue();
    const data = new FormData();
    data.append('name', v.name);
    data.append('description', v.description);
    data.append('price', String(v.price));
    data.append('stock', String(v.stock));
    data.append('type', v.type);
    data.append('category', v.category);
    data.append('season', v.season);
    data.append('isNewArrival', String(v.isNewArrival));
    if (this.file) data.append('image', this.file);

    this.submitted.emit(data);
  }
}
