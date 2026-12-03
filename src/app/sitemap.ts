import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/constants/seo';

// 검색 노출 대상 중 주소가 고정된 페이지. 공고 상세·검색 결과는 목록·검색 화면의 링크로 수집된다.
const STATIC_PATHS = ['/', '/activities', '/seminar', '/education', '/contest', '/search', '/privacy', '/terms'];

export default function sitemap(): MetadataRoute.Sitemap {
  return STATIC_PATHS.map((path) => ({ url: `${SITE_URL}${path}` }));
}
