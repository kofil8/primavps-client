"use client";

import type { NavbarUser } from "@/lib/auth/session";
import type { Localized } from "@/lib/i18n";
import { useLanguage } from "@/lib/language";
import {
  ArrowRight,
  ChevronDown,
  Flame,
  Home,
  LayoutGrid,
  MapPin,
  Menu,
  Server,
  ShieldCheck,
  User,
  Wrench,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "../ui/BrandLogo";
import { CountryFlag } from "../ui/CountryFlag";
import {
  BADGE_TONE_CLASSES,
  FLAT_SERVER_LINKS,
  FLAT_TOOL_LINKS,
  NAV_CATEGORIES,
  type MegaMenuItem,
  type NavCategory,
} from "./nav-data";
import { UserMenu } from "./UserMenu";

const AUTH_ROUTES = ["/login", "/register"];
const HIDE_DOCK_ROUTES = ["/login", "/register", "/checkout"];

const NAV_CHROME_COPY: Localized<{
  adminPanel: string;
  resellerPortal: string;
  dashboard: string;
  clientLogin: string;
  deployCta: string;
  goTo: string;
  home: string;
  servers: string;
  tools: string;
  more: string;
  mobileNavLabel: string;
  switchLanguage: string;
  signIn: string;
  toggleMenu: string;
  primaryNavLabel: string;
  hotDeals: string;
  hotDealsBanner: string;
  save10: string;
  ispServersHeading: string;
  freeToolsHeading: string;
  serverLocations: string;
  allServicesTools: string;
  closeMenu: string;
  aboutUs: string;
  contactUs: string;
  network: string;
  guides: string;
}> = {
  en: {
    adminPanel: "Admin Panel",
    resellerPortal: "Reseller Portal",
    dashboard: "Dashboard",
    clientLogin: "Client Login",
    deployCta: "Deploy Clean VPS",
    goTo: "Go to",
    home: "Home",
    servers: "Servers",
    tools: "Tools",
    more: "More",
    mobileNavLabel: "Mobile bottom navigation",
    switchLanguage: "Switch to Bengali",
    signIn: "Sign in",
    toggleMenu: "Toggle navigation menu",
    primaryNavLabel: "Primary navigation",
    hotDeals: "Hot Deals",
    hotDealsBanner: "Hot Deals & Offers",
    save10: "SAVE 10%",
    ispServersHeading: "ISP & VPS Servers",
    freeToolsHeading: "Free Tools",
    serverLocations: "Server Locations",
    allServicesTools: "All services and tools",
    closeMenu: "Close menu",
    aboutUs: "About Us",
    contactUs: "Contact Us",
    network: "Network",
    guides: "Guides",
  },
  bn: {
    adminPanel: "অ্যাডমিন প্যানেল",
    resellerPortal: "রিসেলার পোর্টাল",
    dashboard: "ড্যাশবোর্ড",
    clientLogin: "ক্লায়েন্ট লগইন",
    deployCta: "ক্লিন VPS নিন",
    goTo: "যান",
    home: "হোম",
    servers: "সার্ভার",
    tools: "টুলস",
    more: "আরও",
    mobileNavLabel: "মোবাইল বটম নেভিগেশন",
    switchLanguage: "English-এ সুইচ করুন",
    signIn: "সাইন ইন",
    toggleMenu: "নেভিগেশন মেনু টগল করুন",
    primaryNavLabel: "প্রাইমারি নেভিগেশন",
    hotDeals: "হট ডিল",
    hotDealsBanner: "হট ডিল ও অফার",
    save10: "১০% ছাড়",
    ispServersHeading: "ISP ও VPS সার্ভার",
    freeToolsHeading: "ফ্রি টুলস",
    serverLocations: "সার্ভার লোকেশন",
    allServicesTools: "সব সার্ভিস ও টুলস",
    closeMenu: "মেনু বন্ধ করুন",
    aboutUs: "আমাদের সম্পর্কে",
    contactUs: "যোগাযোগ করুন",
    network: "নেটওয়ার্ক",
    guides: "গাইড",
  },
};

export function Navbar({ user }: { user?: NavbarUser | null }) {
  const pathname = usePathname();
  const { language, setLanguage } = useLanguage();
  const t = NAV_CHROME_COPY[language];
  const [menuState, setMenuState] = useState<{
    pathname: string;
    openMenu: string | null;
    mobileSheetOpen: boolean;
  }>({ pathname, openMenu: null, mobileSheetOpen: false });
  const navRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const isReseller = user?.role === "RESELLER";
  const isAdmin = user?.role === "ADMIN";
  const portalHref = isAdmin
    ? "/admin"
    : isReseller
      ? "/reseller-portal"
      : "/dashboard";
  const portalLabel = isAdmin
    ? t.adminPanel
    : isReseller
      ? t.resellerPortal
      : t.dashboard;

  const openMenu = menuState.pathname === pathname ? menuState.openMenu : null;
  const mobileSheetOpen =
    menuState.pathname === pathname ? menuState.mobileSheetOpen : false;

  const setOpenMenu = (
    next: string | null | ((prev: string | null) => string | null),
  ) => {
    setMenuState((prev) => {
      const currentOpen = prev.pathname === pathname ? prev.openMenu : null;
      const currentSheet =
        prev.pathname === pathname ? prev.mobileSheetOpen : false;
      const resolved = typeof next === "function" ? next(currentOpen) : next;
      return {
        pathname,
        openMenu: resolved,
        mobileSheetOpen: currentSheet,
      };
    });
  };

  const setMobileSheetOpen = (
    next: boolean | ((prev: boolean) => boolean),
  ) => {
    setMenuState((prev) => {
      const currentOpen = prev.pathname === pathname ? prev.openMenu : null;
      const currentSheet =
        prev.pathname === pathname ? prev.mobileSheetOpen : false;
      const resolved = typeof next === "function" ? next(currentSheet) : next;
      return {
        pathname,
        openMenu: currentOpen,
        mobileSheetOpen: resolved,
      };
    });
  };

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleCategoryEnter = (id: string, hasMenu: boolean) => {
    clearCloseTimer();
    setOpenMenu(hasMenu ? id : null);
  };

  const handleCategoryLeave = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 140);
  };

  const isAuthPage = AUTH_ROUTES.some(
    (route) => pathname === route || pathname?.startsWith(`${route}/`),
  );
  const hideMobileDock = HIDE_DOCK_ROUTES.some(
    (route) => pathname === route || pathname?.startsWith(`${route}/`),
  );

  // Close menus on outside click or Escape
  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setMenuState((prev) => ({ ...prev, openMenu: null }));
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuState((prev) => ({
          ...prev,
          openMenu: null,
          mobileSheetOpen: false,
        }));
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      clearCloseTimer();
    };
  }, []);

  // Lock background scroll when mobile drawer is open
  useEffect(() => {
    if (!mobileSheetOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileSheetOpen]);

  const closeAll = () => {
    clearCloseTimer();
    setOpenMenu(null);
    setMobileSheetOpen(false);
  };

  const handleOpenChat = () => {
    closeAll();
    window.dispatchEvent(new CustomEvent("open-chat"));
  };

  const isHomeActive = pathname === "/" && !mobileSheetOpen;
  const isServersActive =
    (pathname?.startsWith("/isp-vps") ||
      pathname?.startsWith("/survey-vps") ||
      pathname?.startsWith("/cloud-vps") ||
      pathname?.startsWith("/resellers") ||
      pathname?.startsWith("/hot-deals")) &&
    !mobileSheetOpen;
  const isToolsActive = Boolean(
    (pathname?.startsWith("/tools") || pathname?.startsWith("/status")) &&
      !mobileSheetOpen,
  );
  const isGuidesActive = Boolean(pathname?.startsWith("/blog"));
  const isSupportActive = Boolean(
    pathname?.startsWith("/contact") || pathname?.startsWith("/about"),
  );

  const isCategoryRouteActive = (id: string) => {
    if (id === "home") return isHomeActive;
    if (id === "servers") return isServersActive;
    if (id === "tools") return isToolsActive;
    if (id === "guides") return isGuidesActive;
    if (id === "support") return isSupportActive;
    return false;
  };

  const getMegaAlignClass = (align?: NavCategory["align"]) => {
    if (align === "right") return "right-0";
    if (align === "center") return "left-1/2 -translate-x-1/2";
    return "left-0";
  };

  const renderMegaItem = (item: MegaMenuItem) => {
    const active = item.href ? pathname === item.href : false;
    const Icon = item.icon;
    const content = (
      <>
        <span
          className={`grid size-10 shrink-0 place-items-center rounded-[8px] transition-all duration-150 ${
            active
              ? "bg-blue-600 text-white shadow-xs shadow-blue-600/20"
              : "bg-blue-50/90 text-blue-600 group-hover:bg-blue-600 group-hover:text-white"
          }`}
        >
          <Icon size={17} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[13.5px] font-semibold text-slate-900 transition-colors group-hover:text-blue-700">
              {item.title[language]}
            </span>
            {item.badge && (
              <span
                className={`rounded-[4px] px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide ${BADGE_TONE_CLASSES[item.badge.tone]}`}
              >
                {item.badge.label[language]}
              </span>
            )}
          </div>
          <span className="mt-0.5 block text-xs leading-snug text-slate-500">
            {item.desc[language]}
          </span>
        </div>
      </>
    );

    const itemClass = `group flex items-start gap-3 rounded-xl p-2.5 transition-colors ${
      active ? "bg-blue-50/70" : "hover:bg-slate-50/90"
    }`;

    if (item.action === "open-chat") {
      return (
        <button
          key={item.title.en}
          type="button"
          role="menuitem"
          onClick={handleOpenChat}
          className={`${itemClass} w-full cursor-pointer text-left`}
        >
          {content}
        </button>
      );
    }

    if (item.external) {
      return (
        <a
          key={item.title.en}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          role="menuitem"
          onClick={closeAll}
          className={itemClass}
        >
          {content}
        </a>
      );
    }

    return (
      <Link
        key={item.title.en}
        href={item.href || "/"}
        role="menuitem"
        onClick={closeAll}
        className={itemClass}
      >
        {content}
      </Link>
    );
  };

  return (
    <>
      {/* ─── STICKY 2-ROW DESKTOP HEADER ─── */}
      <header
        ref={navRef}
        className="sticky top-0 z-50 border-b border-slate-200/70 shadow-[0_1px_12px_rgba(15,23,42,0.04)]"
      >
        {/* TIER 2: Brand & Primary Action Bar (Solid White, scales with viewport) */}
        <div className="bg-white">
          <div className="shell flex h-13 items-center justify-between gap-3 md:h-14 lg:h-[54px] 2xl:h-16 md:gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            aria-label="primavps home"
            className="group flex shrink-0 items-center focus-visible:outline-none"
            onClick={closeAll}
          >
            <BrandLogo theme="light" size="md" />
          </Link>

          {/* Desktop Right Controls (lg+) */}
          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            {/* Trust Badge (borderless soft pill, matching CloudWave) */}
            <Link
              href="/tools/ip-checker"
              onClick={closeAll}
              className="inline-flex items-center gap-1.5 rounded-[6px] bg-slate-100/85 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-200/70 2xl:px-3.5 2xl:py-2"
            >
              <ShieldCheck
                size={15}
                className="shrink-0 text-emerald-600"
                aria-hidden="true"
              />
              <span>IPQS 0–5 Clean</span>
            </Link>

            {/* Outlined Secondary CTA: Hot Deals */}
            <Link
              href="/hot-deals"
              onClick={closeAll}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-[6px] border-[1.5px] border-blue-600 bg-white/90 px-3.5 py-1.5 text-xs font-bold text-blue-600 transition-all hover:bg-blue-50 active:scale-[0.98] 2xl:px-4 2xl:py-2"
            >
              <Flame
                size={14}
                className="shrink-0 fill-red-500 text-red-500"
                aria-hidden="true"
              />
              <span>Hot Deals</span>
            </Link>

            {/* Primary Solid CTA / User Portal */}
            {user ? (
              <div className="flex items-center gap-2">
                <Link
                  href={portalHref}
                  onClick={closeAll}
                  className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-[6px] px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition-all active:scale-[0.98] 2xl:px-4 2xl:py-2 ${
                    isReseller
                      ? "bg-indigo-600 hover:bg-indigo-700"
                      : "bg-blue-600 hover:bg-blue-700"
                  }`}
                >
                  <span>{portalLabel}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
                <UserMenu user={user} />
              </div>
            ) : (
              <Link
                href={pathname === "/login" ? "/isp-vps" : "/login"}
                onClick={closeAll}
                className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-[6px] bg-blue-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm shadow-blue-600/25 transition-all hover:bg-blue-700 active:scale-[0.98] 2xl:px-4 2xl:py-2"
              >
                <User size={14} className="shrink-0" aria-hidden="true" />
                <span>
                  {pathname === "/login" ? "Deploy Server" : "Client Login"}
                </span>
              </Link>
            )}

            {/* Language Selector with Flag (clean borderless trigger) */}
            {!isAuthPage && (
              <div className="relative">
                <button
                  type="button"
                  onClick={() =>
                    setOpenMenu(openMenu === "lang" ? null : "lang")
                  }
                  aria-expanded={openMenu === "lang"}
                  aria-haspopup="menu"
                  aria-label="Select language"
                  className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-[6px] px-2.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100/80"
                >
                  <CountryFlag
                    code={language === "en" ? "us" : "bd"}
                    size={16}
                  />
                  <span>{language === "en" ? "English" : "বাংলা"}</span>
                  <ChevronDown
                    size={12}
                    className={`text-slate-400 transition-transform ${
                      openMenu === "lang" ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openMenu === "lang" && (
                  <div
                    role="menu"
                    className="animate-fade-up absolute top-full right-0 z-50 mt-1.5 w-36 rounded-[8px] border border-slate-200/90 bg-white p-1 shadow-xl shadow-slate-900/10"
                  >
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setLanguage("en");
                        setOpenMenu(null);
                      }}
                      className={`flex w-full cursor-pointer items-center gap-2 rounded-[6px] px-2.5 py-2 text-xs font-semibold transition-colors ${
                        language === "en"
                          ? "bg-blue-50 text-blue-700"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <CountryFlag code="us" size={16} />
                      <span>English</span>
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setLanguage("bn");
                        setOpenMenu(null);
                      }}
                      className={`flex w-full cursor-pointer items-center gap-2 rounded-[6px] px-2.5 py-2 text-xs font-semibold transition-colors ${
                        language === "bn"
                          ? "bg-blue-50 text-blue-700"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <CountryFlag code="bd" size={16} />
                      <span>বাংলা</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile & Tablet Top Right Controls (< lg) */}
          <div className="flex shrink-0 items-center gap-1.5 lg:hidden">
            {!isAuthPage && (
              <button
                type="button"
                onClick={() => setLanguage(language === "en" ? "bn" : "en")}
                className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-[6px] border border-slate-200/90 bg-slate-50/90 px-2.5 py-1.5 text-[11px] font-bold text-slate-700 transition-transform active:scale-95"
                aria-label={t.switchLanguage}
              >
                <CountryFlag
                  code={language === "en" ? "us" : "bd"}
                  size={14}
                />
                <span>{language === "en" ? "EN" : "বাং"}</span>
              </button>
            )}

            {user ? (
              <UserMenu user={user} />
            ) : (
              pathname !== "/login" && (
                <Link
                  href="/login"
                  onClick={closeAll}
                  className="whitespace-nowrap rounded-[6px] border border-slate-200/90 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-800 transition-transform active:scale-95"
                >
                  {t.signIn}
                </Link>
              )
            )}

            <button
              type="button"
              onClick={() => setMobileSheetOpen((prev) => !prev)}
              aria-expanded={mobileSheetOpen}
              aria-label={t.toggleMenu}
              className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-[6px] border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50"
            >
              {mobileSheetOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        </div>

        {/* TIER 3: Dedicated Category Navigation Bar (Glassy Desktop lg+) */}
        <div className="hidden border-t border-slate-200/60 bg-white/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-xl backdrop-saturate-150 lg:block">
          <div className="shell flex h-10 items-center justify-between gap-4 2xl:h-12">
            <nav
              className="flex items-center gap-1 2xl:gap-1.5"
              aria-label={t.primaryNavLabel}
            >
              {NAV_CATEGORIES.map((cat) => {
                const hasMenu = Boolean(cat.columns?.length);
                const isOpen = openMenu === cat.id;
                const isActive = isCategoryRouteActive(cat.id) || isOpen;
                const Icon = cat.icon;

                const tabClasses = `relative flex h-10 2xl:h-12 cursor-pointer items-center gap-2 whitespace-nowrap px-3.5 2xl:px-4 text-[13px] 2xl:text-sm font-semibold transition-colors ${
                  isOpen
                    ? "bg-blue-50/80 text-blue-600"
                    : isActive
                      ? "text-blue-600"
                      : "text-slate-700 hover:bg-slate-50 hover:text-blue-600"
                }`;

                if (!hasMenu && cat.href) {
                  return (
                    <Link
                      key={cat.id}
                      href={cat.href}
                      onMouseEnter={() => handleCategoryEnter(cat.id, false)}
                      onClick={closeAll}
                      aria-current={isActive ? "page" : undefined}
                      className={tabClasses}
                    >
                      <Icon
                        size={15}
                        className={isActive ? "text-blue-600" : "text-blue-500/80"}
                        aria-hidden="true"
                      />
                      <span>{cat.label[language]}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-blue-600"
                        />
                      )}
                    </Link>
                  );
                }

                return (
                  <div
                    key={cat.id}
                    className="relative"
                    onMouseEnter={() => handleCategoryEnter(cat.id, true)}
                    onMouseLeave={handleCategoryLeave}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenMenu(isOpen ? null : cat.id)}
                      aria-expanded={isOpen}
                      aria-haspopup="menu"
                      className={tabClasses}
                    >
                      <Icon
                        size={15}
                        className={
                          isActive ? "text-blue-600" : "text-blue-500/80"
                        }
                        aria-hidden="true"
                      />
                      <span>{cat.label[language]}</span>
                      <ChevronDown
                        size={13}
                        aria-hidden="true"
                        className={`transition-transform duration-200 ${
                          isOpen
                            ? "rotate-180 text-blue-600"
                            : "text-slate-400"
                        }`}
                      />
                      {isOpen && (
                        <>
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-blue-600"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute -bottom-[11px] left-1/2 z-50 size-2.5 -translate-x-1/2 rotate-45 border-t border-l border-slate-200/90 bg-white"
                          />
                        </>
                      )}
                    </button>

                    {/* Multi-Column Mega Menu Dropdown */}
                    {isOpen && cat.columns && (
                      <div
                        role="menu"
                        className={`animate-fade-up absolute top-full z-40 pt-1.5 ${getMegaAlignClass(
                          cat.align,
                        )}`}
                      >
                        <div className="w-[560px] rounded-[12px] border border-slate-200/90 bg-white p-5 shadow-2xl shadow-slate-900/10">
                          <div className="grid grid-cols-2 divide-x divide-slate-100">
                            {cat.columns.map((col, colIdx) => (
                              <div
                                key={col.heading.en}
                                className={colIdx > 0 ? "pl-5" : "pr-5"}
                              >
                                <div className="mb-2.5 border-b border-slate-100 pb-2">
                                  <span className="inline-block border-l-2 border-blue-600 pl-2 text-[11px] font-bold uppercase tracking-wider text-blue-600">
                                    {col.heading[language]}
                                  </span>
                                </div>
                                <div className="space-y-1">
                                  {col.items.map(renderMegaItem)}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Right Highlighted Link: Server Locations */}
            <div className="flex items-center border-l border-slate-200/80 pl-5">
              <Link
                href="/tools/looking-glass"
                onClick={closeAll}
                aria-current={
                  pathname?.startsWith("/tools/looking-glass")
                    ? "page"
                    : undefined
                }
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-[6px] px-2.5 py-1.5 text-[13.5px] font-semibold transition-colors ${
                  pathname?.startsWith("/tools/looking-glass")
                    ? "bg-blue-50 text-blue-700"
                    : "text-blue-600 hover:bg-blue-50/70 hover:text-blue-700"
                }`}
              >
                <MapPin size={15} className="shrink-0" aria-hidden="true" />
                <span>{t.serverLocations}</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* ─── GLASS MENU SHEET (Mobile & Tablet < lg) ─── */}
      {mobileSheetOpen && (
        <div
          className="animate-fade-up fixed inset-0 z-40 bg-slate-900/25 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileSheetOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t.allServicesTools}
            className="fixed inset-x-3 bottom-24 z-50 max-h-[75dvh] overflow-y-auto rounded-3xl border border-white/80 bg-white/95 p-4 shadow-[0_20px_50px_rgba(15,23,42,0.18)] backdrop-blur-2xl md:inset-x-auto md:top-20 md:right-6 md:bottom-auto md:w-[380px]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sheet Header */}
            <div className="flex items-center justify-between border-b border-slate-200/60 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {t.allServicesTools}
              </span>
              <button
                type="button"
                onClick={() => setMobileSheetOpen(false)}
                className="grid size-7 cursor-pointer place-items-center rounded-full bg-slate-200/70 text-slate-700"
                aria-label={t.closeMenu}
              >
                <X size={15} />
              </button>
            </div>

            <div className="mt-3 space-y-4">
              {/* Quick Actions (Login + Hot Deals) */}
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href={user ? portalHref : "/login"}
                  onClick={closeAll}
                  className="flex items-center justify-center gap-1.5 rounded-[6px] bg-blue-600 px-3 py-2 text-xs font-bold text-white"
                >
                  <User size={14} aria-hidden="true" />
                  <span>{user ? portalLabel : t.clientLogin}</span>
                </Link>
                <Link
                  href="/hot-deals"
                  onClick={closeAll}
                  className="flex items-center justify-center gap-1.5 rounded-[6px] border border-blue-600/85 bg-white px-3 py-2 text-xs font-bold text-blue-600"
                >
                  <Flame
                    size={14}
                    className="shrink-0 fill-red-500 text-red-500"
                    aria-hidden="true"
                  />
                  <span>{t.hotDeals}</span>
                </Link>
              </div>

              {/* Hot Deals Banner */}
              <Link
                href="/hot-deals"
                onClick={closeAll}
                className="flex items-center justify-between rounded-2xl border border-rose-200/80 bg-rose-500/10 px-3.5 py-2.5 text-sm font-bold text-rose-700"
              >
                <span className="flex items-center gap-2">
                  <Flame
                    size={16}
                    className="text-rose-600"
                    aria-hidden="true"
                  />
                  {t.hotDealsBanner}
                </span>
                <span className="rounded-full bg-rose-600 px-2 py-0.5 text-[10px] font-extrabold text-white">
                  {t.save10}
                </span>
              </Link>

              {/* ISP & VPS Grid */}
              <div>
                <p className="px-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {t.ispServersHeading}
                </p>
                <div className="mt-1.5 grid grid-cols-1 gap-1.5">
                  {FLAT_SERVER_LINKS.filter(
                    (i) => i.href !== "/hot-deals",
                  ).map((item) => (
                    <Link
                      key={item.title.en}
                      href={item.href || "/"}
                      onClick={closeAll}
                      className="flex items-center gap-3 rounded-2xl border border-slate-200/50 bg-white/80 p-2.5 transition-transform active:scale-[0.99]"
                    >
                      <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-blue-600/10 text-blue-600">
                        <item.icon size={16} aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-slate-900">
                          {item.title[language]}
                        </p>
                        <p className="truncate text-[11px] text-slate-500">
                          {item.desc[language]}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Free Tools */}
              <div>
                <p className="px-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {t.freeToolsHeading}
                </p>
                <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                  {FLAT_TOOL_LINKS.map((item) => (
                    <Link
                      key={item.title.en}
                      href={item.href || "/"}
                      onClick={closeAll}
                      className="flex items-center gap-2 rounded-2xl border border-slate-200/50 bg-white/80 p-2.5 transition-transform active:scale-95"
                    >
                      <item.icon
                        size={15}
                        className="shrink-0 text-blue-600"
                        aria-hidden="true"
                      />
                      <span className="truncate text-[11px] font-semibold text-slate-800">
                        {item.title[language]}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Bottom Quick Links */}
              <div className="flex flex-wrap items-center justify-around gap-y-2 border-t border-slate-200/60 pt-3 text-xs font-semibold text-slate-600">
                <Link href="/about" onClick={closeAll}>
                  {t.aboutUs}
                </Link>
                <span className="text-slate-300">•</span>
                <Link href="/contact" onClick={closeAll}>
                  {t.contactUs}
                </Link>
                <span className="text-slate-300">•</span>
                <Link href="/status" onClick={closeAll}>
                  {t.network}
                </Link>
                <span className="text-slate-300">•</span>
                <Link href="/blog" onClick={closeAll}>
                  {t.guides}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── MOBILE FLOATING BOTTOM DOCK (<768px, Hidden on Auth/Checkout) ─── */}
      {!hideMobileDock && (
        <div className="pointer-events-none fixed inset-x-0 bottom-3 z-50 flex flex-col items-center px-3 pb-[env(safe-area-inset-bottom)] md:hidden">
          <Link
            href={user ? portalHref : "/isp-vps"}
            onClick={closeAll}
            className="pointer-events-auto mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/85 px-3 py-1 text-[11px] font-bold text-slate-800 shadow-[0_8px_24px_rgba(15,23,42,0.12)] backdrop-blur-xl transition-transform active:scale-95"
          >
            <span
              className={`size-1.5 animate-pulse rounded-full ${
                isReseller ? "bg-indigo-600" : "bg-blue-600"
              }`}
            />
            <span>
              {user ? `${t.goTo} ${portalLabel}` : t.deployCta}
            </span>
            <ArrowRight
              size={11}
              className={isReseller ? "text-indigo-600" : "text-blue-600"}
              aria-hidden="true"
            />
          </Link>

          <nav
            aria-label={t.mobileNavLabel}
            className="pointer-events-auto flex w-full max-w-[350px] items-center justify-between rounded-full border border-white/80 bg-white/85 p-1.5 shadow-[0_12px_36px_rgba(15,23,42,0.14)] backdrop-blur-2xl"
          >
            <Link
              href="/"
              onClick={closeAll}
              aria-current={isHomeActive ? "page" : undefined}
              className={`relative flex flex-1 flex-col items-center justify-center gap-0.5 rounded-full py-1.5 text-[10.5px] font-semibold transition-all active:scale-95 ${
                isHomeActive
                  ? "bg-blue-600/12 text-blue-600"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Home size={18} strokeWidth={isHomeActive ? 2.4 : 1.9} />
              <span>{t.home}</span>
            </Link>

            <Link
              href="/isp-vps"
              onClick={closeAll}
              aria-current={isServersActive ? "page" : undefined}
              className={`relative flex flex-1 flex-col items-center justify-center gap-0.5 rounded-full py-1.5 text-[10.5px] font-semibold transition-all active:scale-95 ${
                isServersActive
                  ? "bg-blue-600/12 text-blue-600"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Server size={18} strokeWidth={isServersActive ? 2.4 : 1.9} />
              <span>{t.servers}</span>
            </Link>

            <Link
              href="/tools/ip-checker"
              onClick={closeAll}
              aria-current={isToolsActive ? "page" : undefined}
              className={`relative flex flex-1 flex-col items-center justify-center gap-0.5 rounded-full py-1.5 text-[10.5px] font-semibold transition-all active:scale-95 ${
                isToolsActive
                  ? "bg-blue-600/12 text-blue-600"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Wrench size={18} strokeWidth={isToolsActive ? 2.4 : 1.9} />
              <span>{t.tools}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileSheetOpen(!mobileSheetOpen)}
              aria-expanded={mobileSheetOpen}
              className={`relative flex flex-1 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-full py-1.5 text-[10.5px] font-semibold transition-all active:scale-95 ${
                mobileSheetOpen
                  ? "bg-slate-900 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <LayoutGrid
                size={18}
                strokeWidth={mobileSheetOpen ? 2.4 : 1.9}
              />
              <span>{t.more}</span>
            </button>
          </nav>
        </div>
      )}
    </>
  );
}
