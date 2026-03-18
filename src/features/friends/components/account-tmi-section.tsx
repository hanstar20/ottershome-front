import { SectionHeading } from '@/components/ui/section-heading';

import type { FriendAccountDetailViewModel } from '../types';

interface AccountTmiSectionProps {
  readonly tmi: FriendAccountDetailViewModel['tmi'];
}

export function AccountTmiSection({ tmi }: AccountTmiSectionProps) {
  return (
    <section className="px-5 py-12 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-content-max-width)] space-y-8">
        <SectionHeading eyebrow="TMI" title="팬심을 만드는 작은 디테일을 짧고 귀엽게 정리합니다" description="짧은 정보 카드처럼 읽히도록 밀도는 낮추고 캐릭터성은 유지합니다." />
        <div className="grid gap-4 md:grid-cols-2">
          {tmi.items.map((item) => (
            <div className="rounded-[24px] bg-white/92 px-5 py-4 text-sm leading-7 text-[var(--color-text-primary)] shadow-[var(--shadow-card)] ring-1 ring-[color:rgba(42,64,80,0.06)]" key={item}>
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
