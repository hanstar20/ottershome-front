import { SectionHeading } from '@/components/ui/section-heading';

import type { FriendsDirectoryViewModel } from '../types';

import { AnimalAccountCard } from './animal-account-card';

interface OtherAnimalAccountsSectionProps {
  readonly accounts: FriendsDirectoryViewModel['otherAnimalAccounts'];
}

export function OtherAnimalAccountsSection({ accounts }: OtherAnimalAccountsSectionProps) {
  return (
    <section className="px-5 py-8 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-wide-max-width)] space-y-8">
        <SectionHeading eyebrow="Other Friends" title="수달 다음에는 다른 친구들을 차분한 그리드로 이어줍니다" description="다른 동물 계정은 더 낮은 위계의 카드 그리드로 정리해 탐색 리듬을 분리합니다." />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {accounts.map((account) => (
            <AnimalAccountCard account={account} key={account.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
