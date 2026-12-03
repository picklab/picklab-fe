/** @format */

import type { Metadata } from "next";
import PcSearchPage from "../_components/PcSearchPage";
import MobileSearchPage from "../_components/MobileSearchPage";
import { BACKEND_URL } from "@/config/backend";
import { NO_INDEX_METADATA, SITE_NAME, pageMetadata } from "@/constants/seo";

type SearchPageProps = { params: Promise<{ search: string }> };

const SEARCH_TYPES = ["EXTRACURRICULAR", "SEMINAR", "EDUCATION", "COMPETITION"] as const;
const SEARCH_PAGE_SIZE = 100;
// 건수를 세느라 페이지 응답이 늦어지지 않도록 이 시간이 지나면 건수 없이 설명을 만든다
const COUNT_TIMEOUT_MS = 3000;

type SearchItem = { recruitment_end_type?: string | null; dday?: number | null };
type SearchPageResponse = { data?: { items?: SearchItem[]; total_pages?: number } };

function decodeKeyword(raw: string) {
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

async function fetchSearchPage(keyword: string, type: string, page: number, signal: AbortSignal): Promise<SearchPageResponse> {
  const query = new URLSearchParams({ keyword, type, page: String(page), size: String(SEARCH_PAGE_SIZE) });
  const response = await fetch(`${BACKEND_URL}/v1/search/activities?${query.toString()}`, { cache: "no-store", signal });
  if (!response.ok) throw new Error(`search ${response.status}`);
  return response.json();
}

/**
 * 화면(useSearchActivities)과 같은 기준으로 건수를 센다: 4개 유형 전체 페이지에서 마감된 공고를 뺀 수.
 * 검색이 실패하면 null을 돌려 건수 없이 설명을 만든다.
 */
async function countSearchResults(keyword: string): Promise<number | null> {
  try {
    const signal = AbortSignal.timeout(COUNT_TIMEOUT_MS);
    const counts = await Promise.all(
      SEARCH_TYPES.map(async (type) => {
        const first = await fetchSearchPage(keyword, type, 1, signal);
        const totalPages = first.data?.total_pages ?? 1;
        const rest = await Promise.all(
          Array.from({ length: Math.max(totalPages - 1, 0) }, (_, index) => fetchSearchPage(keyword, type, index + 2, signal)),
        );
        return [first, ...rest]
          .flatMap((page) => page.data?.items ?? [])
          .filter((item) => !(item.recruitment_end_type === "FIXED" && typeof item.dday === "number" && item.dday < 0))
          .length;
      }),
    );
    return counts.reduce((sum, count) => sum + count, 0);
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: SearchPageProps): Promise<Metadata> {
  const { search } = await params;
  const keyword = decodeKeyword(search).trim();
  if (!keyword) return NO_INDEX_METADATA;
  const count = await countSearchResults(keyword);
  const countText = count === null ? "" : ` ${count}건`;

  return pageMetadata({
    title: `${keyword} | 검색 | ${SITE_NAME}`,
    description: `'${keyword}' 관련 IT 대외활동, 강연·세미나, 교육, 공모전·해커톤 공고${countText}. 활동 유형별 결과를 확인하고 직무 태그 필터와 마감 임박순 정렬로 나에게 맞는 활동을 찾아보세요.`,
    path: `/search/${encodeURIComponent(keyword)}`,
  });
}

export default async function SearchPage({ params }: SearchPageProps) {
  const { search } = await params;
  return (
    <>
      <PcSearchPage search={search} />
      <MobileSearchPage search={search} />
    </>
  );
}
