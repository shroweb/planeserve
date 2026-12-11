import { SiteNav } from "./SiteNav";
import { SiteFooter } from "./SiteFooter";
import { AogMobileBar } from "./AogMobileBar";

export function PublicLayout({
  children,
  aogBar = false,
}: {
  children: React.ReactNode;
  /** Show the call / WhatsApp / request bar at the bottom on phones. */
  aogBar?: boolean;
}) {
  return (
    <div
      className={`flex min-h-screen flex-col bg-background text-foreground ${aogBar ? "pb-16 md:pb-0" : ""}`}
    >
      <SiteNav />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <SiteFooter />
      {aogBar && <AogMobileBar />}
    </div>
  );
}
