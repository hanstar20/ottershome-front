import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { aboutPageContent } from '@/data/about/about-page-content';

import { mapAboutPageData } from '../lib/map-about-page-data';
import { AboutPageContainer } from './about-page-container';

describe('AboutPageContainer', () => {
  it('헤더, 이야기, 약속, 팀, 돌봄, CTA를 모두 렌더링한다', () => {
    const page = mapAboutPageData({ content: aboutPageContent });

    render(<AboutPageContainer page={page} />);

    expect(screen.getByRole('heading', { name: page.header.title })).toBeInTheDocument();
    expect(screen.getByText(page.story.featuredQuote)).toBeInTheDocument();
    expect(screen.getByText(page.promises.items[0]?.title ?? '')).toBeInTheDocument();
    expect(screen.getByText(page.team.members[0]?.name ?? '')).toBeInTheDocument();
    expect(screen.getAllByText(page.care.items[0]?.title ?? '').length).toBeGreaterThan(0);
    expect(screen.getByRole('link', { name: page.bottomCta.primaryCta.label })).toHaveAttribute(
      'href',
      page.bottomCta.primaryCta.href
    );
  });
});
