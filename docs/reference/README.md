# Frontend Reference

- `docs/reference/design-tokens.ts`: implementation-ready design tokens for color, typography, spacing, radius, shadow, texture, motion, and layout
- `docs/reference/brand-assets.ts`: implementation-ready brand asset registry with safe areas, fallback colors, and page art direction
- `docs/reference/creator-spotlight.ts`: implementation-ready creator spotlight schema and mock items for the main page
- `docs/reference/main-page-components.ts`: implementation-ready home page component contracts, section order, and suggested file map
- `docs/reference/SCHEMA-핵심데이터.md`: cross-project canonical data schema summary for CMS and code-owned entities

Recommended usage order
1. Read `docs/prd/PRD-이웃집수달.md`
2. Read `docs/prd/PRD-이웃집수달-디자인부록.md`
3. Apply `docs/reference/design-tokens.ts` in theme variables or CSS custom properties
4. Apply `docs/reference/brand-assets.ts` in hero, promo banner, and page art direction logic
5. Apply `docs/reference/creator-spotlight.ts` in the main page creator spotlight section
6. Apply `docs/reference/main-page-components.ts` to split the home page into implementation units
7. Use `docs/reference/SCHEMA-핵심데이터.md` as the single source of truth for field names and ownership before implementation

These files are reference modules for the future frontend project. They are not tied to a framework yet, but they are structured so they can be moved into `src/design/` or `src/lib/brand/` with minimal edits.
