import { communityMediaItems } from '@/data/community/media-items';
import { getSiteSettings } from '@/lib/sanity/queries';

import type { CommunityMediaPageViewModel } from '../types';
import { mapCommunityMediaData } from './map-community-data';

export async function getCommunityMediaPageData(): Promise<CommunityMediaPageViewModel> {
  const siteSettings = await getSiteSettings();

  return mapCommunityMediaData({
    mediaItems: communityMediaItems,
    siteSettings,
  });
}
