import { Component, EventEmitter, inject, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { IPageContent, PAGE_NAMES, PageName } from '../../../core/model/page-content.model';
import { controlError } from '../../../core/utils/form-error';
import { FormField } from '../../../shared/components/form-field/form-field';

@Component({
  imports: [ReactiveFormsModule, FormField],
  selector: 'app-page-content-form',
  templateUrl: './page-content-form.html',
})
export class PageContentForm implements OnChanges {
  private fb = inject(NonNullableFormBuilder);

  @Input() pages: IPageContent[] = [];
  @Input() busy = false;
  @Output() submitted = new EventEmitter<IPageContent>();

  protected err = controlError;
  names = PAGE_NAMES;

  form = this.fb.group({
    pageName: ['terms', Validators.required],
    title: ['', Validators.required],
    content: ['', Validators.required],
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['pages']) {
      this.select(this.form.controls.pageName.value);
    }
  }

  // fill the form with what is already saved for the chosen page
  select(name: string) {
    const found = this.pages.find((p) => p.pageName === name);
    this.form.reset({ pageName: name, title: found?.title ?? '', content: found?.content ?? '' });
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    this.submitted.emit({ pageName: v.pageName as PageName, title: v.title, content: v.content });
  }
}
