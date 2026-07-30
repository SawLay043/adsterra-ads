import 'zone.js';
import '@angular/compiler';
import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { AdBannerComponent, AdContainerComponent, configureAds } from '@adsterra-ad/angular';

configureAds({
  '300x250': 'a63df507acd2eab9674d17bcafcb2514',
  '728x90': '608c40ac4f99ec5b1f15de546417ccba'
});

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AdBannerComponent, AdContainerComponent],
  template: `
    <div style="max-width: 800px; margin: 0 auto; display: flex; flex-direction: column; gap: 24px;">
      <h1>Adsterra Ads - Angular Example</h1>
      
      <section>
        <h2>300x250 Ad Banner</h2>
        <ad-banner
          format="300x250"
          adLabel="Sponsored Content"
          [showAdLabel]="true"
          adLabelPosition="top-left"
          [showFallbackPlaceholder]="true"
        ></ad-banner>
      </section>

      <section>
        <h2>728x90 Ad Container</h2>
        <ad-container
          format="728x90"
          [showAdLabel]="false"
          [showFallbackPlaceholder]="true"
        ></ad-container>
      </section>
    </div>
  `
})
export class App {}

bootstrapApplication(App);
