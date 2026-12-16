import { Component, Input } from '@angular/core';
import { IAboutFeature } from '../../../core/model/about.model';

@Component({
  selector: 'app-about-features',
  templateUrl: './about-features.html',
})
export class AboutFeatures {
  @Input({ required: true }) features!: IAboutFeature[];
}
