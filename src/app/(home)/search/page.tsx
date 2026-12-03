import type { Metadata } from "next";
import SearchEntryPage from "./_components/SearchEntryPage";
import { SITE_NAME, pageMetadata } from "@/constants/seo";

export const metadata: Metadata = pageMetadata({
  title: `검색 | ${SITE_NAME}`,
  description:
    "IT 대외활동, 강연·세미나, 교육, 공모전·해커톤 공고를 키워드로 검색하세요. 인기 키워드와 자동 완성으로 원하는 활동을 빠르게 찾고 직무 태그와 마감 임박순 정렬로 결과를 좁힐 수 있습니다.",
  path: "/search",
});

export default function SearchPage() {
  return <SearchEntryPage />;
}
