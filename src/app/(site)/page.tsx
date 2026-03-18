import { MainPageContainer } from '@/features/home/components/main-page-container';
import { getHomePageData } from '@/features/home/lib/get-home-page-data';

export const metadata = {
  title: '이웃집수달',
  description: '수달 체험, 이용안내, 동물 친구들을 한곳에서 만나는 이웃집수달 메인 페이지',
};

export default async function HomePage() {
  const pageData = await getHomePageData();

  return <MainPageContainer page={pageData} />;
}
