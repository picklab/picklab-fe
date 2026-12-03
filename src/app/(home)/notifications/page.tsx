import type { Metadata } from 'next';
import { NO_INDEX_METADATA } from '@/constants/seo';
import NotificationsPage from './_components/NotificationsPage';

export const metadata: Metadata = {
  ...NO_INDEX_METADATA,
  title: '알림',
};

export default function Page() {
  return <NotificationsPage />;
}
