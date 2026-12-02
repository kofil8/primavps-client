"use client";

import { CountryFlag } from "@/components/ui/CountryFlag";
import { useLanguage } from "@/lib/language";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Wifi } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const HERO_COPY = {
  en: {
    eyebrow: "US Residential ISP VPS & Survey RDP",
    h1Start: "Fresh ",
    h1Highlight: "Residential ISP",
    h1End: " VPS for Surveys",
    bullets: [
      "Real US Home IPs from AT&T, Verizon, Cox & Spectrum",
      "IPQS 0–5 Clean Score · Compatible with US Survey Sites",
      "7-Day Free IP Replacement & 24/7 Live Support",
    ],
    primaryCta: "View ISP Plans",
    secondaryCta: "Check FAQs",
    carriersLabel: "Verified US ISP Networks",
    pillTitle: "IPQS 0/100 Clean",
    pillSub: "Zero Fraud · Static ISP",
    nodeIsp: "AT&T · Comcast",
    nodeIp: "108.204.142.88",
    nodePing: "~178 ms",
  },
  bn: {
    eyebrow: "US রেসিডেন্সিয়াল ISP VPS ও সার্ভে RDP",
    h1Start: "ক্লিন ",
    h1Highlight: "রেসিডেন্সিয়াল ISP",
    h1End: " সার্ভার সার্ভের জন্য",
    bullets: [
      "AT&T, Verizon, Cox ও Spectrum-এর রিয়েল US হোম IP",
      "IPQS ০–৫ ক্লিন স্কোর · সব US সার্ভে সাইটে সম্পূর্ণ কার্যকর",
      "৭ দিনে ফ্রি IP রিপ্লেসমেন্ট ও ২৪/৭ লাইভ সাপোর্ট",
    ],
    primaryCta: "ISP প্ল্যান দেখুন",
    secondaryCta: "সাধারণ প্রশ্ন (FAQ)",
    carriersLabel: "ভেরিফায়েড US ISP নেটওয়ার্ক",
    pillTitle: "IPQS 0/100 Clean",
    pillSub: "Zero Fraud · Static ISP",
    nodeIsp: "AT&T · Comcast",
    nodeIp: "108.204.142.88",
    nodePing: "~178 ms",
  },
} as const;

function CarrierLogos({ label }: { label: string }) {
  return (
    <div className="mt-4 border-t border-slate-100/90 pt-3.5 xl:mt-5 xl:pt-4">
      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
        {label}
      </p>
      <div className="mt-1.5">
        <Image
          src="/asn-logo.webp"
          alt="Verified ISP Networks: AT&T, Verizon, Cox, Spectrum"
          width={270}
          height={30}
          className="h-auto w-full max-w-[240px] select-none opacity-90 mix-blend-multiply transition-opacity duration-200 hover:opacity-100 sm:max-w-[270px]"
        />
      </div>
    </div>
  );
}

