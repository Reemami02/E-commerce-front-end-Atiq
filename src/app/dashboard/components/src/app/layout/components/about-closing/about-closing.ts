import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-about-closing',
  templateUrl: './about-closing.html',
})
export class AboutClosing {
  @Input({ required: true }) title!: string;
  @Input() description = '';
}
