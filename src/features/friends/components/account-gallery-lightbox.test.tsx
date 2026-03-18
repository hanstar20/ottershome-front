import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import type { FriendAccountDetailViewModel } from '../types';
import { AccountGalleryLightbox } from './account-gallery-lightbox';

const items: FriendAccountDetailViewModel['gallery']['items'] = [
  {
    id: 'post-1',
    imageLabel: '수영 타임',
    caption: '입수 직전 들뜬 분위기가 가장 잘 느껴지는 순간',
    tags: ['수달방A', '수영'],
    seasonLabel: 'Spring',
  },
  {
    id: 'post-2',
    imageLabel: '낮잠 코너',
    caption: '낮잠과 장난이 번갈아 나타나는 대표 장면',
    tags: ['수달방A', '낮잠'],
  },
];

describe('AccountGalleryLightbox', () => {
  it('썸네일 클릭 시 라이트박스를 열고 ESC로 닫은 뒤 포커스를 복귀한다', () => {
    render(<AccountGalleryLightbox items={items} />);

    const firstTrigger = screen.getByRole('button', { name: '수영 타임 보기' });

    firstTrigger.focus();
    fireEvent.click(firstTrigger);

    const dialog = screen.getByRole('dialog');

    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByText('입수 직전 들뜬 분위기가 가장 잘 느껴지는 순간')).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(document.activeElement).toBe(firstTrigger);
  });

  it('오버레이 클릭으로도 닫을 수 있다', () => {
    render(<AccountGalleryLightbox items={items} />);

    fireEvent.click(screen.getAllByRole('button', { name: '낮잠 코너 보기' })[0]!);

    expect(screen.getByRole('dialog')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '팝업 닫기' }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
