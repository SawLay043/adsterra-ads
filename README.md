# adsterra-ad

> [!WARNING]
> **This repository is archived and no longer maintained.**
>
> For those of us who can't get into Google's ad network, there are alternatives. But before you jump on any of them, a warning based on my own experience:
>
> **I'd avoid Adsterra.**
> - **Poor ad quality & safety risks:** The ad quality on that network has been poor — a lot of it is low-effort sponsored content, and I've seen it serve aggressive and, in some cases, malicious ad creatives that can put your users' devices at risk. That's not just annoying; it's a real problem for your app's reputation and for app store reviews.
> - **Terrible banner payouts:** Adsterra's banner ads in particular pay next to nothing. Even with steady traffic and impressions, banner CPMs are abysmally low (often fractions of a cent), making them completely not worth the hit to user experience, page performance, and user trust. Most of Adsterra's higher-paying formats rely on intrusive popunders or redirects rather than standard banners.
>
> **What worked better for me:**
> HilltopAds has worked better for me. Their video ads generally pay more, and the ad quality is noticeably better than most non-Google alternatives.
>
> Full disclosure: I do have a referral link if you want to use it (completely optional): https://hilltopads.com/?ref=368618
>
> Hope this helps someone who's been stuck trying to get into Google's ad network.

---

Framework-ready ad components for Adsterra with adapters for **React / Remix / Next.js**, **Vue**, **Svelte**, **Angular**, **Web Components** (SolidJS, Astro, HTMX, Vanilla HTML), and **Flutter** (iOS, Android, Web).

This is a community project. It is not affiliated with, endorsed by, sponsored by, or officially associated with Adsterra.

## Installation

### Web Frameworks (npm)

```bash
# React, Remix, Next.js
npm i @adsterra-ad/react

# Vue 3
npm i @adsterra-ad/vue

# Svelte / SvelteKit
npm i @adsterra-ad/svelte

# Angular
npm i @adsterra-ad/angular

# Web Components (SolidJS, Astro, HTMX, Qwik, Vanilla JS)
npm i @adsterra-ad/web-components
```

### Flutter (pub.dev / local path)

In your Flutter app's `pubspec.yaml`:

```yaml
dependencies:
  flutter_adsterra_ad: ^0.1.4
```

---

## Usage Examples

### 1. React / Remix / Next.js

`@adsterra-ad/react` works out of the box with React, Remix, Next.js App Router & Pages Router (fully SSR hydration safe).

```tsx
import { AdBanner, AdContainer, configureAds } from '@adsterra-ad/react';

configureAds({
  '300x250': 'YOUR_300x250_KEY',
  '728x90': 'YOUR_728x90_KEY'
});

export default function Page() {
  return (
    <>
      <AdBanner
        format="300x250"
        adLabel="Advertisement"
        showAdLabel={true}
        adLabelPosition="top-center"
        showFallbackPlaceholder={process.env.NODE_ENV === 'development'}
      />

      <AdContainer
        format="728x90"
        showAdLabel={false}
      />
    </>
  );
}
```

---

### 2. Angular

Import `AdBannerComponent` and `AdContainerComponent` directly into your Standalone Components or NgModule.

```typescript
import { Component } from '@angular/core';
import { AdBannerComponent, AdContainerComponent, configureAds } from '@adsterra-ad/angular';

configureAds({
  '300x250': 'YOUR_300x250_KEY',
  '728x90': 'YOUR_728x90_KEY'
});

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AdBannerComponent, AdContainerComponent],
  template: `
    <ad-banner
      format="300x250"
      adLabel="Advertisement"
      [showAdLabel]="true"
      adLabelPosition="top-center"
      [showFallbackPlaceholder]="true"
    ></ad-banner>

    <ad-container
      format="728x90"
      [showAdLabel]="false"
    ></ad-container>
  `
})
export class AppComponent {}
```

---

### 3. Web Components (SolidJS, Astro, Qwik, HTMX, Alpine, HTML)

