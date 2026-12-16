import { Component, Input } from '@angular/core';
import { imageUrl } from '../../../core/utils/image-url';

@Component({
  selector: 'app-product-gallery',
  templateUrl: './product-gallery.html',
})
export class ProductGallery {
  @Input() image?: string;
  @Input() alt = '';
  get src() {
    return imageUrl(this.image);
  }
}
