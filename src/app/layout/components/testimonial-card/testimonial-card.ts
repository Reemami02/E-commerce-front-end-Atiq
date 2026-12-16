import { Component, Input } from '@angular/core';
import { ITestimonial } from '../../../core/model/testimonial.model';
import { RatingStars } from '../../../shared/components/rating-stars/rating-stars';

@Component({
  imports: [RatingStars],
  selector: 'app-testimonial-card',
  templateUrl: './testimonial-card.html',
})
export class TestimonialCard {
  @Input({ required: true }) testimonial!: ITestimonial;
}
