"use client";

import type { NavbarUser } from "@/lib/auth/session";
import { isFocusedOrPortalRoute } from "@/lib/config/routes";
import { usePathname } from "next/navigation";
import { AnnouncementBar } from "./AnnouncementBar";
import { Navbar } from "./Navbar";

const ENABLE_ANNOUNCEMENT = true;

export function SiteHeader({ user }: { user?: NavbarUser | null }) {
  const pathname = usePathname();
  const hidePublicChrome = isFocusedOrPortalRoute(pathname);

  if (hidePublicChrome) return null;

  return (
    <>
      {ENABLE_ANNOUNCEMENT && <AnnouncementBar />}
      <Navbar user={user} />
    </>
  );
}
