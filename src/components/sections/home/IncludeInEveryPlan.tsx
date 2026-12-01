"use client";

import { Reveal } from "@/components/ui/reveal";
import { useLanguage } from "@/lib/language";
import { Gauge, MapPin, Network, ShieldCheck } from "lucide-react";
import { FaWindows } from "react-icons/fa";

const SECTION_COPY = {
  en: {
    badge: "Pro",
    heading: "Includes In Every Plan:",
    items: [
      {
        title: "Real Residential IPs",
        desc: "Static home ISP IP with zero proxy setup",
        icon: Network,
      },
      {
        title: "Upto 1Gbps+ Speed",
        desc: "Fast fiber speeds so surveys load instantly",
        icon: Gauge,
      },
      {
        title: "Full Admin Access",
        desc: "Complete root & admin control of your VPS",
        icon: ShieldCheck,
      },
      {
        title: "Remote Desktop",
        desc: "Direct Windows RDP access from any device",
        icon: FaWindows,
      },
      {
        title: "4+ Clean Locations",
        desc: "US, UK, DE & FR residential ISP nodes",
        icon: MapPin,
      },
    ],
  },
  bn: {
    badge: "Pro",
    heading: "প্রতিটি প্ল্যানেই থাকছে:",
    items: [
      {
        title: "রিয়েল রেসিডেন্সিয়াল IP",
        desc: "স্ট্যাটিক হোম ISP IP — কোনো প্রক্সি সেটআপ নেই",
        icon: Network,
      },
      {
        title: "১Gbps+ হাই-স্পিড",
        desc: "ফাইবার স্পিড, যাতে সার্ভে লোড হয় মুহূর্তেই",
        icon: Gauge,
      },
      {
        title: "ফুল অ্যাডমিন অ্যাক্সেস",
        desc: "সম্পূর্ণ রুট ও অ্যাডমিন কন্ট্রোল আপনার হাতে",
        icon: ShieldCheck,
      },
      {
        title: "রিমোট ডেস্কটপ (RDP)",
        desc: "সরাসরি Windows RDP-তে সহজ কানেকশন",
        icon: FaWindows,
      },
      {
        title: "৪+ ক্লিন লোকেশন",
        desc: "US, UK, DE ও FR রেসিডেন্সিয়াল ISP নোড",
        icon: MapPin,
      },
    ],
  },
} as const;

export function IncludeInEveryPlan() {
  const { language } = useLanguage();
  const t = SECTION_COPY[language];

  return (
    <section
      aria-label="Included in every plan"
      className="border-y border-slate-200/70 bg-[#f4f7fc]"
    >
      <Reveal className="shell py-4 lg:py-5 2xl:py-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-7 2xl:gap-10">
          {/* Left Title Block */}
          <div className="shrink-0 lg:w-44 xl:w-48 2xl:w-56">
            <span className="inline-block rounded-[4px] bg-emerald-400/90 px-2 py-0.5 text-[10.5px] font-extrabold tracking-wide text-slate-900">
              {t.badge}
            </span>
            <h2 className="mt-1.5 font-display text-lg font-extrabold leading-snug tracking-tight text-slate-900 xl:text-xl 2xl:text-[22px]">
              {t.heading}
            </h2>
          </div>

          {/* Right 5-Column Feature Grid */}
          <div className="grid flex-1 grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4 2xl:gap-5">
            {t.items.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex flex-col items-center text-center"
                >
                  <span className="flex size-7 items-center justify-center text-slate-900 xl:size-8">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="mt-1 text-[12.5px] font-bold text-slate-900 xl:text-[13px] 2xl:text-[13.5px]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 max-w-[24ch] text-[11px] leading-snug text-slate-600 2xl:text-xs">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
