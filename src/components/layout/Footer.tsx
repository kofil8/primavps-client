"use client";

import {
  BkashLogo,
  NagadLogo,
  RocketLogo,
  SslcommerzLogo,
  VisaLogo,
} from "@/components/ui/PaymentLogos";
import { COMPANY_INFO } from "@/lib/config/company";
import type { Localized } from "@/lib/i18n";
import { useLanguage } from "@/lib/language";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { BrandLogo } from "../ui/BrandLogo";
import { isFocusedOrPortalRoute } from "@/lib/config/routes";

const FOOTER_COLUMNS: {
  title: Localized<string>;
  links: { href: string; label: Localized<string> }[];
}[] = [
  {
    title: { en: "Servers & Plans", bn: "সার্ভার ও প্ল্যান" },
    links: [
      {
        href: "/isp-vps",
        label: { en: "Dedicated ISP VPS", bn: "ডেডিকেটেড ISP VPS" },
      },
      {
        href: "/cloud-vps",
        label: { en: "High-Speed Cloud VPS", bn: "হাই-স্পিড Cloud VPS" },
      },
      {
        href: "/hot-deals",
        label: { en: "Hot Deals & Offers", bn: "হট ডিল ও অফার" },
      },
      {
        href: "/resellers",
        label: { en: "Reseller Program", bn: "রিসেলার প্রোগ্রাম" },
      },
      { href: "/login", label: { en: "Client Area Login", bn: "ক্লায়েন্ট এরিয়া লগইন" } },
    ],
  },
  {
    title: { en: "Locations", bn: "লোকেশন" },
    links: [
      {
        href: "/isp-vps?country=us",
        label: { en: "United States (AT&T / Comcast)", bn: "যুক্তরাষ্ট্র (AT&T / Comcast)" },
      },
      {
        href: "/isp-vps?country=uk",
        label: { en: "United Kingdom (BT / Virgin)", bn: "যুক্তরাজ্য (BT / Virgin)" },
      },
      {
        href: "/isp-vps?country=de",
        label: { en: "Germany (Telekom)", bn: "জার্মানি (Telekom)" },
      },
      {
        href: "/isp-vps?country=fr",
        label: { en: "France (Orange / Free)", bn: "ফ্রান্স (Orange / Free)" },
      },
      {
        href: "/status",
        label: { en: "Network Status (99.98%)", bn: "নেটওয়ার্ক স্ট্যাটাস (৯৯.৯৮%)" },
      },
    ],
  },
  {
    title: { en: "Free Tools", bn: "ফ্রি টুলস" },
    links: [
      {
        href: "/tools/ip-checker",
        label: { en: "IP Risk Checker", bn: "IP রিস্ক চেকার" },
      },
      {
        href: "/tools/webrtc-test",
        label: { en: "WebRTC Leak Test", bn: "WebRTC লিক টেস্ট" },
      },
      {
        href: "/tools/looking-glass",
        label: { en: "Looking Glass Ping", bn: "লুকিং গ্লাস পিং" },
      },
      {
        href: "/blog",
        label: { en: "Guides & Tutorials", bn: "গাইড ও টিউটোরিয়াল" },
      },
    ],
  },
  {
    title: { en: "Company", bn: "কোম্পানি" },
    links: [
      { href: "/about", label: { en: "About Us", bn: "আমাদের সম্পর্কে" } },
      {
        href: "/contact",
        label: { en: "Contact Support", bn: "সাপোর্টে যোগাযোগ" },
      },
      { href: "/terms", label: { en: "Terms & Conditions", bn: "শর্তাবলী" } },
      {
        href: "/privacy-policy",
        label: { en: "Privacy Policy", bn: "প্রাইভেসি পলিসি" },
      },
      {
        href: "/refund-policy",
        label: { en: "Refund & Return Policy", bn: "রিফান্ড ও রিটার্ন পলিসি" },
      },
      {
        href: "/terms#aup",
        label: { en: "Report Abuse / AUP", bn: "অ্যাবিউজ রিপোর্ট / AUP" },
      },
    ],
  },
];

const SOCIAL_LINKS = [
  {
    href: "https://facebook.com/primavps",
    label: "primavps on Facebook",
    icon: FaFacebookF,
    size: 14,
    brandClass: "bg-[#1877F2] text-white hover:bg-[#166FE5]",
  },
  {
    href: "https://x.com/primavps",
    label: "primavps on X",
    icon: FaXTwitter,
    size: 14,
    brandClass: "bg-black text-white ring-1 ring-white/20 hover:bg-neutral-900",
  },
  {
    href: "https://linkedin.com/company/primavps",
    label: "primavps on LinkedIn",
    icon: FaLinkedinIn,
    size: 14,
    brandClass: "bg-[#0A66C2] text-white hover:bg-[#0958A8]",
  },
  {
    href: "https://youtube.com/@primavps",
    label: "primavps on YouTube",
    icon: FaYoutube,
    size: 15,
    brandClass: "bg-[#FF0000] text-white hover:bg-[#E60000]",
  },
] as const;

