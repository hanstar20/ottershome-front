import { ProgramsPageContainer } from '@/features/programs/components/programs-page-container';
import { getProgramPageData } from '@/features/programs/lib/get-program-page-data';

export const metadata = {
  title: '체험 프로그램',
  description: '수달과 수영, 기본 교감 체험, 예약 안내를 한 번에 확인하는 프로그램 페이지',
};

export default async function ProgramsPage() {
  const pageData = await getProgramPageData();

  return <ProgramsPageContainer page={pageData} />;
}
