import { notFound } from 'next/navigation';

import { CommunityNoticeDetailPageContainer } from '@/features/community/components/community-notice-detail-page-container';
import { getCommunityNoticeDetailData } from '@/features/community/lib/get-community-notice-detail-data';

interface CommunityNoticeDetailPageProps {
  readonly params: Promise<{
    readonly id: string;
  }>;
}

export async function generateMetadata({ params }: CommunityNoticeDetailPageProps) {
  const resolvedParams = await params;
  const pageData = await getCommunityNoticeDetailData(resolvedParams.id);

  if (!pageData) {
    return {
      title: '공지 상세',
      description: '존재하지 않거나 불러올 수 없는 공지입니다.',
    };
  }

  return {
    title: pageData.article.title,
    description: pageData.article.summary ?? '운영 변경과 중요한 안내를 확인하는 공지 상세 페이지',
  };
}

export default async function CommunityNoticeDetailPage({ params }: CommunityNoticeDetailPageProps) {
  const resolvedParams = await params;
  const pageData = await getCommunityNoticeDetailData(resolvedParams.id);

  if (!pageData) {
    notFound();
  }

  return <CommunityNoticeDetailPageContainer page={pageData} />;
}
