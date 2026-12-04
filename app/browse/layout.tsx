import { SessionGuard } from '@/components/SessionGuard';

export default function BrowseLayout({ children }: { children: React.ReactNode }) {
  return <SessionGuard>{children}</SessionGuard>;
}
