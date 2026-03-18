export type BrandAssetUsageType =
  | 'hero'
  | 'banner'
  | 'section-accent'
  | 'popup';

export type MascotUsageDensity = 'full' | 'partial' | 'micro-accent' | 'none';

export interface SafeArea {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

export interface BrandAsset {
  readonly id: string;
  readonly filePath: string;
  readonly usageType: BrandAssetUsageType;
  readonly directUseAllowed: boolean;
  readonly containsEmbeddedText: boolean;
  readonly desktopSafeArea: SafeArea;
  readonly mobileSafeArea: SafeArea;
  readonly fallbackBackground: string;
  readonly altText: string;
  readonly designNotes: readonly string[];
}

export interface PageArtDirection {
  readonly route: string;
  readonly usesOriginalAsset: boolean;
  readonly heroAssetId?: string;
  readonly backgroundVariant: string;
  readonly mascotUsage: MascotUsageDensity;
  readonly typographyPreset: string;
  readonly ctaStyle: string;
  readonly notes: readonly string[];
}

export const brandAssets: Readonly<Record<string, BrandAsset>> = {
  waterBanner: {
    id: 'brand-water-banner',
    filePath: 'docs/image/Otters_Home_water_banner01.jpg',
    usageType: 'hero',
    directUseAllowed: true,
    containsEmbeddedText: true,
    desktopSafeArea: {
      x: 0.22,
      y: 0.2,
      width: 0.56,
      height: 0.56,
    },
    mobileSafeArea: {
      x: 0.18,
      y: 0.16,
      width: 0.64,
      height: 0.64,
    },
    fallbackBackground: '#A8DBE8',
    altText: 'Otter mascot banner with pool-ripple texture and center badge.',
    designNotes: [
      'Use as the primary hero reference.',
      'Treat embedded lettering as decorative only.',
      'Keep live headline and CTA outside the asset.',
    ],
  },
  yellowBanner: {
    id: 'brand-yellow-banner',
    filePath: 'docs/image/Otters_Home_yellow01.jpg',
    usageType: 'banner',
    directUseAllowed: true,
    containsEmbeddedText: true,
    desktopSafeArea: {
      x: 0.24,
      y: 0.22,
      width: 0.52,
      height: 0.54,
    },
    mobileSafeArea: {
      x: 0.18,
      y: 0.18,
      width: 0.64,
      height: 0.58,
    },
    fallbackBackground: '#F7F0B8',
    altText: 'Otter mascot banner on a butter-cream strip with cafe-label mood.',
    designNotes: [
      'Best for promo bands or section-level hero banners.',
      'Do not use as a full-page reading background.',
      'Pair with sticker-style CTA labels and cream band surfaces.',
    ],
  },
};

export const pageArtDirection: Readonly<Record<string, PageArtDirection>> = {
  home: {
    route: '/',
    usesOriginalAsset: true,
    heroAssetId: brandAssets.waterBanner.id,
    backgroundVariant: 'water-texture-strong',
    mascotUsage: 'full',
    typographyPreset: 'display-hero + body-readable',
    ctaStyle: 'sticker-pill-primary',
    notes: [
      'Use the original banner as hero reference.',
      'Prioritize center badge and mascot visibility on mobile.',
    ],
  },
  programs: {
    route: '/programs',
    usesOriginalAsset: true,
    heroAssetId: brandAssets.yellowBanner.id,
    backgroundVariant: 'cream-band-accent',
    mascotUsage: 'partial',
    typographyPreset: 'display-label + body-readable',
    ctaStyle: 'soft-promo-badge',
    notes: [
      'Use as a promo accent, not as a reading surface.',
      'Blend original asset with live text and CMS-driven pricing.',
    ],
  },
  info: {
    route: '/info',
    usesOriginalAsset: false,
    backgroundVariant: 'clean-neutral',
    mascotUsage: 'micro-accent',
    typographyPreset: 'body-readable',
    ctaStyle: 'utility-button',
    notes: [
      'Keep the page clean and data-first.',
      'Use only soft texture separators or small badge accents.',
    ],
  },
  notices: {
    route: '/community/notice',
    usesOriginalAsset: false,
    backgroundVariant: 'soft-banner-accent',
    mascotUsage: 'partial',
    typographyPreset: 'display-label + body-readable',
    ctaStyle: 'notice-badge',
    notes: [
      'Use derived banner language instead of the full original image.',
      'Preserve text contrast and list readability first.',
    ],
  },
};

export function getBrandAssetById(assetId: string): BrandAsset | undefined {
  return Object.values(brandAssets).find((asset: BrandAsset) => asset.id === assetId);
}