const PAYMENT_BADGES = [
  { title: "bKash", node: <BkashLogo className="h-3.5 w-auto" /> },
  { title: "Nagad", node: <NagadLogo className="h-3.5 w-auto" /> },
  { title: "DBBL Rocket", node: <RocketLogo className="h-3.5 w-auto" /> },
  { title: "Visa & Mastercard", node: <VisaLogo className="h-3.5 w-auto" /> },
  {
    title: "SSLCOMMERZ Secured",
    node: <SslcommerzLogo className="h-3.5 w-auto" />,
  },
];

const SECTION_COPY: Localized<{
  ctaHeading: string;
  ctaBody: string;
  ctaPrimary: string;
  ctaWhatsapp: string;
  brandBlurb: string;
  legalLinks: { href: string; label: string }[];
  credentialsLabel: string;
  tradeLicense: string;
  dbid: string;
  copyrightTail: string;
}> = {
  en: {
    ctaHeading: "Ready to start with a clean Residential ISP VPS?",
    ctaBody:
      "Pay with bKash or Nagad — your dedicated Windows 11 RDP is ready in 90 seconds.",
    ctaPrimary: "View plans",
    ctaWhatsapp: "WhatsApp support",
    brandBlurb:
      "Dedicated US, UK, DE & FR static residential ISP and high-speed cloud servers. Instant delivery with local bKash, Nagad & card payments.",
    legalLinks: [
      { href: "/terms", label: "Terms" },
      { href: "/privacy-policy", label: "Privacy" },
      { href: "/refund-policy", label: "Refund Policy" },
      { href: "/terms#aup", label: "AUP" },
    ],
    credentialsLabel: "Verified Registered Business (Bangladesh)",
    tradeLicense: "Trade License",
    dbid: "DBID",
    copyrightTail: "All rights reserved.",
  },
  bn: {
    ctaHeading: "ক্লিন রেসিডেন্সিয়াল ISP VPS নিয়ে কাজ শুরু করতে প্রস্তুত?",
    ctaBody:
      "বিকাশ বা নগদে পেমেন্ট করুন—৯০ সেকেন্ডেই আপনার ডেডিকেটেড Windows 11 RDP রেডি।",
    ctaPrimary: "প্ল্যান দেখুন",
    ctaWhatsapp: "WhatsApp সাপোর্ট",
    brandBlurb:
      "US, UK, DE ও FR-এর ডেডিকেটেড স্ট্যাটিক রেসিডেন্সিয়াল ISP এবং হাই-স্পিড ক্লাউড সার্ভার। বিকাশ, নগদ ও কার্ড পেমেন্টে ইনস্ট্যান্ট ডেলিভারি।",
    legalLinks: [
      { href: "/terms", label: "শর্তাবলী" },
      { href: "/privacy-policy", label: "প্রাইভেসি" },
      { href: "/refund-policy", label: "রিফান্ড পলিসি" },
      { href: "/terms#aup", label: "AUP" },
    ],
    credentialsLabel: "ভেরিফাইড নিবন্ধিত ব্যবসা (বাংলাদেশ)",
    tradeLicense: "ট্রেড লাইসেন্স",
    dbid: "DBID",
    copyrightTail: "সর্বস্বত্ব সংরক্ষিত।",
  },
};

