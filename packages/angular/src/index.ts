import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnInit,
  OnDestroy,
  OnChanges,
  SimpleChanges,
  SecurityContext,
  Inject,
  PLATFORM_ID
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import {
  buildSrcDoc,
  configureAds,
  createBannerId,
  getBannerStyle,
  resolveAdConfig,
  type AdFormat,
  type AdProvider,
  type BannerMessage
} from '@adsterra-ad/core';

export { configureAds };

export type AdLabelPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

@Component({
  selector: 'ad-banner',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      *ngIf="!adFailed || showFallbackPlaceholder"
      [class]="className || ''"
      [ngStyle]="wrapperStyle"
    >
      <span *ngIf="showAdLabel && isTopLabel" [ngStyle]="labelStyle">{{ adLabel }}</span>
      <div data-testid="ad-banner" [ngStyle]="bannerStyle">
        <ng-container *ngIf="adFailed && showFallbackPlaceholder; else iframeTpl">
          <div
            role="img"
            [attr.aria-label]="fallbackPlaceholderText + ' placeholder'"
            style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;box-sizing:border-box;padding:12px;border:1px dashed currentColor;opacity:0.7;background:transparent;text-align:center;font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;"
          >
            <strong style="font-size:13px;line-height:1.2;">{{ fallbackPlaceholderText }}</strong>
            <span style="font-size:11px;line-height:1.2;">{{ format }}</span>
          </div>
        </ng-container>
        <ng-template #iframeTpl>
          <iframe
            title="Advertisement"
            [srcdoc]="safeSrcDoc"
            width="100%"
            height="100%"
            frameBorder="0"
            scrolling="no"
            sandbox="allow-scripts allow-forms allow-same-origin allow-popups allow-modals"
            style="display:block;width:100%;height:100%;"
          ></iframe>
        </ng-template>
      </div>
      <span *ngIf="showAdLabel && isBottomLabel" [ngStyle]="labelStyle">{{ adLabel }}</span>
    </div>
  `
})
export class AdBannerComponent implements OnInit, OnDestroy, OnChanges {
  @Input({ required: true }) format!: AdFormat;
  @Input() provider: AdProvider = 'adsterra';
  @Input() className?: string;
  @Input() adKey?: string;
  @Input() adLabel: string = 'Advertisement';
  @Input() showAdLabel: boolean = true;
  @Input() adLabelPosition: AdLabelPosition = 'top-left';
  @Input() showFallbackPlaceholder: boolean = false;
  @Input() fallbackPlaceholderText: string = 'Test advertisement';

  @Output() load = new EventEmitter<void>();
  @Output() error = new EventEmitter<void>();

  bannerId: string = createBannerId();
  adLoaded: boolean = false;
  adFailed: boolean = false;
  safeSrcDoc?: SafeHtml;

  wrapperStyle: Record<string, string> = {};
  labelStyle: Record<string, string> = {};
  bannerStyle: Record<string, string> = {};

  private messageHandler?: (event: MessageEvent<BannerMessage>) => void;

  constructor(
    private sanitizer: DomSanitizer,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  get isTopLabel(): boolean {
    return this.adLabelPosition.startsWith('top');
  }

  get isBottomLabel(): boolean {
    return this.adLabelPosition.startsWith('bottom');
  }

  ngOnInit(): void {
    this.updateConfig();
    this.setupMessageListener();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['format'] || changes['provider'] || changes['adKey'] || changes['adLabelPosition']) {
      this.updateConfig();
    }
  }

  ngOnDestroy(): void {
    if (isPlatformBrowser(this.platformId) && this.messageHandler) {
      window.removeEventListener('message', this.messageHandler);
    }
  }

  private updateConfig(): void {
    const config = resolveAdConfig(this.format, this.adKey);
    const rawSrcDoc = buildSrcDoc({
      format: this.format,
      provider: this.provider,
      config,
      bannerId: this.bannerId
    });

    this.safeSrcDoc = this.sanitizer.bypassSecurityTrustHtml(rawSrcDoc);

    const widthVal = typeof config.width === 'number' ? `${config.width}px` : config.width;
    const heightVal = typeof config.height === 'number' ? `${config.height}px` : config.height;

    const isVisible = this.adLoaded || (this.adFailed && this.showFallbackPlaceholder);

    this.wrapperStyle = {
      display: 'inline-flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      width: widthVal,
      ...(isVisible
        ? { opacity: '1', transform: 'scale(1)' }
        : {
            opacity: '0',
            transform: 'scale(0.95)',
            pointerEvents: 'none',
            position: 'absolute',
            width: '0',
            height: '0',
            overflow: 'hidden'
          })
    };

    this.labelStyle = {
      fontSize: '10px',
      fontWeight: '600',
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      opacity: '0.6',
      marginBottom: this.isTopLabel ? '4px' : '0px',
      marginTop: this.isBottomLabel ? '4px' : '0px',
      textAlign: this.adLabelPosition.endsWith('left')
        ? 'left'
        : this.adLabelPosition.endsWith('right')
        ? 'right'
        : 'center',
      width: '100%'
    };

    this.bannerStyle = {
      width: widthVal,
      height: heightVal,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden'
    };
  }

  private setupMessageListener(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.messageHandler = (event: MessageEvent<BannerMessage>) => {
      const data = event.data;
      if (!data || data.bannerId !== this.bannerId) return;

      if (data.type === 'ad-load-success') {
        this.adLoaded = true;
        this.updateConfig();
        this.load.emit();
      } else if (data.type === 'ad-load-error') {
        this.adFailed = true;
        this.updateConfig();
        this.error.emit();
      }
    };

    window.addEventListener('message', this.messageHandler);
  }
}

@Component({
  selector: 'ad-container',
  standalone: true,
  imports: [CommonModule, AdBannerComponent],
  template: `
    <div [class]="containerClassName || ''" [ngStyle]="containerStyle">
      <ad-banner
        [format]="format"
        [provider]="provider"
        [className]="className"
        [adKey]="adKey"
        [adLabel]="adLabel"
        [showAdLabel]="showAdLabel"
        [adLabelPosition]="adLabelPosition"
        [showFallbackPlaceholder]="showFallbackPlaceholder"
        [fallbackPlaceholderText]="fallbackPlaceholderText"
        (load)="onBannerLoad()"
        (error)="onBannerError()"
      ></ad-banner>
    </div>
  `
})
export class AdContainerComponent {
  @Input({ required: true }) format!: AdFormat;
  @Input() provider: AdProvider = 'adsterra';
  @Input() className?: string;
  @Input() containerClassName?: string;
  @Input() adKey?: string;
  @Input() adLabel: string = 'Advertisement';
  @Input() showAdLabel: boolean = true;
  @Input() adLabelPosition: AdLabelPosition = 'top-left';
  @Input() showFallbackPlaceholder: boolean = false;
  @Input() fallbackPlaceholderText: string = 'Test advertisement';

  adLoaded: boolean = false;
  adFailed: boolean = false;

  get containerStyle(): Record<string, string> {
    const isVisible = this.adLoaded || (this.adFailed && this.showFallbackPlaceholder);
    if (isVisible) return { opacity: '1', transform: 'scale(1)' };
    return {
      opacity: '0',
      transform: 'scale(0.95)',
      pointerEvents: 'none',
      position: 'absolute',
      width: '0',
      height: '0',
      overflow: 'hidden'
    };
  }

  onBannerLoad(): void {
    this.adLoaded = true;
  }

  onBannerError(): void {
    this.adFailed = true;
  }
}
