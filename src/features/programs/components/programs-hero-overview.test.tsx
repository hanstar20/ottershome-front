import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import type { ProgramsPageViewModel } from '../types';
import { ProgramOverviewSection } from './program-overview-section';
import { ProgramsHeroSection } from './programs-hero-section';

const viewModel: ProgramsPageViewModel = {
  hero: {
    eyebrow: 'Otter Swim Program',
    title: '수달과 수영을 가장 먼저 기억하게 만드는 프로모션 히어로',
    description: '강한 첫인상 뒤에 실무 정보가 자연스럽게 이어지도록 설계된 상단 배너입니다.',
    badges: ['100% 예약 중심 운영', '특별 체험 우선 안내'],
    primaryCta: {
      label: '지금 바로 예약하기',
      href: 'https://booking.example.com',
      external: true,
    },
    secondaryCta: {
      label: '이용안내 보기',
      href: '/info',
    },
  },
  overview: {
    cards: [
      {
        id: 'special-program',
        label: '대표 체험',
        title: '수달과 수영',
        description: '특별 체험을 먼저 이해하게 만드는 대표 카드',
        audience: '체험 중심 방문객',
        bookingMode: '사전 예약 필수',
        cta: {
          label: '특별 체험 보기',
          href: '#special-experience',
        },
        emphasis: 'high',
      },
      {
        id: 'basic-program',
        label: '기본 체험',
        title: '입장 및 교감 체험',
        description: '가볍게 방문해도 되는 기본 카드',
        audience: '가족/일반 방문객',
        bookingMode: '운영 정보 확인 권장',
        cta: {
          label: '기본 체험 보기',
          href: '#basic-experience',
        },
        emphasis: 'medium',
      },
    ],
  },
  specialExperience: {
    priceSummary: '추가 비용 별도 안내',
    flowSteps: [],
    infoCards: [],
    primaryCta: {
      label: '지금 바로 예약하기',
      href: 'https://booking.example.com',
      external: true,
    },
  },
  basicExperience: {
    title: '기본 입장 및 교감 체험',
    description: '기본 프로그램 설명',
  },
  comparison: {
    rows: [],
  },
  bookingGuide: {
    steps: [],
    primaryCta: {
      label: '지금 바로 예약하기',
      href: 'https://booking.example.com',
      external: true,
    },
  },
  rules: {
    warnings: [],
    checklist: [],
  },
  faq: {
    items: [],
  },
  bottomCta: {
    title: '마지막 CTA',
    description: '하단 안내',
    primaryCta: {
      label: '네이버 예약 바로가기',
      href: 'https://booking.example.com',
      external: true,
    },
    secondaryCta: {
      label: '이용안내 다시 보기',
      href: '/info',
    },
  },
};

describe('ProgramsHeroSection', () => {
  it('프로그램 히어로의 제목과 CTA를 렌더링한다', () => {
    render(<ProgramsHeroSection hero={viewModel.hero} />);

    expect(
      screen.getByRole('heading', {
        name: '수달과 수영을 가장 먼저 기억하게 만드는 프로모션 히어로',
      })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '지금 바로 예약하기' })).toHaveAttribute(
      'href',
      'https://booking.example.com'
    );
    expect(screen.getByText('100% 예약 중심 운영')).toBeInTheDocument();
  });
});

describe('ProgramOverviewSection', () => {
  it('대표 체험과 기본 체험 카드를 모두 보여준다', () => {
    render(<ProgramOverviewSection overview={viewModel.overview} />);

    expect(screen.getByText('수달과 수영')).toBeInTheDocument();
    expect(screen.getByText('입장 및 교감 체험')).toBeInTheDocument();
    expect(screen.getAllByText('사전 예약 필수').length).toBeGreaterThan(0);
    expect(screen.getByRole('link', { name: '특별 체험 보기' })).toHaveAttribute(
      'href',
      '#special-experience'
    );
  });
});
