import { Component, Input } from '@angular/core';
import { BrandLogo } from '../brand-logo/brand-logo';

@Component({
  imports: [BrandLogo],
  selector: 'app-auth-card',
  templateUrl: './auth-card.html',
})
export class AuthCard {
  @Input({ required: true }) title!: string;
  @Input() subtitle = '';
}
