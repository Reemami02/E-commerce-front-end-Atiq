import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { ICategory } from '../../../core/model/category.interface';

@Component({
  imports: [TitleCasePipe],
  selector: 'app-categories-table',
  templateUrl: './categories-table.html',
})
export class CategoriesTable implements OnChanges {
  @Input({ required: true }) categories!: ICategory[];

  @Output() edit = new EventEmitter<ICategory>();
  @Output() remove = new EventEmitter<ICategory>();

  private names = new Map<string, string>();

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['categories']) {
      this.names = new Map(this.categories.map((c) => [c._id, c.name]));
    }
  }

  parentName(c: ICategory): string {
    if (!c.parentCategory) return '-';
    if (typeof c.parentCategory !== 'string') return c.parentCategory.name;
    return this.names.get(c.parentCategory) ?? '-';
  }
}
