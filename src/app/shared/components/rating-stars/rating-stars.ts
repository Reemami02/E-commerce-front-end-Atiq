import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-rating-stars',
  templateUrl: './rating-stars.html',
})
export class RatingStars {
  @Input({ required: true }) rating!: number;
  stars = [1, 2, 3, 4, 5];
}
