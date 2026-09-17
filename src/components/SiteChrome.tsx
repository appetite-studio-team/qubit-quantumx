import { AnnouncementBanner } from "@/components/AnnouncementBanner";
import { SiteMenuBar } from "@/components/SiteMenuBar";

/** Announcement banner (measured at runtime) + menu bar (3.5rem) */
const CHROME_OFFSET = "calc(var(--qx-banner-h, 48px) + 3.5rem)";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AnnouncementBanner />
      <SiteMenuBar />
      <div style={{ paddingTop: CHROME_OFFSET }}>{children}</div>
    </>
  );
}
