"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const ROTATING_OFFERS = [
  {
    text: "Residential ISP VPS — Clean Static US/UK/EU IP from ৳2,999/mo",
    cta: "Get Offer!",
    href: "/isp-vps",
  },
  {
    text: "Launch Offer: 10% OFF your first server — Code: LAUNCH10",
    cta: "Get Offer!",
    href: "/hot-deals",
  },
  {
    text: "Survey & QA VPS — Pre-Screened IPQS 0–5 Low-Fraud IP",
    cta: "Get Offer!",
    href: "/survey-vps",
  },
  {
    text: "High-Speed NVMe Cloud VPS — Instant <60s Activation",
    cta: "Get Offer!",
    href: "/cloud-vps",
  },
] as const;

const TOP_UTILITY_LINKS = [
  { label: "Network Status", href: "/status" },
  { label: "About Us", href: "/about" },
  { label: "FAQ", href: "/#faq" },
  { label: "Guides", href: "/blog" },
  { label: "Resellers", href: "/resellers" },
] as const;

export function AnnouncementBar() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ROTATING_OFFERS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = ROTATING_OFFERS[activeIndex];

  return (
    <div
      role="region"
      aria-label="Promotional announcement and quick links"
      className="relative z-50 bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-600 text-white"
    >
      <div className="shell flex min-h-8 items-center justify-between gap-4 py-1 2xl:min-h-9 2xl:py-1.5">
        {/* Left: Rotating Offer + High-Contrast Yellow CTA */}
        <div
          className="flex min-w-0 flex-1 items-center justify-center gap-2.5 lg:justify-start"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <Link
            key={activeIndex}
            href={current.href}
            className="animate-fade-up truncate text-[11.5px] font-medium text-white/95 transition-colors hover:text-white sm:text-xs"
          >
            {current.text}
          </Link>
          <Link
            href={current.href}
            className="shrink-0 rounded-[4px] bg-amber-400 px-2.5 py-0.5 text-[11px] font-extrabold tracking-tight text-slate-950 shadow-2xs transition-all hover:bg-amber-300 active:scale-95"
          >
            {current.cta}
          </Link>
        </div>

        {/* Right: Utility Links with Vertical Dividers */}
        <nav
          aria-label="Utility navigation"
          className="hidden shrink-0 items-center text-[11.5px] font-medium text-white/90 lg:flex"
        >
          {TOP_UTILITY_LINKS.map((item, idx) => (
            <div key={item.href} className="flex items-center">
              {idx > 0 && (
                <span
                  aria-hidden="true"
                  className="mx-2.5 h-3 w-px bg-white/25"
                />
              )}
              <Link
                href={item.href}
                className="whitespace-nowrap transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            </div>
          ))}
        </nav>
      </div>
    </div>
  );
}
