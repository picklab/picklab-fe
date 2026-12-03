import type { Metadata } from 'next';
import { SITE_NAME, pageMetadata } from '@/constants/seo';
import LegalDocument from '../_components/LegalDocument';
import { TERMS_OF_SERVICE } from '@/constants/legal';

export const metadata: Metadata = pageMetadata({
  title: `이용약관 | ${SITE_NAME}`,
  description:
    'PICKLAB 서비스 이용 조건과 절차, 회원과 회사의 권리·의무 및 책임 사항 등 서비스 이용에 필요한 약관을 안내합니다.',
  path: '/terms',
});

export default function TermsPage() {
  return <LegalDocument doc={TERMS_OF_SERVICE} />;
}
