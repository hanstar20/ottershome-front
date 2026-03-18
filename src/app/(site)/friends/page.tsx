import { FriendsDirectoryPageContainer } from '@/features/friends/components/friends-directory-page-container';
import { getFriendsDirectoryData } from '@/features/friends/lib/get-friends-directory-data';

export const metadata = {
  title: '동물 친구들',
  description: '수달 방 계정과 다른 동물 친구들을 계정처럼 탐색하는 디렉토리 페이지',
};

export default async function FriendsPage() {
  const pageData = await getFriendsDirectoryData();

  return <FriendsDirectoryPageContainer page={pageData} />;
}
