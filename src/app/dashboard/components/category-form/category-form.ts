import { Component, EventEmitter, inject, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ICategory } from '../../../core/model/category.interface';
import { controlError } from '../../../core/utils/form-error';
import { FormField } from '../../../shared/components/form-field/form-field';

export interface ICategoryBody {
  name: string;
  type: 'men' | 'women' | 'all';
  parentCategory: string | null;
}

@Component({
  imports: [ReactiveFormsModule, FormField],
  selector: 'app-category-form',
  templateUrl: './category-form.html',
})
export class CategoryForm implements OnChanges {
  private fb = inject(NonNullableFormBuilder);

  // null = creating a new category
  @Input() category: ICategory | null = null;
  @Input() categories: ICategory[] = [];
  @Input() busy = false;

  @Output() submitted = new EventEmitter<ICategoryBody>();
  @Output() cancelled = new EventEmitter<void>();

  protected err = controlError;

  form = this.fb.group({
    name: ['', Validators.required],
    type: ['men', Validators.required],
    parentCategory: [''],
  });

  // only top level categories of the same type can be a parent
  parents: ICategory[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['category']) {
      const c = this.category;
      const parent = c?.parentCategory;
      this.form.reset({
        name: c?.name ?? '',
        type: c?.type ?? 'men',
        parentCategory: parent ? (typeof parent === 'string' ? parent : parent._id) : '',
      });
    }

    if (changes['category'] || changes['categories']) {
      this.updateParents();
    }
  }

  updateParents() {
    const type = this.form.controls.type.value;
    this.parents = this.categories.filter(
      (c) => !c.parentCategory && c.type === type && c._id !== this.category?._id,
    );
  }

  typeChanged() {
    this.form.patchValue({ parentCategory: '' });
    this.updateParents();
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.getRawValue();
    this.submitted.emit({
      name: v.name,
      type: v.type as ICategoryBody['type'],
      parentCategory: v.parentCategory || null,
    });
  }
}
