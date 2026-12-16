import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ICategory } from '../../../core/model/category.interface';
import { CategoryService } from '../../../core/service/category.service';
import { ToastService } from '../../../core/service/toast.service';
import { PageTitle } from '../../../shared/components/page-title/page-title';
import { Loader } from '../../../shared/components/loader/loader';
import { Modal } from '../../../shared/components/modal/modal';
import { CategoriesTable } from '../../components/categories-table/categories-table';
import { CategoryForm, ICategoryBody } from '../../components/category-form/category-form';

@Component({
  imports: [PageTitle, Loader, Modal, CategoriesTable, CategoryForm],
  selector: 'app-categories',
  templateUrl: './categories.html',
})
export class Categories implements OnInit {
  private _cdr = inject(ChangeDetectorRef);
  private _categories = inject(CategoryService);
  private _toast = inject(ToastService);

  categories: ICategory[] = [];
  loading = true;
  busy = false;

  formOpen = false;
  editing: ICategory | null = null;

  ngOnInit(): void {
    this.load();
  }

  load() {
    this._categories.getCategories().subscribe({
      next: (res) => {
        this.categories = res.data;
        this.loading = false;
        this._cdr.markForCheck();
      },
      error: () => { this.loading = false; this._cdr.markForCheck(); },
    });
  }

  openForm(category: ICategory | null) {
    this.editing = category;
    this.formOpen = true;
  }

  save(body: ICategoryBody) {
    const editing = this.editing;
    const request = editing
      ? this._categories.updateCategory(editing._id, body)
      : this._categories.addCategory(body);

    this.busy = true;
    request.subscribe({
      next: (res) => {
        this._toast.success(res.message);
        this.formOpen = false;
        this.busy = false;
        this.load();
        this._cdr.markForCheck();
      },
      error: () => { this.busy = false; this._cdr.markForCheck(); },
    });
  }

  remove(category: ICategory) {
    if (!confirm(`Delete "${category.name}"? Its sub categories and products will be deleted too.`)) return;

    this._categories.deleteCategory(category._id).subscribe((res) => {
      this._toast.success(res.message);
      this.load();
      this._cdr.markForCheck();
    });
  }
}
