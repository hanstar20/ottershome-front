import { SectionHeading } from '@/components/ui/section-heading';

import type { FriendAccountDetailViewModel } from '../types';
import { AccountGalleryLightbox } from './account-gallery-lightbox';

interface AccountGallerySectionProps {
  readonly gallery: FriendAccountDetailViewModel['gallery'];
}

export function AccountGallerySection({ gallery }: AccountGallerySectionProps) {
  return (
    <section className="px-5 py-12 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-wide-max-width)] space-y-8">
        <SectionHeading eyebrow="Gallery" title="이 계정을 가장 잘 설명하는 대표 순간만 큐레이션해 보여줍니다" description="최근순 피드보다, 이 계정의 분위기와 관계성이 잘 보이는 장면 위주로 정리합니다." />
        <AccountGalleryLightbox items={gallery.items} />
      </div>
    </section>
  );
}
