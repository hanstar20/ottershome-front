import { CommunityNoticePageContainer } from '@/features/community/components/community-notice-page-container';
import { getCommunityNoticePageData } from '@/features/community/lib/get-community-notice-page-data';

export const metadata = {
  title: '공지사항',
  description: '최신 운영 소식과 중요한 안내를 보여주는 공지사항 페이지',
};

export default async function CommunityNoticePage() {
  const pageData = await getCommunityNoticePageData();

  return <CommunityNoticePageContainer page={pageData} />;
}
