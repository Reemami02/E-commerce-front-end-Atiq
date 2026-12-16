import { Component, inject, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { IFaq, IFaqBody } from '../../../core/model/faq.model';
import { controlError } from '../../../core/utils/form-error';
import { FormField } from '../../../shared/components/form-field/form-field';

@Component({
  imports: [ReactiveFormsModule, FormField],
  selector: 'app-faq-form',
  templateUrl: './faq-form.html',
})
export class FaqForm implements OnChanges {
  private fb = inject(NonNullableFormBuilder);

  // null = adding a new question
  @Input() faq: IFaq | null = null;
  @Input() busy = false;

  @Output() submitted = new EventEmitter<IFaqBody>();
  @Output() cancelled = new EventEmitter<void>();

  protected err = controlError;

  form = this.fb.group({
    question: ['', Validators.required],
    answer: ['', Validators.required],
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['faq']) {
      const f = this.faq;
      this.form.reset({ question: f?.question ?? '', answer: f?.answer ?? '' });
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
