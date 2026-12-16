import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { paragraphsOf } from '../../../core/utils/format';
import { imageUrl } from '../../../core/utils/image-url';

@Component({
  selector: 'app-about-story',
  templateUrl: './about-story.html',
})
export class AboutStory implements OnChanges {
  @Input({ required: true }) title!: string;
  @Input() image = '';
  @Input() paragraphs: string | string[] = '';

  get src() {

    return imageUrl(this.image);

  }
  list: string[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['paragraphs']) {
      this.list = paragraphsOf(this.paragraphs);
    }
  }
}
