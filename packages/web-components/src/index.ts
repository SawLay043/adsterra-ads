import {
  buildSrcDoc,
  configureAds,
  createBannerId,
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

export class AdBannerElement extends HTMLElement {
  static get observedAttributes() {
    return [
      'format',
      'provider',
      'ad-key',
      'ad-label',
      'show-ad-label',
      'ad-label-position',
      'show-fallback-placeholder',
      'fallback-placeholder-text'
    ];
  }

  private shadow: ShadowRoot;
  private bannerId: string = createBannerId();
  private adLoaded: boolean = false;
  private adFailed: boolean = false;
  private messageHandler?: (event: MessageEvent<BannerMessage>) => void;

  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
    this.setupMessageListener();
  }

  disconnectedCallback() {
    if (this.messageHandler) {
      window.removeEventListener('message', this.messageHandler);
    }
  }

  attributeChangedCallback() {
    this.render();
  }

  private setupMessageListener() {
    if (typeof window === 'undefined' || this.messageHandler) return;

    this.messageHandler = (event: MessageEvent<BannerMessage>) => {
      const data = event.data;
      if (!data || data.bannerId !== this.bannerId) return;

      if (data.type === 'ad-load-success') {
        this.adLoaded = true;
        this.render();
        this.dispatchEvent(new CustomEvent('ad-load', { bubbles: true, composed: true }));
      } else if (data.type === 'ad-load-error') {
        this.adFailed = true;
        this.render();
        this.dispatchEvent(new CustomEvent('ad-error', { bubbles: true, composed: true, detail: data.reason }));
      }
    };

    window.addEventListener('message', this.messageHandler);
  }

  private render() {
    const format = (this.getAttribute('format') || '300x250') as AdFormat;
    const provider = (this.getAttribute('provider') || 'adsterra') as AdProvider;
    const adKey = this.getAttribute('ad-key') || undefined;
    const adLabel = this.getAttribute('ad-label') ?? 'Advertisement';
    const showAdLabel = this.getAttribute('show-ad-label') !== 'false';
    const adLabelPosition = (this.getAttribute('ad-label-position') || 'top-left') as AdLabelPosition;
    const showFallbackPlaceholder = this.getAttribute('show-fallback-placeholder') === 'true';
    const fallbackPlaceholderText = this.getAttribute('fallback-placeholder-text') || 'Test advertisement';

    if (this.adFailed && !showFallbackPlaceholder) {
      this.shadow.innerHTML = '';
      return;
    }

    const config = resolveAdConfig(format, adKey);
    const srcDoc = buildSrcDoc({
      format,
      provider,
      config,
      bannerId: this.bannerId
    });

    const isVisible = this.adLoaded || (this.adFailed && showFallbackPlaceholder);
    const widthVal = typeof config.width === 'number' ? `${config.width}px` : config.width;
    const heightVal = typeof config.height === 'number' ? `${config.height}px` : config.height;

    const isTopLabel = adLabelPosition.startsWith('top');
    const isBottomLabel = adLabelPosition.startsWith('bottom');
    const labelAlign = adLabelPosition.endsWith('left')
      ? 'left'
      : adLabelPosition.endsWith('right')
      ? 'right'
      : 'center';

    const visibilityCss = isVisible
      ? 'opacity:1; transform:scale(1);'
      : 'opacity:0; transform:scale(0.95); pointer-events:none; position:absolute; width:0; height:0; overflow:hidden;';

    let contentHtml = '';
    if (this.adFailed && showFallbackPlaceholder) {
      contentHtml = `
        <div role="img" aria-label="${fallbackPlaceholderText} placeholder" class="fallback">
          <strong>${fallbackPlaceholderText}</strong>
          <span>${format}</span>
        </div>
      `;
    } else {
      contentHtml = `
        <iframe
          title="Advertisement"
          srcdoc="${this.escapeHtml(srcDoc)}"
          width="100%"
          height="100%"
          frameborder="0"
          scrolling="no"
          sandbox="allow-scripts allow-forms allow-same-origin allow-popups allow-modals"
        ></iframe>
      `;
    }

    this.shadow.innerHTML = `
      <style>
        :host {
          display: inline-block;
        }
        .wrapper {
          display: inline-flex;
          flex-direction: column;
          align-items: flex-start;
          width: ${widthVal};
          transition: opacity 0.2s ease, transform 0.2s ease;
          ${visibilityCss}
        }
        .label {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          opacity: 0.6;
          margin-top: ${isBottomLabel ? '4px' : '0px'};
          margin-bottom: ${isTopLabel ? '4px' : '0px'};
          text-align: ${labelAlign};
          width: 100%;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }
        .banner {
          width: ${widthVal};
          height: ${heightVal};
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        iframe {
          display: block;
          width: 100%;
          height: 100%;
          border: none;
        }
        .fallback {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 6px;
          box-sizing: border-box;
          padding: 12px;
          border: 1px dashed currentColor;
          opacity: 0.7;
          background: transparent;
          text-align: center;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }
        .fallback strong { font-size: 13px; line-height: 1.2; }
        .fallback span { font-size: 11px; line-height: 1.2; }
      </style>
      <div class="wrapper">
        ${showAdLabel && isTopLabel ? `<span class="label">${adLabel}</span>` : ''}
        <div class="banner">${contentHtml}</div>
        ${showAdLabel && isBottomLabel ? `<span class="label">${adLabel}</span>` : ''}
      </div>
    `;
  }

  private escapeHtml(str: string): string {
    return str
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }
}

export class AdContainerElement extends HTMLElement {
  static get observedAttributes() {
    return AdBannerElement.observedAttributes;
  }

  private shadow: ShadowRoot;

  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  private render() {
    const attrs = Array.from(this.attributes)
      .map(attr => `${attr.name}="${attr.value}"`)
      .join(' ');

    this.shadow.innerHTML = `<ad-banner ${attrs}></ad-banner>`;
  }
}

export function registerAdComponents() {
  if (typeof customElements !== 'undefined') {
    if (!customElements.get('ad-banner')) {
      customElements.define('ad-banner', AdBannerElement);
    }
    if (!customElements.get('ad-container')) {
      customElements.define('ad-container', AdContainerElement);
    }
  }
}

// Auto register web components when imported in browser environment
registerAdComponents();
