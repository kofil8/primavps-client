"use client";

import type { Localized } from "@/lib/i18n";
import { useLanguage } from "@/lib/language";
import Link from "next/link";
import { useEffect, useState } from "react";

const ROTATING_OFFERS: {
  text: Localized<string>;
  cta: Localized<string>;
  href: string;
}[] = [
  {
    text: {
      en: "Residential ISP VPS — Clean Static US/UK/EU IP from ৳2,999/mo",
      bn: "রেসিডেন্সিয়াল ISP VPS — স্ট্যাটিক US/UK/EU ক্লিন IP, শুরু ৳২,৯৯৯/মাস",
    },
    cta: { en: "Get Offer!", bn: "অফার নিন" },
    href: "/isp-vps",
  },
  {
    text: {
      en: "Launch Offer: 10% OFF your first server — Code: LAUNCH10",
      bn: "লঞ্চ অফার: প্রথম সার্ভারে ১০% ছাড় — কোড: LAUNCH10",
    },
    cta: { en: "Get Offer!", bn: "অফার নিন" },
    href: "/hot-deals",
  },
  {
    text: {
      en: "Survey & QA VPS — Pre-Screened IPQS 0–5 Low-Fraud IP",
      bn: "সার্ভে ও QA VPS — প্রি-স্ক্রিনড IPQS ০–৫ লো-ফ্রড IP",
    },
    cta: { en: "Get Offer!", bn: "অফার নিন" },
    href: "/survey-vps",
  },
  {
    text: {
      en: "High-Speed NVMe Cloud VPS — Instant <60s Activation",
      bn: "হাই-স্পিড NVMe Cloud VPS — ৬০ সেকেন্ডে ইনস্ট্যান্ট এক্টিভেশন",
    },
    cta: { en: "Get Offer!", bn: "অফার নিন" },
    href: "/cloud-vps",
  },
];

const TOP_UTILITY_LINKS: { label: Localized<string>; href: string }[] = [
  { label: { en: "Network Status", bn: "নেটওয়ার্ক স্ট্যাটাস" }, href: "/status" },
  { label: { en: "About Us", bn: "আমাদের সম্পর্কে" }, href: "/about" },
  { label: { en: "FAQ", bn: "সাধারণ প্রশ্ন" }, href: "/#faq" },
  { label: { en: "Guides", bn: "গাইড" }, href: "/blog" },
  { label: { en: "Resellers", bn: "রিসেলার" }, href: "/resellers" },
];

const SECTION_COPY: Localized<{
  regionLabel: string;
  utilityNavLabel: string;
}> = {
  en: {
    regionLabel: "Promotional announcement and quick links",
    utilityNavLabel: "Utility navigation",
  },
  bn: {
    regionLabel: "প্রোমোশন ও কুইক লিংক",
    utilityNavLabel: "ইউটিলিটি নেভিগেশন",
  },
};

export function AnnouncementBar() {
  const { language } = useLanguage();
  const t = SECTION_COPY[language];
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
      aria-label={t.regionLabel}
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
            {current.text[language]}
          </Link>
          <Link
            href={current.href}
            className="shrink-0 rounded-[4px] bg-amber-400 px-2.5 py-0.5 text-[11px] font-extrabold tracking-tight text-slate-950 shadow-2xs transition-all hover:bg-amber-300 active:scale-95"
          >
            {current.cta[language]}
          </Link>
        </div>

        {/* Right: Utility Links with Vertical Dividers */}
        <nav
          aria-label={t.utilityNavLabel}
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
                {item.label[language]}
              </Link>
            </div>
          ))}
        </nav>
      </div>
    </div>
  );
}
