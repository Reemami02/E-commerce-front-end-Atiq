import { Component, EventEmitter, inject, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormArray, FormGroup, NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { IAbout, IAboutFeature } from '../../../core/model/about.model';
import { paragraphsOf } from '../../../core/utils/format';
import { FormField } from '../../../shared/components/form-field/form-field';

@Component({
  imports: [ReactiveFormsModule, FormField],
  selector: 'app-about-form',
  templateUrl: './about-form.html',
})
export class AboutForm implements OnChanges {
  private fb = inject(NonNullableFormBuilder);

  @Input() about: IAbout | null = null;
  @Input() busy = false;
  @Output() submitted = new EventEmitter<FormData>();

  private file: File | null = null;
  fileName = '';

  features = new FormArray<FormGroup>([]);

  form = this.fb.group({
    hTitle: [''],
    hDescription: [''],
    storyTitle: [''],
    storyParagraphs: [''],
    mTitle: [''],
    mDescription: [''],
    vTitle: [''],
    vDescription: [''],
    closingTitle: [''],
    closingDescription: [''],
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['about']) {
      const a = this.about;
      this.file = null;
      this.fileName = '';
      this.form.reset({
        hTitle: a?.hTitle ?? '',
        hDescription: a?.hDescription ?? '',
        storyTitle: a?.storyTitle ?? '',
        storyParagraphs: a ? paragraphsOf(a.storyParagraphs).join('\n\n') : '',
        mTitle: a?.mTitle ?? '',
        mDescription: a?.mDescription ?? '',
        vTitle: a?.vTitle ?? '',
        vDescription: a?.vDescription ?? '',
        closingTitle: a?.closingTitle ?? '',
        closingDescription: a?.closingDescription ?? '',
      });
      this.features.clear();
      (a?.features ?? []).forEach((f) => this.addFeature(f));
    }
  }

  addFeature(f?: IAboutFeature) {
    this.features.push(
      this.fb.group({
        icon: [f?.icon ?? ''],
        title: [f?.title ?? ''],
        description: [f?.description ?? ''],
      }),
    );
  }

  removeFeature(index: number) {
    this.features.removeAt(index);
  }

  pickFile(event: Event) {
    this.file = (event.target as HTMLInputElement).files?.[0] ?? null;
    this.fileName = this.file ? this.file.name : '';
  }

  submit() {
    const data = new FormData();
    const values = this.form.getRawValue();

    Object.entries(values).forEach(([key, value]) => data.append(key, String(value)));
    data.append('features', JSON.stringify(this.features.getRawValue()));
    if (this.file) data.append('storyImage', this.file);

    this.submitted.emit(data);
  }
}
