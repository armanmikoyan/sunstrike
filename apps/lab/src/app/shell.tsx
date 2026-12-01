"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Sidebar } from "@/components/sidebar";
import { MobileSidebar } from "@/components/sidebar/mobile-sidebar";
import { TopNav } from "@/components/nav";
import type { Notification, SerializedMegaMenu } from "@/components/nav/types";
import type { SiteSidebarEntry } from "@/components/site/types";

export type AppShellProps = {
  children: ReactNode;
  navMenus?: SerializedMegaMenu[];
  sidebar?: SiteSidebarEntry | null;
  balance?: number;
  notifications?: Notification[];
  navSession?: ReactNode;
  sidebarBalance?: ReactNode;
};

export function AppShell({
  children,
  navMenus,
  sidebar,
  balance = 0,
  notifications = [],
  navSession,
  sidebarBalance,
}: AppShellProps) {
  const pathname = usePathname();
  const [sidebarExpanded, setSidebarExpanded] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  if (pathname === "/login") return <>{children}</>;

  return (
    <div className="min-h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-480">
        <Sidebar
          expanded={sidebarExpanded}
          onToggle={() => setSidebarExpanded((value) => !value)}
          config={sidebar}
          balance={balance}
          balanceSlot={sidebarBalance}
        />
        <div className="flex min-w-0 flex-1 flex-col">
          <TopNav
            onOpenMenu={() => setMobileNavOpen(true)}
            menuButtonRef={menuButtonRef}
            menus={navMenus}
            balance={balance}
            notifications={notifications}
            sessionSlot={navSession}
          />
          {children}
        </div>
      </div>
      <MobileSidebar
        open={mobileNavOpen}
        onOpenChange={setMobileNavOpen}
        returnFocusRef={menuButtonRef}
        config={sidebar}
        balance={balance}
        balanceSlot={sidebarBalance}
      />
    </div>
  );
}
