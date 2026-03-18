import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { animalAccounts } from '@/data/animals/animal-accounts';

import { mapFriendAccountDetailData } from '../lib/map-friend-account-detail-data';
import { FriendAccountPageContainer } from './friend-account-page-container';

describe('FriendAccountPageContainer', () => {
  it('프로필/멤버/갤러리/TMI를 렌더링한다', () => {
    const account = animalAccounts[0];

    if (!account) {
      throw new Error('animalAccounts seed is required');
    }

    const page = mapFriendAccountDetailData({ account });

    render(<FriendAccountPageContainer page={page} />);

    expect(screen.getByRole('heading', { name: account.name })).toBeInTheDocument();
    expect(screen.getAllByText(account.members[0]?.name ?? '').length).toBeGreaterThan(0);
    expect(screen.getByText(account.gallery[0]?.caption ?? '')).toBeInTheDocument();
    expect(screen.getByText(page.tmi.items[0] ?? '')).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: '다른 친구들 보기' }).length).toBeGreaterThan(0);
  });
});