export function Footer() {
  const pathname = usePathname();
  const { language } = useLanguage();
  const t = SECTION_COPY[language];
  // Auth, Checkout এবং Dashboard-এ কোনো মার্কেটিং ফুটার দেখাবে না
  if (isFocusedOrPortalRoute(pathname)) return null;

  return (
    <>
      {/* ─── Pre-Footer CTA Strip (Hidden on Auth/Checkout) ─── */}
      <section className="bg-white py-10 sm:py-14">
        <div className="shell">
          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-blue-100 bg-gradient-to-r from-[#eff5ff] via-[#f4f8ff] to-[#eaf2ff] px-6 py-6 sm:px-8 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-display text-lg font-extrabold text-slate-900 sm:text-xl">
                {t.ctaHeading}
              </h2>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                {t.ctaBody}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2.5 sm:gap-3">
              <Link
                href="/isp-vps"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white shadow-xs transition-all hover:bg-blue-700 active:scale-95 sm:text-sm"
              >
                <span>{t.ctaPrimary}</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <a
                href={COMPANY_INFO.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4.5 py-2.5 text-xs font-bold text-slate-700 shadow-2xs transition-colors hover:border-slate-400 hover:bg-slate-50 active:scale-95 sm:text-sm"
              >
                <FaWhatsapp
                  size={15}
                  className="text-emerald-600"
                  aria-hidden="true"
                />
                <span>{t.ctaWhatsapp}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Enterprise 3-Tier Dark Footer ─── */}
      <footer className="border-t border-white/10 bg-[#060913] text-slate-400">
        <div className="shell pt-14 pb-28 md:pb-10">
          {/* ── TIER 1: Brand/Contact + 4 Balanced Link Columns ── */}
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Brand & Direct Contact (4 cols) */}
            <div className="space-y-5 lg:col-span-4 lg:pr-6">
              <Link
                href="/"
                aria-label="primavps home"
                className="inline-flex items-center transition-opacity hover:opacity-90"
              >
                <BrandLogo theme="dark" size="lg" />
              </Link>

              <p className="max-w-xs text-[13px] leading-relaxed text-slate-400">
                {t.brandBlurb}
              </p>

              {/* Clean Monochrome Contact List (Zero Badge Clutter) */}
              <address className="space-y-2.5 text-[13px] text-slate-400 not-italic">
                <p className="flex items-start gap-2.5">
                  <MapPin
                    size={14}
                    className="mt-0.5 shrink-0 text-slate-500"
                    aria-hidden="true"
                  />
                  <span>
                    {language === "bn"
                      ? COMPANY_INFO.address.fullBn
                      : COMPANY_INFO.address.fullEn}
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone
                    size={14}
                    className="shrink-0 text-slate-500"
                    aria-hidden="true"
                  />
                  <a
                    href={`tel:${COMPANY_INFO.contact.phoneTel}`}
                    className="transition-colors hover:text-white"
                  >
                    {COMPANY_INFO.contact.phoneDisplay}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail
                    size={14}
                    className="shrink-0 text-slate-500"
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${COMPANY_INFO.contact.supportEmail}`}
                    className="transition-colors hover:text-white"
                  >
                    {COMPANY_INFO.contact.supportEmail}
                  </a>
                </p>
              </address>

              {/* Social Icons Row — Clean spacing & hover feedback */}
              <div className="flex items-center gap-2.5 pt-2">
                {SOCIAL_LINKS.map(
                  ({ href, label, icon: Icon, size, brandClass }) => (
                    <a
                      key={href}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className={`grid size-8 place-items-center rounded-lg shadow-xs transition-transform hover:-translate-y-0.5 ${brandClass}`}
                    >
                      <Icon size={size} aria-hidden="true" />
                    </a>
                  ),
                )}
                <a
                  href={COMPANY_INFO.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="primavps on WhatsApp"
                  className="grid size-8 place-items-center rounded-lg bg-[#25D366] text-white shadow-xs transition-transform hover:-translate-y-0.5 hover:bg-[#20BD5A]"
                >
                  <FaWhatsapp size={15} aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* 4 Balanced Navigation Columns (8 cols) */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
              {FOOTER_COLUMNS.map((column) => (
                <nav key={column.title.en} aria-label={column.title[language]}>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                    {column.title[language]}
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-[13px]">
                    {column.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="text-slate-400 transition-colors hover:text-white"
                        >
                          {link.label[language]}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
          </div>

          {/* ── TIER 2: Full-Width Verification & Payment Strip (Limda/CleanProxies Style) ── */}
          <div className="mt-12 flex flex-col justify-between gap-6 border-t border-white/10 pt-8 lg:flex-row lg:items-center">
            {/* Left: Official Business Credentials */}
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                {t.credentialsLabel}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-300">
                <span>
                  {t.tradeLicense}:{" "}
                  <strong className="font-mono font-semibold text-white">
                    {COMPANY_INFO.tradeLicenseNo}
                  </strong>
                </span>
                <span className="hidden h-3 w-px bg-white/15 sm:inline-block" />
                <span>
                  {t.dbid}:{" "}
                  <strong className="font-mono font-semibold text-white">
                    {COMPANY_INFO.dbidNo}
                  </strong>
                </span>
              </div>
            </div>

            {/* Right: Accepted Payment Methods */}
            <div className="mt-2.5 flex flex-wrap items-center gap-2 lg:justify-end">
              {PAYMENT_BADGES.map((item) => (
                <div
                  key={item.title}
                  title={item.title}
                  className="inline-flex h-7.5 items-center justify-center rounded border border-white/10 bg-slate-100/95 px-2.5 opacity-90 transition-opacity hover:opacity-100"
                >
                  {item.node}
                </div>
              ))}
            </div>
          </div>

          {/* ── TIER 3: Clean Legal & Copyright Bottom Bar ── */}
          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
            <p className="text-center sm:text-left">
              © {new Date().getFullYear()}{" "}
              {language === "bn"
                ? COMPANY_INFO.legalNameBn
                : COMPANY_INFO.legalNameEn}{" "}
              ({COMPANY_INFO.brandName}). {t.copyrightTail}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              {t.legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
