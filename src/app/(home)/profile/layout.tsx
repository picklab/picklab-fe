import type { Metadata } from 'next';
import { NO_INDEX_METADATA } from '@/constants/seo';

// 마이페이지 하위는 모두 로그인 사용자 개인 화면이라 검색엔진 수집에서 뺀다
export const metadata: Metadata = NO_INDEX_METADATA;

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  return children;
}
