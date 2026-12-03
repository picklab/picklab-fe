import type { Metadata } from 'next';
import { SITE_NAME, pageMetadata } from '@/constants/seo';
import LegalDocument from '../_components/LegalDocument';
import { PRIVACY_POLICY } from '@/constants/legal';

export const metadata: Metadata = pageMetadata({
  title: `개인정보처리방침 | ${SITE_NAME}`,
  description:
    'PICKLAB 서비스 이용 시 수집하는 개인정보의 항목, 이용 목적, 보유 기간 및 이용자의 권리 등 개인정보 처리에 관한 사항을 안내합니다.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return <LegalDocument doc={PRIVACY_POLICY} />;
}
