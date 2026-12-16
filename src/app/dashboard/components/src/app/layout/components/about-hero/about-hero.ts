import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-about-hero',
  templateUrl: './about-hero.html',
})
export class AboutHero {
  @Input({ required: true }) title!: string;
  @Input() description = '';
}