export function HeroSection() {
  const { language } = useLanguage();
  const reduceMotion = useReducedMotion();
  const t = HERO_COPY[language];

  return (
    <section id="hero" className="relative overflow-hidden bg-white">
      {/* Subtle soft gradient & grid background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_72%_-5%,rgba(37,99,235,0.07),transparent_65%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.025] [background-image:linear-gradient(to_right,#64748b_1px,transparent_1px),linear-gradient(to_bottom,#64748b_1px,transparent_1px)] [background-size:40px_40px]"
      />

      {/* Main 50/50 Hero Grid — calibrated so Hero + IncludeInEveryPlan fit above the fold on all desktop sizes */}
      <div className="shell relative z-10 grid items-center gap-6 py-6 sm:py-8 lg:grid-cols-12 lg:gap-8 lg:py-6 xl:py-8 2xl:gap-12 2xl:py-12">
        {/* Left Column (6 cols): Focused Conversion Copy + Carrier Logos */}
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold tracking-tight text-blue-600 sm:text-sm xl:text-[15px]">
            {t.eyebrow}
          </p>

          <h1 className="mt-1.5 font-display text-[2rem] font-extrabold leading-[1.13] tracking-tight text-slate-900 sm:text-[2.6rem] lg:text-[2.65rem] xl:text-[3.05rem] 2xl:text-[3.45rem]">
            {t.h1Start}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              {t.h1Highlight}
            </span>
            {t.h1End}
          </h1>

          <ul className="mt-4 space-y-2 xl:mt-5 xl:space-y-2.5">
            {t.bullets.map((bullet) => (
              <li
                key={bullet}
                className="flex items-center gap-2.5 text-[13.5px] font-medium text-slate-700 xl:text-[15px]"
              >
                <span className="flex size-4.5 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white shadow-2xs xl:size-5">
                  <Check size={11} strokeWidth={3} aria-hidden="true" />
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          {/* 2 Crisp Rectangular CTA Buttons */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:gap-3 xl:mt-6">
            <Link
              href="#pricing"
              className="inline-flex items-center justify-center rounded-[6px] bg-blue-600 px-5 py-2.5 text-[13.5px] font-bold text-white shadow-sm shadow-blue-600/25 transition-all hover:-translate-y-0.5 hover:bg-blue-700 active:translate-y-0 xl:px-6 xl:py-3 xl:text-sm"
            >
              {t.primaryCta}
            </Link>

            <Link
              href="#faq"
              className="inline-flex items-center justify-center rounded-[6px] border border-slate-200 bg-white px-5 py-2.5 text-[13.5px] font-bold text-slate-800 shadow-2xs transition-all hover:border-slate-300 hover:bg-slate-50 xl:px-6 xl:py-3 xl:text-sm"
            >
              {t.secondaryCta}
            </Link>
          </div>

          {/* Verified US ISP Carrier Logos */}
          <CarrierLogos label={t.carriersLabel} />
        </div>

        {/* Right Column (6 cols): Proportionally Scaled Illustration + Floating Pills */}
        <div className="relative flex items-center justify-center lg:col-span-6 lg:justify-end">
          <div className="relative w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[430px] xl:max-w-[490px] 2xl:max-w-[560px]">
            <motion.div
              animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Image
                src="/hero-main.webp"
                alt="Clean Residential ISP IP VPS Illustration"
                width={560}
                height={418}
                sizes="(max-width: 640px) 340px, (max-width: 1024px) 420px, (max-width: 1280px) 490px, 560px"
                priority
                fetchPriority="high"
                className="h-auto w-full select-none drop-shadow-[0_20px_35px_rgba(37,99,235,0.14)]"
              />
            </motion.div>

            {/* Top-Left Floating Trust Pill */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="absolute top-1 left-0 inline-flex items-center gap-2 rounded-[8px] border border-emerald-200/80 bg-white/95 px-2.5 py-1.5 shadow-lg shadow-slate-900/5 backdrop-blur-md sm:top-3 sm:left-2 sm:px-3 sm:py-1.5"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              <div className="leading-tight">
                <p className="text-[10.5px] font-extrabold text-slate-900">
                  {t.pillTitle}
                </p>
                <p className="text-[9.5px] font-medium text-emerald-700">
                  {t.pillSub}
                </p>
              </div>
            </motion.div>

            {/* Bottom-Right Node Status Pill */}
            <div className="absolute right-0 -bottom-1 sm:right-2 sm:bottom-1">
              <div className="flex items-center gap-2 rounded-[8px] border border-slate-200/90 bg-white/95 px-2.5 py-1.5 shadow-lg shadow-blue-900/10 backdrop-blur-md sm:px-3 sm:py-2">
                <CountryFlag code="US" size={16} />
                <div className="leading-tight">
                  <p className="text-[10.5px] font-bold text-slate-900">
                    {t.nodeIsp}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 font-mono text-[9.5px] font-semibold text-slate-500">
                    <span>{t.nodeIp}</span>
                    <span className="text-slate-300">•</span>
                    <span className="inline-flex items-center gap-0.5 text-blue-600">
                      <Wifi size={9} />
                      {t.nodePing}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
