export interface ColorTokens {
  readonly surfacePrimary: string;
  readonly surfaceSecondary: string;
  readonly surfaceNeutral: string;
  readonly textureMint: string;
  readonly accentPrimary: string;
  readonly accentSecondary: string;
  readonly textPrimary: string;
  readonly textSecondary: string;
  readonly borderSoft: string;
  readonly shadowTint: string;
}

export interface TypographyPreset {
  readonly fontFamily: string;
  readonly fontWeight: number;
  readonly lineHeight: number;
  readonly letterSpacing: string;
  readonly textTransform?: 'none' | 'uppercase';
}

export interface TypographyTokens {
  readonly displayHero: TypographyPreset;
  readonly displayLabel: TypographyPreset;
  readonly sectionTitle: TypographyPreset;
  readonly bodyReadable: TypographyPreset;
  readonly bodyCompact: TypographyPreset;
  readonly captionSoft: TypographyPreset;
}

export interface RadiusTokens {
  readonly button: string;
  readonly card: string;
  readonly badge: string;
  readonly pill: string;
}

export interface ShadowTokens {
  readonly card: string;
  readonly badge: string;
  readonly floating: string;
}

export interface SpacingTokens {
  readonly xs: string;
  readonly sm: string;
  readonly md: string;
  readonly lg: string;
  readonly xl: string;
  readonly xxl: string;
}

export interface TextureTokens {
  readonly heroWaterOverlay: string;
  readonly softWaterOverlay: string;
  readonly creamBandGradient: string;
}

export interface MotionTokens {
  readonly durationFast: string;
  readonly durationBase: string;
  readonly durationSlow: string;
  readonly easingEmphasis: string;
}

export interface LayoutTokens {
  readonly contentMaxWidth: string;
  readonly wideMaxWidth: string;
  readonly heroSafePaddingDesktop: string;
  readonly heroSafePaddingMobile: string;
}

export interface DesignTokens {
  readonly color: ColorTokens;
  readonly typography: TypographyTokens;
  readonly radius: RadiusTokens;
  readonly shadow: ShadowTokens;
  readonly spacing: SpacingTokens;
  readonly texture: TextureTokens;
  readonly motion: MotionTokens;
  readonly layout: LayoutTokens;
}

export const designTokens: DesignTokens = {
  color: {
    surfacePrimary: '#A8DBE8',
    surfaceSecondary: '#F7F0B8',
    surfaceNeutral: '#FFFDF7',
    textureMint: '#9FD9D4',
    accentPrimary: '#F49AA3',
    accentSecondary: '#6F94A6',
    textPrimary: '#2A4050',
    textSecondary: '#5D6E78',
    borderSoft: 'rgba(255, 253, 247, 0.92)',
    shadowTint: 'rgba(42, 64, 80, 0.18)',
  },
  typography: {
    displayHero: {
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      lineHeight: 1.02,
      letterSpacing: '-0.03em',
    },
    displayLabel: {
      fontFamily: 'var(--font-label)',
      fontWeight: 700,
      lineHeight: 1,
      letterSpacing: '-0.01em',
      textTransform: 'uppercase',
    },
    sectionTitle: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      lineHeight: 1.1,
      letterSpacing: '-0.02em',
    },
    bodyReadable: {
      fontFamily: 'var(--font-body)',
      fontWeight: 400,
      lineHeight: 1.65,
      letterSpacing: '-0.01em',
    },
    bodyCompact: {
      fontFamily: 'var(--font-body)',
      fontWeight: 500,
      lineHeight: 1.45,
      letterSpacing: '-0.01em',
    },
    captionSoft: {
      fontFamily: 'var(--font-body)',
      fontWeight: 500,
      lineHeight: 1.3,
      letterSpacing: '0',
    },
  },
  radius: {
    button: '18px',
    card: '24px',
    badge: '999px',
    pill: '999px',
  },
  shadow: {
    card: '0 16px 40px rgba(42, 64, 80, 0.12)',
    badge: '0 18px 32px rgba(42, 64, 80, 0.18)',
    floating: '0 26px 60px rgba(42, 64, 80, 0.2)',
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    xxl: '3rem',
  },
  texture: {
    heroWaterOverlay:
      'linear-gradient(180deg, rgba(255, 253, 247, 0.04) 0%, rgba(255, 253, 247, 0.16) 100%)',
    softWaterOverlay:
      'linear-gradient(180deg, rgba(168, 219, 232, 0.18) 0%, rgba(159, 217, 212, 0.08) 100%)',
    creamBandGradient:
      'linear-gradient(180deg, #FFFDF7 0%, #F7F0B8 100%)',
  },
  motion: {
    durationFast: '140ms',
    durationBase: '220ms',
    durationSlow: '420ms',
    easingEmphasis: 'cubic-bezier(0.22, 1, 0.36, 1)',
  },
  layout: {
    contentMaxWidth: '1120px',
    wideMaxWidth: '1280px',
    heroSafePaddingDesktop: 'clamp(24px, 4vw, 64px)',
    heroSafePaddingMobile: '20px',
  },
};

export const designTokenCssVariables: Readonly<Record<string, string>> = {
  '--color-surface-primary': designTokens.color.surfacePrimary,
  '--color-surface-secondary': designTokens.color.surfaceSecondary,
  '--color-surface-neutral': designTokens.color.surfaceNeutral,
  '--color-text-primary': designTokens.color.textPrimary,
  '--color-text-secondary': designTokens.color.textSecondary,
  '--color-accent-primary': designTokens.color.accentPrimary,
  '--color-accent-secondary': designTokens.color.accentSecondary,
  '--color-border-soft': designTokens.color.borderSoft,
  '--color-shadow-tint': designTokens.color.shadowTint,
  '--texture-hero-water-overlay': designTokens.texture.heroWaterOverlay,
  '--texture-soft-water-overlay': designTokens.texture.softWaterOverlay,
  '--texture-cream-band-gradient': designTokens.texture.creamBandGradient,
  '--radius-button': designTokens.radius.button,
  '--radius-card': designTokens.radius.card,
  '--radius-badge': designTokens.radius.badge,
  '--shadow-card': designTokens.shadow.card,
  '--shadow-badge': designTokens.shadow.badge,
  '--shadow-floating': designTokens.shadow.floating,
  '--layout-content-max-width': designTokens.layout.contentMaxWidth,
  '--layout-wide-max-width': designTokens.layout.wideMaxWidth,
  '--layout-hero-safe-padding-desktop': designTokens.layout.heroSafePaddingDesktop,
  '--layout-hero-safe-padding-mobile': designTokens.layout.heroSafePaddingMobile,
};
