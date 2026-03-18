import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import type { ProgramsPageViewModel } from '../types';
import { BasicExperienceSection } from './basic-experience-section';
import { BookingGuideSection } from './booking-guide-section';
import { ProgramComparisonSection } from './program-comparison-section';
import { ProgramFaqSection } from './program-faq-section';
import { ProgramRulesSection } from './program-rules-section';

const basicExperience: ProgramsPageViewModel['basicExperience'] = {
  title: '기본 입장 및 교감 체험',
  description: '과도한 프로모션보다 정보형 카드 중심으로 정리된 기본 프로그램입니다.',
};

const comparison: ProgramsPageViewModel['comparison'] = {
  rows: [
    {
      label: '예약 필요 여부',
      special: '사전 예약 중심',
      basic: '운영 정보 확인 권장',
    },
    {
      label: '추천 대상',
      special: '특별 체험 중심 방문객',
      basic: '가족 / 일반 방문객',
    },
  ],
};

const bookingGuide: ProgramsPageViewModel['bookingGuide'] = {
  steps: ['날짜와 시간 선택', '인원 및 옵션 확인', '결제 진행', '예약 완료 후 방문 준비'],
  primaryCta: {
    label: '지금 바로 예약하기',
    href: 'https://booking.example.com',
    external: true,
  },
  secondaryCta: {
    label: '전화 문의하기',
    href: 'tel:01012345678',
  },
};

const rules: ProgramsPageViewModel['rules'] = {
  warnings: ['건강과 안전 관련 안내는 방문 전 다시 확인해주세요.'],
  checklist: ['준비물 확인', '예약 시간 재확인', '운영 공지 확인'],
};

const faq: ProgramsPageViewModel['faq'] = {
  items: [
    {
      id: 'faq-1',
      question: '비가 와도 운영하나요?',
      answer: '운영 상황에 따라 일부 체험 방식이 조정될 수 있습니다.',
    },
  ],
};

describe('program detail sections', () => {
  it('기본 체험과 비교 섹션을 렌더링한다', () => {
    render(
      <>
        <BasicExperienceSection basicExperience={basicExperience} />
        <ProgramComparisonSection comparison={comparison} />
      </>
    );

    expect(screen.getByRole('heading', { name: '기본 입장 및 교감 체험' })).toBeInTheDocument();
    expect(screen.getByText('예약 필요 여부')).toBeInTheDocument();
    expect(screen.getByText('사전 예약 중심')).toBeInTheDocument();
  });

  it('예약 가이드와 주의사항을 렌더링한다', () => {
    render(
      <>
        <BookingGuideSection bookingGuide={bookingGuide} />
        <ProgramRulesSection rules={rules} />
      </>
    );

    expect(screen.getByText('날짜와 시간 선택')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '지금 바로 예약하기' })).toHaveAttribute(
      'href',
      'https://booking.example.com'
    );
    expect(screen.getByText('건강과 안전 관련 안내는 방문 전 다시 확인해주세요.')).toBeInTheDocument();
    expect(screen.getByText('준비물 확인')).toBeInTheDocument();
  });

  it('FAQ 아코디언을 열고 닫을 수 있다', () => {
    render(<ProgramFaqSection faq={faq} />);

    const trigger = screen.getByRole('button', { name: '비가 와도 운영하나요?' });

    expect(screen.queryByText('운영 상황에 따라 일부 체험 방식이 조정될 수 있습니다.')).not.toBeInTheDocument();

    fireEvent.click(trigger);

    expect(screen.getByText('운영 상황에 따라 일부 체험 방식이 조정될 수 있습니다.')).toBeInTheDocument();
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
  });
});
