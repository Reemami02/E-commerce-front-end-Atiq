import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IProduct } from '../../../core/model/product.interface';
import { ITestimonial } from '../../../core/model/testimonial.model';
import { ProductService } from '../../../core/service/product.service';
import { TestimonialService } from '../../../core/service/testimonial.service';
import { PageTitle } from '../../../shared/components/page-title/page-title';
import { Loader } from '../../../shared/components/loader/loader';
import { HeroBanner } from '../../components/hero-banner/hero-banner';
import { CategoryShortcuts } from '../../components/category-shortcuts/category-shortcuts';
import { ListProducts } from '../../components/list-products/list-products';
import { TestimonialCard } from '../../components/testimonial-card/testimonial-card';
import { TestimonialForm } from '../../components/testimonial-form/testimonial-form';

@Component({
  imports: [
    RouterLink,
    PageTitle,
    Loader,
    HeroBanner,
    CategoryShortcuts,
    ListProducts,
    TestimonialCard,
    TestimonialForm,
  ],
  selector: 'app-home',
  templateUrl: './home.html',
})
export class Home implements OnInit {
  private _cdr = inject(ChangeDetectorRef);
  private _productService = inject(ProductService);
  private _testimonialService = inject(TestimonialService);

  products: IProduct[] = [];
  testimonials: ITestimonial[] = [];
  loading = true;

  ngOnInit(): void {
    this._productService.getNewArrivals().subscribe({
      next: (res) => {
        this.products = res.data;
        this.loading = false;
        this._cdr.markForCheck();
      },
      error: () => { this.loading = false; this._cdr.markForCheck(); },
    });

    this._testimonialService.getAccepted().subscribe({
      next: (res) => { this.testimonials = res.data; this._cdr.markForCheck(); },
    });
  }
}
