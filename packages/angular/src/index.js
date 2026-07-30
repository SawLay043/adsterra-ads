import { Component, Input, Output, EventEmitter, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { buildSrcDoc, configureAds, createBannerId, resolveAdConfig } from '@adsterra-ad/core';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
function AdBannerComponent_div_0_span_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 2);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("ngStyle", ctx_r0.labelStyle);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.adLabel);
} }
function AdBannerComponent_div_0_ng_container_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "div", 6)(2, "strong", 7);
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "span", 8);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵattribute("aria-label", ctx_r0.fallbackPlaceholderText + " placeholder");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.fallbackPlaceholderText);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.format);
} }
function AdBannerComponent_div_0_ng_template_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "iframe", 9);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("srcdoc", ctx_r0.rawSrcDoc, i0.ɵɵsanitizeHtml);
} }
function AdBannerComponent_div_0_span_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 2);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("ngStyle", ctx_r0.labelStyle);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.adLabel);
} }
function AdBannerComponent_div_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 2);
    i0.ɵɵtemplate(1, AdBannerComponent_div_0_span_1_Template, 2, 2, "span", 3);
    i0.ɵɵelementStart(2, "div", 4);
    i0.ɵɵtemplate(3, AdBannerComponent_div_0_ng_container_3_Template, 6, 3, "ng-container", 5)(4, AdBannerComponent_div_0_ng_template_4_Template, 1, 1, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(6, AdBannerComponent_div_0_span_6_Template, 2, 2, "span", 3);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const iframeTpl_r2 = i0.ɵɵreference(5);
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵclassMap(ctx_r0.className || "");
    i0.ɵɵproperty("ngStyle", ctx_r0.wrapperStyle);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.showAdLabel && ctx_r0.isTopLabel);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngStyle", ctx_r0.bannerStyle);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.adFailed && ctx_r0.showFallbackPlaceholder)("ngIfElse", iframeTpl_r2);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r0.showAdLabel && ctx_r0.isBottomLabel);
} }
function AdContainerComponent_div_0_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 1)(1, "ad-banner", 2);
    i0.ɵɵlistener("load", function AdContainerComponent_div_0_Template_ad_banner_load_1_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.onBannerLoad()); })("error", function AdContainerComponent_div_0_Template_ad_banner_error_1_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.onBannerError()); });
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵclassMap(ctx_r1.containerClassName || "");
    i0.ɵɵproperty("ngStyle", ctx_r1.containerStyle);
    i0.ɵɵadvance();
    i0.ɵɵproperty("format", ctx_r1.format)("provider", ctx_r1.provider)("className", ctx_r1.className)("adKey", ctx_r1.adKey)("adLabel", ctx_r1.adLabel)("showAdLabel", ctx_r1.showAdLabel)("adLabelPosition", ctx_r1.adLabelPosition)("showFallbackPlaceholder", ctx_r1.showFallbackPlaceholder)("fallbackPlaceholderText", ctx_r1.fallbackPlaceholderText);
} }
export { configureAds };
export class AdBannerComponent {
    constructor(cdr, platformId) {
        this.cdr = cdr;
        this.platformId = platformId;
        this.provider = 'adsterra';
        this.adLabel = 'Advertisement';
        this.showAdLabel = true;
        this.adLabelPosition = 'top-left';
        this.showFallbackPlaceholder = false;
        this.fallbackPlaceholderText = 'Test advertisement';
        this.load = new EventEmitter();
        this.error = new EventEmitter();
        this.bannerId = createBannerId();
        this.adLoaded = false;
        this.adFailed = false;
        this.rawSrcDoc = '';
        this.wrapperStyle = {};
        this.labelStyle = {};
        this.bannerStyle = {};
    }
    get pos() {
        return this.adLabelPosition || 'top-left';
    }
    get isTopLabel() {
        return this.pos.startsWith('top');
    }
    get isBottomLabel() {
        return this.pos.startsWith('bottom');
    }
    ngOnInit() {
        this.updateConfig();
        this.setupMessageListener();
    }
    ngOnChanges(changes) {
        if (changes['format'] || changes['provider'] || changes['adKey'] || changes['adLabelPosition']) {
            this.updateConfig();
        }
    }
    ngOnDestroy() {
        if (isPlatformBrowser(this.platformId) && this.messageHandler) {
            window.removeEventListener('message', this.messageHandler);
        }
    }
    updateConfig() {
        const fmt = this.format || '300x250';
        const prv = this.provider || 'adsterra';
        const config = resolveAdConfig(fmt, this.adKey);
        this.rawSrcDoc = buildSrcDoc({
            format: fmt,
            provider: prv,
            config,
            bannerId: this.bannerId
        });
        const widthVal = typeof config.width === 'number' ? `${config.width}px` : config.width;
        const heightVal = typeof config.height === 'number' ? `${config.height}px` : config.height;
        this.wrapperStyle = {
            display: 'inline-flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            width: widthVal,
            opacity: '1',
            transform: 'scale(1)'
        };
        const position = this.pos;
        this.labelStyle = {
            fontSize: '10px',
            fontWeight: '600',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            opacity: '0.6',
            marginBottom: this.isTopLabel ? '4px' : '0px',
            marginTop: this.isBottomLabel ? '4px' : '0px',
            textAlign: position.endsWith('left')
                ? 'left'
                : position.endsWith('right')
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
    setupMessageListener() {
        if (!isPlatformBrowser(this.platformId))
            return;
        this.messageHandler = (event) => {
            const data = event.data;
            if (!data || data.bannerId !== this.bannerId)
                return;
            if (data.type === 'ad-load-success') {
                this.adLoaded = true;
                this.updateConfig();
                this.load.emit();
                this.cdr.markForCheck();
            }
            else if (data.type === 'ad-load-error') {
                this.adFailed = true;
                this.updateConfig();
                this.error.emit();
                this.cdr.markForCheck();
            }
        };
        window.addEventListener('message', this.messageHandler);
    }
}
AdBannerComponent.ɵfac = function AdBannerComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AdBannerComponent)(i0.ɵɵdirectiveInject(i0.ChangeDetectorRef), i0.ɵɵdirectiveInject(PLATFORM_ID)); };
AdBannerComponent.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: AdBannerComponent, selectors: [["ad-banner"]], inputs: { format: "format", provider: "provider", className: "className", adKey: "adKey", adLabel: "adLabel", showAdLabel: "showAdLabel", adLabelPosition: "adLabelPosition", showFallbackPlaceholder: "showFallbackPlaceholder", fallbackPlaceholderText: "fallbackPlaceholderText" }, outputs: { load: "load", error: "error" }, standalone: true, features: [i0.ɵɵNgOnChangesFeature, i0.ɵɵStandaloneFeature], decls: 1, vars: 1, consts: [["iframeTpl", ""], [3, "class", "ngStyle", 4, "ngIf"], [3, "ngStyle"], [3, "ngStyle", 4, "ngIf"], ["data-testid", "ad-banner", 3, "ngStyle"], [4, "ngIf", "ngIfElse"], ["role", "img", 2, "width", "100%", "height", "100%", "display", "flex", "flex-direction", "column", "align-items", "center", "justify-content", "center", "gap", "6px", "box-sizing", "border-box", "padding", "12px", "border", "1px dashed currentColor", "opacity", "0.7", "background", "transparent", "text-align", "center", "font-family", "system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif"], [2, "font-size", "13px", "line-height", "1.2"], [2, "font-size", "11px", "line-height", "1.2"], ["title", "Advertisement", "width", "100%", "height", "100%", "frameBorder", "0", "scrolling", "no", "sandbox", "allow-scripts allow-forms allow-same-origin allow-popups allow-modals", 2, "display", "block", "width", "100%", "height", "100%", 3, "srcdoc"]], template: function AdBannerComponent_Template(rf, ctx) { if (rf & 1) {
        i0.ɵɵtemplate(0, AdBannerComponent_div_0_Template, 7, 8, "div", 1);
    } if (rf & 2) {
        i0.ɵɵproperty("ngIf", !ctx.adFailed || ctx.showFallbackPlaceholder);
    } }, dependencies: [CommonModule, i1.NgIf, i1.NgStyle], encapsulation: 2 });
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AdBannerComponent, [{
        type: Component,
        args: [{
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
            [srcdoc]="rawSrcDoc"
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
            }]
    }], () => [{ type: i0.ChangeDetectorRef }, { type: undefined, decorators: [{
                type: Inject,
                args: [PLATFORM_ID]
            }] }], { format: [{
            type: Input
        }], provider: [{
            type: Input
        }], className: [{
            type: Input
        }], adKey: [{
            type: Input
        }], adLabel: [{
            type: Input
        }], showAdLabel: [{
            type: Input
        }], adLabelPosition: [{
            type: Input
        }], showFallbackPlaceholder: [{
            type: Input
        }], fallbackPlaceholderText: [{
            type: Input
        }], load: [{
            type: Output
        }], error: [{
            type: Output
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(AdBannerComponent, { className: "AdBannerComponent", filePath: "packages\\angular\\src\\index.ts", lineNumber: 74 }); })();
export class AdContainerComponent {
    constructor(cdr) {
        this.cdr = cdr;
        this.provider = 'adsterra';
        this.adLabel = 'Advertisement';
        this.showAdLabel = true;
        this.adLabelPosition = 'top-left';
        this.showFallbackPlaceholder = false;
        this.fallbackPlaceholderText = 'Test advertisement';
        this.adLoaded = false;
        this.adFailed = false;
    }
    get containerStyle() {
        return {
            opacity: '1',
            transform: 'scale(1)'
        };
    }
    onBannerLoad() {
        this.adLoaded = true;
        this.cdr.markForCheck();
    }
    onBannerError() {
        this.adFailed = true;
        this.cdr.markForCheck();
    }
}
AdContainerComponent.ɵfac = function AdContainerComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AdContainerComponent)(i0.ɵɵdirectiveInject(i0.ChangeDetectorRef)); };
AdContainerComponent.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: AdContainerComponent, selectors: [["ad-container"]], inputs: { format: "format", provider: "provider", className: "className", containerClassName: "containerClassName", adKey: "adKey", adLabel: "adLabel", showAdLabel: "showAdLabel", adLabelPosition: "adLabelPosition", showFallbackPlaceholder: "showFallbackPlaceholder", fallbackPlaceholderText: "fallbackPlaceholderText" }, standalone: true, features: [i0.ɵɵStandaloneFeature], decls: 1, vars: 1, consts: [[3, "class", "ngStyle", 4, "ngIf"], [3, "ngStyle"], [3, "load", "error", "format", "provider", "className", "adKey", "adLabel", "showAdLabel", "adLabelPosition", "showFallbackPlaceholder", "fallbackPlaceholderText"]], template: function AdContainerComponent_Template(rf, ctx) { if (rf & 1) {
        i0.ɵɵtemplate(0, AdContainerComponent_div_0_Template, 2, 12, "div", 0);
    } if (rf & 2) {
        i0.ɵɵproperty("ngIf", !ctx.adFailed || ctx.showFallbackPlaceholder);
    } }, dependencies: [CommonModule, i1.NgIf, i1.NgStyle, AdBannerComponent], encapsulation: 2 });
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AdContainerComponent, [{
        type: Component,
        args: [{
                selector: 'ad-container',
                standalone: true,
                imports: [CommonModule, AdBannerComponent],
                template: `
    <div *ngIf="!adFailed || showFallbackPlaceholder" [class]="containerClassName || ''" [ngStyle]="containerStyle">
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
            }]
    }], () => [{ type: i0.ChangeDetectorRef }], { format: [{
            type: Input
        }], provider: [{
            type: Input
        }], className: [{
            type: Input
        }], containerClassName: [{
            type: Input
        }], adKey: [{
            type: Input
        }], adLabel: [{
            type: Input
        }], showAdLabel: [{
            type: Input
        }], adLabelPosition: [{
            type: Input
        }], showFallbackPlaceholder: [{
            type: Input
        }], fallbackPlaceholderText: [{
            type: Input
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(AdContainerComponent, { className: "AdContainerComponent", filePath: "packages\\angular\\src\\index.ts", lineNumber: 229 }); })();
