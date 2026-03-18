import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import type { ProgramsPageViewModel } from '../types';
import { SpecialExperienceSection } from './special-experience-section';

const specialExperience: ProgramsPageViewModel['specialExperience'] = {
  priceSummary: '추가 비용 별도 안내',
  flowSteps: [
    '도착 및 간단한 안내',
    '준비 / 주의사항 확인',
    '수달과 친해지기',
    '입수 및 교감 체험',
    '자유 교감 / 포토 타임',
    '마무리 안내',
  ],
  infoCards: [
    {
      title: '포함 안내',
      description: '핵심 동선과 기본 안내가 포함됩니다.',
    },
    {
      title: '준비물',
      description: '예약 후 별도 안내를 기준으로 하되, 페이지에서도 핵심만 먼저 보여줍니다.',
    },
    {
      title: '참가 조건',
      description: '운영 상황에 따라 일부 조건이 조정될 수 있습니다.',
    },
  ],
  primaryCta: {
    label: '지금 바로 예약하기',
    href: 'https://booking.example.com',
    external: true,
  },
};

describe('SpecialExperienceSection', () => {
  it('특별 체험의 플로우와 정보 카드를 모두 렌더링한다', () => {
    render(<SpecialExperienceSection specialExperience={specialExperience} />);

    expect(screen.getByRole('heading', { name: '수달과 수영' })).toBeInTheDocument();
    expect(screen.getByText('추가 비용 별도 안내')).toBeInTheDocument();
    expect(screen.getByText('도착 및 간단한 안내')).toBeInTheDocument();
    expect(screen.getByText('입수 및 교감 체험')).toBeInTheDocument();
    expect(screen.getByText('참가 조건')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '지금 바로 예약하기' })).toHaveAttribute(
      'href',
      'https://booking.example.com'
    );
  });
});
