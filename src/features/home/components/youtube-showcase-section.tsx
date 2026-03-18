import { ButtonLink } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/section-heading';

import type { HomePageViewModel } from '../types';

interface YouTubeShowcaseSectionProps {
  readonly section: HomePageViewModel['youtubeShowcase'];
}

export function YouTubeShowcaseSection({ section }: YouTubeShowcaseSectionProps) {
  const [featuredVideo, ...supportingVideos] = section.videos;

  return (
    <section className="px-5 py-16 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-wide-max-width)] space-y-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            description={section.heading.description}
            eyebrow={section.heading.eyebrow}
            title={section.heading.title}
          />
          <ButtonLink external href={section.channelCta.href} variant="secondary">
            {section.channelCta.label}
          </ButtonLink>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <a
            className="group overflow-hidden rounded-[32px] border border-white/70 bg-white/82 shadow-[var(--shadow-card)]"
            href={featuredVideo.href}
            rel="noreferrer noopener"
            target="_blank"
          >
            <div className="relative flex min-h-[20rem] items-end overflow-hidden bg-[linear-gradient(135deg,rgba(42,64,80,0.92),rgba(111,148,166,0.76),rgba(168,219,232,0.72))] p-6">
              <div className="absolute right-6 top-6 flex h-16 w-16 items-center justify-center rounded-full bg-white/16 text-2xl text-white backdrop-blur transition group-hover:scale-105">
                ▶
              </div>
              <div className="rounded-full bg-white/14 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/90 backdrop-blur">
                {featuredVideo.badge}
              </div>
            </div>
            <div className="space-y-3 p-6">
              <h3 className="font-[var(--font-display)] text-3xl leading-tight text-[var(--color-text-primary)]">
                {featuredVideo.title}
              </h3>
              <p className="text-sm leading-7 text-[var(--color-text-secondary)]">{featuredVideo.summary}</p>
            </div>
          </a>

          <div className="grid gap-4">
            {supportingVideos.map((video) => (
              <a
                className="group flex overflow-hidden rounded-[28px] border border-white/70 bg-white/82 shadow-[var(--shadow-card)]"
                href={video.href}
                key={video.id}
                rel="noreferrer noopener"
                target="_blank"
              >
                <div className="flex w-32 shrink-0 items-center justify-center bg-[linear-gradient(135deg,rgba(247,240,184,0.95),rgba(168,219,232,0.85))] p-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-xl text-[var(--color-text-primary)] shadow-[var(--shadow-card)] transition group-hover:scale-105">
                    ▶
                  </div>
                </div>
                <div className="flex-1 space-y-2 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-secondary)]">
                    {video.badge}
                  </p>
                  <h3 className="font-[var(--font-display)] text-2xl text-[var(--color-text-primary)]">
                    {video.title}
                  </h3>
                  <p className="text-sm leading-6 text-[var(--color-text-secondary)]">{video.summary}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
