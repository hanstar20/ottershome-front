import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { mapFriendsDirectoryData } from '../lib/map-friends-directory-data';
import { FriendsDirectoryPageContainer } from './friends-directory-page-container';

const pageData = mapFriendsDirectoryData({
  accounts: [
    {
      id: 'otter-room-a',
      slug: 'otter-room-a',
      name: '수달방 A',
      accountType: 'otter-room',
      category: '수달 가족',
      summary: '장난꾸러기 멤버들이 모여 있는 대표 수달방',
      profileImageLabel: 'Room A',
      featuredLabel: '대표 수달방',
      sortOrder: 1,
      highlightTags: ['수영왕'],
      members: [
        {
          id: 'dori',
          name: '도리',
          traits: ['활발함'],
          tmi: '물놀이를 좋아해요',
          imageLabel: '도리',
        },
      ],
      gallery: [
        {
          id: 'post-1',
          imageLabel: '수영 타임',
          caption: '대표 장면',
          tags: ['수영'],
          sortOrder: 1,
          isFeatured: true,
        },
      ],
    },
    {
      id: 'capybara-yard',
      slug: 'capybara-yard',
      name: '카피바라 친구들',
      accountType: 'species-group',
      category: '포근한 친구들',
      summary: '온화한 분위기의 친구들 계정',
      profileImageLabel: 'Capybara',
      sortOrder: 10,
      highlightTags: ['느긋함'],
      members: [],
      gallery: [
        {
          id: 'post-2',
          imageLabel: '낮잠',
          caption: '햇살 낮잠',
          tags: ['낮잠'],
          sortOrder: 1,
          isFeatured: true,
        },
      ],
    },
  ],
});

describe('FriendsDirectoryPageContainer', () => {
  it('수달방 섹션과 다른 동물 섹션을 함께 렌더링한다', () => {
    render(<FriendsDirectoryPageContainer page={pageData} />);

    expect(screen.getByRole('heading', { name: '우리의 동물 친구들' })).toBeInTheDocument();
    expect(screen.getByText('수달방 A')).toBeInTheDocument();
    expect(screen.getByText('카피바라 친구들')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '체험 프로그램 보기' })).toHaveAttribute('href', '/programs');
  });
});
