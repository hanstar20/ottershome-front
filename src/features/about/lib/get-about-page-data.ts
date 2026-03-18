import { aboutPageContent } from '@/data/about/about-page-content';

import type { AboutPageViewModel } from '../types';
import { mapAboutPageData } from './map-about-page-data';

export async function getAboutPageData(): Promise<AboutPageViewModel> {
  return mapAboutPageData({ content: aboutPageContent });
}
