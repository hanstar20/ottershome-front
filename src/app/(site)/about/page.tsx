import { AboutPageContainer } from '@/features/about/components/about-page-container';
import { getAboutPageData } from '@/features/about/lib/get-about-page-data';

export const metadata = {
  title: '소개',
  description: '브랜드 철학, 운영자와 사육사의 태도, 돌봄 원칙을 전하는 소개 페이지',
};

export default async function AboutPage() {
  const pageData = await getAboutPageData();

  return <AboutPageContainer page={pageData} />;
}
