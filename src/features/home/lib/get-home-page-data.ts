import { getSiteSettings } from '@/lib/sanity/queries';

import type { HomePageViewModel } from '../types';
import { mapHomePageData } from './map-home-page-data';

export async function getHomePageData(): Promise<HomePageViewModel> {
  const siteSettings = await getSiteSettings();

  return mapHomePageData(siteSettings);
}
