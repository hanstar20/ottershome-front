import { notFound } from 'next/navigation';

import { FriendAccountPageContainer } from '@/features/friends/components/friend-account-page-container';
import { getFriendAccountDetailData } from '@/features/friends/lib/get-friend-account-detail-data';

interface FriendAccountPageProps {
  readonly params: Promise<{
    readonly slug: string;
  }>;
}

export async function generateMetadata({ params }: FriendAccountPageProps) {
  const resolvedParams = await params;
  const pageData = await getFriendAccountDetailData(resolvedParams.slug);

  if (!pageData) {
    return {
      title: '동물 친구들',
      description: '존재하지 않는 동물 계정입니다.',
    };
  }

  return {
    title: pageData.profile.name,
    description: pageData.profile.summary,
  };
}

export default async function FriendAccountPage({ params }: FriendAccountPageProps) {
  const resolvedParams = await params;
  const pageData = await getFriendAccountDetailData(resolvedParams.slug);

  if (!pageData) {
    notFound();
  }

  return <FriendAccountPageContainer page={pageData} />;
}
