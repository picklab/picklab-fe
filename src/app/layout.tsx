/** @format */

import type { Metadata } from "next";
import { cookies } from "next/headers";

import "./globals.css";
import GNBPC from "@/components/common/GNB/pc/GNB";
import GNBMobile from "@/components/common/GNB/mobile/GNB";
import Footer from "@/components/common/Footer/Footer";
import { Providers } from "@/providers/providers";
import { HOME_DESCRIPTION, HOME_TITLE, SITE_NAME, SITE_URL, pageMetadata } from "@/constants/seo";

// 하위 페이지가 따로 정하지 않으면 홈 메타데이터를 쓴다. canonical은 페이지마다 달라 여기서 정하지 않는다.
export const metadata: Metadata = {
  ...pageMetadata({ title: HOME_TITLE, description: HOME_DESCRIPTION, path: "/" }),
  alternates: undefined,
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
};

export default async function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const isLogin = !!(cookieStore.get("accessToken") || cookieStore.get("refreshToken"));

  return (
    <html lang="ko">
      <body>
        <Providers isLogin={isLogin}>
          <div className="mobile:hidden pc:flex  justify-center">
            <GNBPC isLogin={isLogin} />
          </div>
          <div className="pc:hidden mobile:flex  justify-center">
            <GNBMobile />
          </div>
          {children}
          {modal}
          {/* 전역 푸터 — 모든 화면 노출 (figma 2423-30515 / 2423-30539) */}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