Import `@adsterra-ad/web-components` once at startup to register custom elements `<ad-banner>` and `<ad-container>`.

```html
<script type="module">
  import { configureAds } from 'https://cdn.jsdelivr.net/npm/@adsterra-ad/web-components/+esm';

  configureAds({
    '300x250': 'YOUR_300x250_KEY',
    '728x90': 'YOUR_728x90_KEY'
  });
</script>

<ad-banner
  format="300x250"
  ad-label="Advertisement"
  show-ad-label="true"
  ad-label-position="top-center"
  show-fallback-placeholder="true"
></ad-banner>

<ad-container
  format="728x90"
  show-ad-label="false"
></ad-container>
```

---

### 4. Flutter (Mobile & Web)

```dart
import 'package:flutter/material.dart';
import 'package:flutter_adsterra_ad/flutter_adsterra_ad.dart';

void main() {
  configureAds({
    '300x250': 'YOUR_300x250_KEY',
    '728x90': 'YOUR_728x90_KEY',
  });

  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      home: Scaffold(
        appBar: AppBar(title: const Text('Adsterra Ads in Flutter')),
        body: const Center(
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              AdBanner(
                format: AdFormat.format300x250,
                showAdLabel: true,
                showFallbackPlaceholder: true,
              ),
              SizedBox(height: 20),
              AdContainer(
                format: AdFormat.format728x90,
                showAdLabel: false,
              ),
            ],
          ),
        ),
      ),
    );
  }
}
```

---

### 5. Vue 3

```vue
<script setup lang="ts">
import { AdBanner, AdContainer, configureAds } from '@adsterra-ad/vue';

configureAds({
  '300x250': 'YOUR_300x250_KEY',
  '728x90': 'YOUR_728x90_KEY'
});
</script>

<template>
  <AdBanner
    format="300x250"
    ad-label="Advertisement"
    :show-ad-label="true"
    ad-label-position="top-center"
    :show-fallback-placeholder="true"
  />

  <AdContainer
    format="728x90"
    :show-ad-label="false"
  />
</template>
```

---

### 6. Svelte

```svelte
<script lang="ts">
  import { AdBanner, AdContainer, configureAds } from '@adsterra-ad/svelte';

  configureAds({
    '300x250': 'YOUR_300x250_KEY',
    '728x90': 'YOUR_728x90_KEY'
  });
</script>

<AdBanner
  format="300x250"
  adLabel="Advertisement"
  showAdLabel={true}
  adLabelPosition="top-center"
  showFallbackPlaceholder={true}
/>

<AdContainer
  format="728x90"
  showAdLabel={false}
/>
```

---

## Props / Attributes Matrix

- `format`: `'300x250' | '160x300' | '728x90' | '468x60' | '320x50' | '160x600' | 'native'`
- `provider?`: `'adsterra'`
- `adKey?`: `string` (optional per-component key override)
- `adLabel?`: `string`
- `showAdLabel?`: `boolean`
- `adLabelPosition?`: `'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'`
- `showFallbackPlaceholder?`: `boolean` (shows dummy ad when real ad fails or during dev)
- `fallbackPlaceholderText?`: `string`
- `onLoad?` / `(load)` / `@ad-load`: `() => void`
- `onError?` / `(error)` / `@ad-error`: `() => void`

---

## Monorepo Structure

- `packages/core`: Core config registry, HTML srcdoc generators, message protocols.
- `packages/react`: React / Remix / Next.js adapter.
- `packages/vue`: Vue 3 adapter.
- `packages/svelte`: Svelte adapter.
- `packages/angular`: Angular Standalone components & service.
- `packages/web-components`: Framework-agnostic custom elements (`<ad-banner>`, `<ad-container>`).
- `packages/flutter`: Flutter Dart package (`flutter_adsterra_ad`) for Android, iOS & Web.

---

## Local Development

```bash
npm install
npm run build
npm run typecheck
```

---

## Publish To npm & pub.dev

```bash
npm login
npm run publish:dry-run
npm run publish:all
```
