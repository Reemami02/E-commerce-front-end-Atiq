import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { IAbout } from '../../../core/model/about.model';
import { AboutService } from '../../../core/service/about.service';
import { Loader } from '../../../shared/components/loader/loader';
import { AboutHero } from '../../components/about-hero/about-hero';
import { AboutStory } from '../../components/about-story/about-story';
import { AboutMissionVision } from '../../components/about-mission-vision/about-mission-vision';
import { AboutFeatures } from '../../components/about-features/about-features';
import { AboutClosing } from '../../components/about-closing/about-closing';

// shown until the admin saves the about page for the first time
const DEFAULT_ABOUT: IAbout = {
  hTitle: 'Style That Speaks For You',
  hDescription:
    "We believe fashion is more than clothing. It's a way to express your personality, confidence and individuality.",
  storyTitle: 'Fashion For Everyone',
  storyImage: '',
  storyParagraphs:
    'Our store was created with a simple idea: to make fashion accessible, stylish and enjoyable for everyone.',
  mTitle: 'Our Mission',
  mDescription:
    'To provide high-quality fashion products with a comfortable and enjoyable shopping experience.',
  vTitle: 'Our Vision',
  vDescription: 'To become a trusted fashion destination where everyone can find their own style.',
  features: [],
  closingTitle: 'Be Yourself. Wear Your Style.',
  closingDescription: 'Discover your favorite pieces and make every outfit a statement.',
};

@Component({
  imports: [Loader, AboutHero, AboutStory, AboutMissionVision, AboutFeatures, AboutClosing],
  selector: 'app-about',
  templateUrl: './about.html',
})
export class About implements OnInit {
  private _cdr = inject(ChangeDetectorRef);
  private _aboutService = inject(AboutService);

  about: IAbout = DEFAULT_ABOUT;
  loading = true;

  ngOnInit(): void {
    this._aboutService.getAbout().subscribe({
      next: (res) => {
        this.about = res.data;
        this.loading = false;
        this._cdr.markForCheck();
      },
      error: () => { this.loading = false; this._cdr.markForCheck(); },
    });
  }
}
