/** @format */

import MobileActivites from "./_components/MobileActivites";
import PcActivites from "./_components/PcActivites";
import { ACTIVITIES } from "./constants";
import type { ActivityRouteSlug } from "@/lib/activity-data";
import { ACTIVITY_LIST_REQUEST_SIZE } from "@/constants/activityList";
import type { Metadata } from "next";
import { NO_INDEX_METADATA, SITE_NAME, pageMetadata } from "@/constants/seo";

const LIST_SEO: Record<ActivityRouteSlug, { title: string; description: string }> = {
  activities: {
    title: "대외활동",
    description:
      "기획·디자인·개발·마케팅·AI 직무별 IT 대외활동 모집 공고를 확인하세요. 주최기관, 참여대상, 활동분야, 모임지역으로 필터링하고 마감 임박순으로 정렬해 나에게 맞는 대외활동을 찾아보세요.",
  },
  seminar: {
    title: "강연·세미나",
    description:
      "기획·디자인·개발·마케팅·AI 직무별 IT 강연·세미나 일정을 확인하세요. 주최기관, 모임지역, 관련 직무로 필터링하고 마감 임박순으로 정렬해 듣고 싶은 강연을 놓치지 마세요.",
  },
  education: {
    title: "교육",
    description:
      "기획·디자인·개발·마케팅·AI 직무별 IT 교육 프로그램 모집 공고를 비교하세요. 주최기관, 참여대상, 모임지역, 관련 직무로 필터링하고 마감 임박순으로 정렬해 확인할 수 있습니다.",
  },
  contest: {
    title: "공모전·해커톤",
    description:
      "기획·디자인·개발·마케팅·AI 분야 IT 공모전·해커톤 모집 공고를 한곳에서 확인하세요. 주최기관, 참여대상, 관련 직무로 필터링하고 마감 임박순으로 정렬해 도전할 대회를 찾아보세요.",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ activities: string }> }): Promise<Metadata> {
  const { activities } = await params;
  const seo = LIST_SEO[activities as ActivityRouteSlug];
  // 정의되지 않은 주소가 홈 메타데이터를 물려받아 색인되지 않게 한다
  if (!seo) return NO_INDEX_METADATA;
  return pageMetadata({ title: `${seo.title} | ${SITE_NAME}`, description: seo.description, path: `/${activities}` });
}

async function ActivitiesPage({ params }: { params: Promise<{ activities: string }> }) {
  const { activities } = await params;
  const activitySlug = activities as ActivityRouteSlug;
  const activityTitle = ACTIVITIES[activitySlug];

  return (
    <>
      <PcActivites
        activities={activityTitle}
        activitySlug={activitySlug}
        requestSize={ACTIVITY_LIST_REQUEST_SIZE}
      />
      <MobileActivites activitySlug={activitySlug} />
    </>
  );
}

export default ActivitiesPage;
