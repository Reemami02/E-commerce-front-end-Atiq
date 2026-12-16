import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BrandLogo } from '../components/brand-logo/brand-logo';

@Component({
  imports: [RouterLink, BrandLogo],
  selector: 'app-footer',
  templateUrl: './footer.html',
})
export class Footer {
  currentYear: number = new Date().getFullYear();
}
