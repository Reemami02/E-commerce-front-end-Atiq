import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { BrandLogo } from '../../../shared/components/brand-logo/brand-logo';
import { SearchBox } from '../../components/search-box/search-box';
import { CartLink } from '../../components/cart-link/cart-link';
import { UserMenu } from '../../components/user-menu/user-menu';

@Component({
  imports: [RouterLink, RouterLinkActive, BrandLogo, SearchBox, CartLink, UserMenu],
  selector: 'app-header',
  templateUrl: './header.html',
})
export class Header {
  menuOpen = false;

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }
}
