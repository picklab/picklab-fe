import type { Metadata } from 'next';

export const SITE_NAME = 'PICKLAB';

// OG·canonical·sitemap의 절대 주소 기준. 도메인을 연결하면 환경 변수로 바꾼다.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://picklab-fe.vercel.app').replace(/\/+$/, '');

const OG_IMAGE = { url: '/og-image.jpg', width: 1200, height: 630, alt: SITE_NAME };

export const HOME_TITLE = `${SITE_NAME} | IT 대외활동을 위한 모든 것`;
export const HOME_DESCRIPTION =
  'IT 대외활동을 위한 모든 것, PICKLAB. 기획·디자인·개발·마케팅·AI 관심 직무에 맞춘 추천 활동과 이번 주 인기 활동, 새로 올라온 대외활동·공모전·교육·세미나를 한눈에 확인하세요.';

/**
 * 검색 노출 페이지의 메타데이터. title은 브랜드까지 포함한 전체 문구를 받는다.
 * openGraph는 상위 설정과 합쳐지지 않고 통째로 덮어써지므로 이미지까지 매번 같이 넣는다.
 */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      type: 'website',
      locale: 'ko_KR',
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

/** 로그인이 필요하거나 개인 화면이라 검색엔진 수집에서 뺄 페이지 */
export const NO_INDEX_METADATA: Metadata = { robots: { index: false, follow: false } };
