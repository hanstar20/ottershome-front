import { SectionHeading } from '@/components/ui/section-heading';

import type { FriendsDirectoryViewModel } from '../types';

import { AnimalAccountCard } from './animal-account-card';

interface FeaturedOtterRoomsSectionProps {
  readonly accounts: FriendsDirectoryViewModel['featuredOtterRooms'];
}

export function FeaturedOtterRoomsSection({ accounts }: FeaturedOtterRoomsSectionProps) {
  return (
    <section className="px-5 py-16 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-wide-max-width)] space-y-8">
        <SectionHeading eyebrow="Featured Otter Rooms" title="수달 방 계정을 가장 먼저 보여줘 팬덤 중심 동선을 만듭니다" description="수달은 개별 카드보다 사육방 계정 단위로 보이고, 최근 대표 순간 3장을 함께 노출합니다." />
        <div className="grid gap-5 lg:grid-cols-2">
          {accounts.map((account) => (
            <AnimalAccountCard account={account} emphasis="featured" key={account.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
