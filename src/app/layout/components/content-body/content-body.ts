import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { paragraphsOf } from '../../../core/utils/format';

@Component({
  selector: 'app-content-body',
  templateUrl: './content-body.html',
})
export class ContentBody implements OnChanges {
  @Input({ required: true }) content!: string;
  paragraphs: string[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['content']) {
      this.paragraphs = paragraphsOf(this.content);
    }
  }
}
