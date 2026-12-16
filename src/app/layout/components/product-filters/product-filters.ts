import { ChangeDetectorRef, Component, EventEmitter, inject, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { IProductFilters } from '../../../core/model/product.interface';
import { ICategory } from '../../../core/model/category.interface';
import { CategoryService } from '../../../core/service/category.service';
import { FormField } from '../../../shared/components/form-field/form-field';

@Component({
  imports: [ReactiveFormsModule, FormField],
  selector: 'app-product-filters',
  templateUrl: './product-filters.html',
})
export class ProductFilters implements OnChanges {
  private _cdr = inject(ChangeDetectorRef);
  private fb = inject(NonNullableFormBuilder);
  private _categoryService = inject(CategoryService);

  @Input() filters: IProductFilters = {};
  @Output() changed = new EventEmitter<IProductFilters>();

  categories: ICategory[] = [];
  // only categories that belong to the chosen type
  visibleCategories: ICategory[] = [];

  form = this.fb.group({
    name: [''],
    type: [''],
    category: [''],
    priceMin: this.fb.control<number | null>(null),
    priceMax: this.fb.control<number | null>(null),
  });

  constructor() {
    this._categoryService.getCategories().subscribe((res) => {
      this.categories = res.data;
      this.updateVisible();
      this._cdr.markForCheck();
    });
  }

  // the url is the source of truth, so the form follows the incoming filters
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['filters']) {
      const f = this.filters;
      this.form.patchValue({
        name: f.name ?? '',
        type: f.type ?? '',
        category: f.category ?? '',
        priceMin: f.priceMin ?? null,
        priceMax: f.priceMax ?? null,
      });
      this.updateVisible();
    }
  }

  updateVisible() {
    const type = this.form.controls.type.value;
    this.visibleCategories = type ? this.categories.filter((c) => c.type === type) : this.categories;
  }

  apply() {
    const v = this.form.getRawValue();
    const filters: IProductFilters = {};

    if (v.name.trim()) filters.name = v.name.trim();
    if (v.type) filters.type = v.type as 'men' | 'women';
    if (v.category) filters.category = v.category;
    if (v.priceMin !== null) filters.priceMin = v.priceMin;
    if (v.priceMax !== null) filters.priceMax = v.priceMax;

    this.changed.emit(filters);
  }

  reset() {
    this.changed.emit({});
  }
}
