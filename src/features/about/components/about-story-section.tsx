import { SectionHeading } from '@/components/ui/section-heading';

import type { AboutPageViewModel } from '../types';

interface AboutStorySectionProps {
  readonly story: AboutPageViewModel['story'];
}

export function AboutStorySection({ story }: AboutStorySectionProps) {
  return (
    <section className="px-5 py-16 md:px-6 xl:px-8">
      <div className="mx-auto grid max-w-[var(--layout-wide-max-width)] gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="overflow-hidden rounded-[32px] bg-[linear-gradient(135deg,rgba(247,240,184,0.9),rgba(255,253,247,0.98),rgba(244,154,163,0.12))] p-6 shadow-[var(--shadow-card)]">
          <div className="flex min-h-[24rem] items-end rounded-[28px] bg-white/72 p-6 font-[var(--font-display)] text-4xl text-[var(--color-text-primary)]">
            {story.photoLabel}
          </div>
        </div>
        <div className="space-y-6">
          <SectionHeading eyebrow={story.eyebrow} title={story.title} />
          <div className="space-y-4 text-base leading-8 text-[var(--color-text-secondary)]">
            {story.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <blockquote className="rounded-[28px] border border-[rgba(42,64,80,0.08)] bg-white/88 px-5 py-4 text-lg leading-8 text-[var(--color-text-primary)] shadow-[var(--shadow-card)]">
            {story.featuredQuote}
          </blockquote>
        </div>
      </div>
    </section>
  );
}
