import { CommunityMediaPageContainer } from '@/features/community/components/community-media-page-container';
import { getCommunityMediaPageData } from '@/features/community/lib/get-community-media-page-data';

export const metadata = {
  title: '미디어 속 이웃집수달',
  description: '외부 미디어와 협업 기록을 아카이브하는 커뮤니티 미디어 페이지',
};

export default async function CommunityMediaPage() {
  const pageData = await getCommunityMediaPageData();

  return <CommunityMediaPageContainer page={pageData} />;
}
