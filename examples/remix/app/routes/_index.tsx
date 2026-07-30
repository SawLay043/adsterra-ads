import { AdBanner, AdContainer, configureAds } from "@adsterra-ad/react";

configureAds({
  "300x250": "a63df507acd2eab9674d17bcafcb2514",
  "728x90": "608c40ac4f99ec5b1f15de546417ccba",
});

export default function Index() {
  return (
    <div style={{ maxWidth: 800, margin: "0 auto", display: "flex", flexDirection: "column", gap: 24 }}>
      <h1>Adsterra Ads - Remix SSR Example</h1>

      <section>
        <h2>300x250 Ad Banner (SSR Hydration Safe)</h2>
        <AdBanner
          format="300x250"
          adLabel="Sponsored Ad"
          showAdLabel={true}
          adLabelPosition="top-left"
          showFallbackPlaceholder={true}
        />
      </section>

      <section>
        <h2>728x90 Ad Container</h2>
        <AdContainer
          format="728x90"
          showAdLabel={false}
          showFallbackPlaceholder={true}
        />
      </section>
    </div>
  );
}
