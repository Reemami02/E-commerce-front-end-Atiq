import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-brand-logo',
  templateUrl: './brand-logo.html',
})
export class BrandLogo {
  @Input() light = false;
  @Input() link = '/home';
}
