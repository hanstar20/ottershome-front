import { InfoPageContainer } from '@/features/info/components/info-page-container';
import { getInfoPageData } from '@/features/info/lib/get-info-page-data';

export const metadata = {
  title: '이용 안내',
  description: '운영시간, 요금, 오시는 길, FAQ를 한 번에 확인하는 이용 안내 페이지',
};

export default async function InfoPage() {
  const pageData = await getInfoPageData();

  return <InfoPageContainer page={pageData} />;
}
