import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-search-box',
  templateUrl: './search-box.html',
})
export class SearchBox {
  private _router = inject(Router);
  term = new FormControl('', { nonNullable: true });

  search() {
    const name = this.term.value.trim();
    this._router.navigate(['/products-list'], { queryParams: name ? { name } : {} });
  }
}
