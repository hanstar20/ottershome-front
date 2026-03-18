import { ButtonLink } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/section-heading';

import type { InfoPageViewModel } from '../types';

interface LocationSectionProps {
  readonly location: InfoPageViewModel['location'];
}

export function LocationSection({ location }: LocationSectionProps) {
  return (
    <section className="px-5 py-16 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-content-max-width)] space-y-8">
        <SectionHeading
          description="지도 임베드가 없어도 주소와 교통 안내, CTA만으로 페이지가 유지되도록 설계합니다."
          eyebrow="Location"
          title="주소와 이동 정보를 한눈에 확인할 수 있는 위치 안내 블록"
        />
        <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex min-h-[18rem] items-center justify-center rounded-[32px] border border-dashed border-[color:rgba(42,64,80,0.12)] bg-[var(--color-surface-neutral)] p-6 text-center text-sm leading-7 text-[var(--color-text-secondary)]">
            {location.mapEmbedUrl ? '지도 임베드 영역' : '지도가 없더라도 주소와 CTA만으로 오시는 길 안내를 유지합니다.'}
          </div>
          <div className="rounded-[32px] bg-white/88 p-6 shadow-[var(--shadow-card)] ring-1 ring-[color:rgba(42,64,80,0.06)]">
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-secondary)]">주소</p>
                <p className="mt-2 text-base font-semibold leading-7 text-[var(--color-text-primary)]">{location.address}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-secondary)]">연락처</p>
                <p className="mt-2 text-base font-semibold leading-7 text-[var(--color-text-primary)]">{location.phone}</p>
              </div>
              <p className="text-sm leading-7 text-[var(--color-text-secondary)]">{location.transportNote}</p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <ButtonLink external={location.primaryCta.external} href={location.primaryCta.href} variant="primary">
                  {location.primaryCta.label}
                </ButtonLink>
                {location.secondaryCta ? (
                  <ButtonLink href={location.secondaryCta.href} variant="secondary">
                    {location.secondaryCta.label}
                  </ButtonLink>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
