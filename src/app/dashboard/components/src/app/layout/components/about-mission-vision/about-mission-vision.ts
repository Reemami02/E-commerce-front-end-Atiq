import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-about-mission-vision',
  templateUrl: './about-mission-vision.html',
})
export class AboutMissionVision {
  @Input() missionTitle = 'Our mission';
  @Input() missionText = '';
  @Input() visionTitle = 'Our vision';
  @Input() visionText = '';
}
