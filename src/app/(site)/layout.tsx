import type { PropsWithChildren } from 'react';

import { SiteShell } from '@/components/layout/site-shell';
import { getLayoutData } from '@/features/layout/lib/get-layout-data';

export default async function SiteLayout({ children }: PropsWithChildren) {
  const layoutData = await getLayoutData();

  return <SiteShell layout={layoutData}>{children}</SiteShell>;
}
