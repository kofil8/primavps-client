"use client";

import { CountryFlag } from "@/components/ui/CountryFlag";
import { Reveal } from "@/components/ui/reveal";
import type { Language, Localized } from "@/lib/i18n";
import { useLanguage } from "@/lib/language";
import { CheckCircle2, Star } from "lucide-react";
import Image from "next/image";
import { useId, useState } from "react";

export interface ReviewItem {
  id: string;
  name: Localized<string>;
  initials: string;
  avatarUrl: string;
  role: Localized<string>;
  location: Localized<string>;
  countryTag: string;
  countryCode: string;
  quote: Localized<string>;
}

// ─── 8 Focused Reviews (Ready to swap with Backend API later) ─────────────────

const REVIEWS: ReviewItem[] = [
  {
    id: "r-1",
    name: { en: "Tanvir Ahmed", bn: "তানভীর আহমেদ" },
    initials: "TA",
    avatarUrl: "/avatar/man-1.webp",
    role: { en: "Software QA Engineer", bn: "Software QA Engineer" },
    location: { en: "Chittagong", bn: "চট্টগ্রাম" },
    countryTag: "US AT&T ISP",
    countryCode: "us",
    quote: {
      en: "This dedicated IP with a 0/100 IPQS score is perfect for testing and syncing on US remote client platforms. No flags, no connectivity drops.",
      bn: "US রিমোট ক্লায়েন্ট প্ল্যাটফর্মে টেস্টিং এবং সিঙ্ক করার জন্য 0/100 IPQS স্কোরের এই ডেডিকেটেড আইপি দারুণ কার্যকর। কোনো ফ্ল্যাগ বা কানেক্টিভিটি ড্রপ নেই।",
    },
  },
  {
    id: "r-2",
    name: { en: "Sabrina Yasmin", bn: "সাবরিনা ইয়াসমিন" },
    initials: "SY",
    avatarUrl: "/avatar/woman-1.webp",
    role: {
      en: "Remote Account Manager",
      bn: "Remote Account Manager",
    },
    location: { en: "Dhaka", bn: "ঢাকা" },
    countryTag: "UK Virgin ISP",
    countryCode: "gb",
    quote: {
      en: "Zero WebRTC leaks were mandatory for working on remote UK marketplaces. The Windows 11 full-admin RDP is incredibly smooth.",
      bn: "রিমোট ইউকে মার্কেটপ্লেসে কাজ করার জন্য জিরো WebRTC লিক থাকাটা বাধ্যতামূলক ছিল। উইন্ডোজ ১১ ফুল অ্যাডমিন RDP স্পিড অসম্ভব স্মুথ।",
    },
  },
  {
    id: "r-3",
    name: { en: "Farhan Chowdhury", bn: "ফারহান চৌধুরী" },
    initials: "FC",
    avatarUrl: "/avatar/man-2.webp",
    role: { en: "eCommerce Specialist", bn: "eCommerce Specialist" },
    location: { en: "Sylhet", bn: "সিলেট" },
    countryTag: "UK BT ISP",
    countryCode: "gb",
    quote: {
      en: "A 100% clean UK broadband IP for managing international e-commerce platforms. No WebRTC or DNS leaks, and Windows 11 performance is much faster and smoother.",
      bn: "আন্তর্জাতিক ই-কমার্স প্ল্যাটফর্ম ম্যানেজমেন্টের জন্য ১০০% ক্লিন UK ব্রডব্যান্ড আইপি। কোনো WebRTC বা DNS লিক নেই, উইন্ডোজ ১১ পারফরম্যান্স অনেক দ্রুত ও স্মুথ।",
    },
  },
  {
    id: "r-4",
    name: { en: "Mahmudul Hasan", bn: "মাহমুদুল হাসান" },
    initials: "MH",
    avatarUrl: "/avatar/man-3.webp",
    role: { en: "Digital Agency Lead", bn: "Digital Agency Lead" },
    location: { en: "Dhaka", bn: "ঢাকা" },
    countryTag: "US Comcast ISP",
    countryCode: "us",
    quote: {
      en: "I paid with bKash at 2 AM and had full admin RDP in 90 seconds. Instant service like this is a first in the country.",
      bn: "রাত ২টায় বিকাশ পেমেন্ট করে ৯০ সেকেন্ডে ফুল অ্যাডমিন RDP পেয়েছি। কোনো অপেক্ষা ছাড়া এমন ইনস্ট্যান্ট সার্ভিস দেশে প্রথম।",
    },
  },
  {
    id: "r-5",
    name: { en: "Sakibur Rahman", bn: "সাকিবুর রহমান" },
    initials: "SR",
    avatarUrl: "/avatar/man-4.webp",
    role: { en: "Remote Ops Lead", bn: "Remote Ops Lead" },
    location: { en: "Dhaka", bn: "ঢাকা" },
    countryTag: "DE Telekom ISP",
    countryCode: "de",
    quote: {
      en: "Handling European client communication and data processing on a Deutsche Telekom IP is completely safe. Live ping is 144 ms and support is great.",
      bn: "Deutsche Telekom আইপি দিয়ে ইউরোপের ক্লায়েন্ট কমিউনিকেশন ও ডেটা প্রসেসিং একদম নিরাপদ। লাইভ পিং ১৪৪ms এবং সাপোর্ট দারুণ।",
    },
  },
  {
    id: "r-6",
    name: { en: "Kamrul Islam", bn: "কামরুল ইসলাম" },
    initials: "KI",
    avatarUrl: "/avatar/man-5.webp",
    role: { en: "Digital Marketer", bn: "Digital Marketer" },
    location: { en: "Rajshahi", bn: "রাজশাহী" },
    countryTag: "FR Orange ISP",
    countryCode: "fr",
    quote: {
      en: "The 7-day free IP swap policy really works. I messaged the helpdesk and they replaced it with a fresh French IP in 3 minutes.",
      bn: "৭ দিনের ফ্রি IP Swap পলিসি আসলেই কাজ করে। হেল্পডেস্কে জানাতেই ৩ মিনিটে ফ্রেশ ফ্রেঞ্চ আইপি রিপ্লেস করে দিয়েছে।",
    },
  },
  {
    id: "r-7",
    name: { en: "Ashraful Islam", bn: "আশরাফুল ইসলাম" },
    initials: "AI",
    avatarUrl: "/avatar/man-6.webp",
    role: { en: "Ad Verification Lead", bn: "Ad Verification Lead" },
    location: { en: "Sylhet", bn: "সিলেট" },
    countryTag: "US Verizon ISP",
    countryCode: "us",
    quote: {
      en: "Static residential IP is excellent for auditing and testing global digital campaigns. No reCAPTCHA or browser fingerprint errors.",
      bn: "গ্লোবাল ডিজিটাল ক্যাম্পেইন অডিট ও টেস্টের জন্য স্ট্যাটিক রেসিডেন্সিয়াল আইপি অসাধারণ। কোনো রি-ক্যাপচা বা ব্রাউজার ফিঙ্গারপ্রিন্ট এরর আসেনি।",
    },
  },
  {
    id: "r-8",
    name: { en: "Nusrat Jahan", bn: "নুসরাত জাহান" },
    initials: "NJ",
    avatarUrl: "/avatar/woman-2.webp",
    role: { en: "Full-Time Freelancer", bn: "Full-Time Freelancer" },
    location: { en: "Khulna", bn: "খুলনা" },
    countryTag: "US Spectrum ISP",
    countryCode: "us",
    quote: {
      en: "With foreign hosting I used to open a ticket and wait 24 hours. Here I get urgent support and an instant fix right on live chat.",
      bn: "বিদেশি হোস্টিংয়ে টিকিট কেটে ২৪ ঘণ্টা অপেক্ষা করতে হতো। এখানে লাইভ চ্যাটেই জরুরি সাপোর্ট ও তাৎক্ষণিক সমাধান পাওয়া যায়।",
    },
  },
];

const SECTION_COPY: Localized<{
  eyebrow: string;
  heading: string;
  desc: string;
}> = {
  en: {
    eyebrow: "Customer reviews",
    heading: "Real experience from professional and global teams",
    desc: "Reliable feedback from clean residential and cloud server users across the USA, UK, Germany and France.",
  },
  bn: {
    eyebrow: "কাস্টমার রিভিউ",
    heading: "প্রফেশনাল ও গ্লোবাল টিমের বাস্তব অভিজ্ঞতা",
    desc: "ইউএস, ইউকে, জার্মানি ও ফ্রান্সের ক্লিন রেসিডেন্সিয়াল ও ক্লাউড সার্ভার ব্যবহারকারীদের নির্ভরযোগ্য ফিডব্যাক।",
  },
};

function ReviewAvatar({
  src,
  alt,
  initials,
}: {
  src: string;
  alt: string;
  initials: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <div
        aria-hidden="true"
        className="flex size-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-700 ring-1 ring-blue-200/70"
      >
        {initials}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={36}
      height={36}
      loading="lazy"
      onError={() => setImgFailed(true)}
      className="size-9 shrink-0 rounded-full object-cover ring-1 ring-slate-200/80 shadow-2xs"
    />
  );
}

function ReviewCard({
  review,
  language,
}: {
  review: ReviewItem;
  language: Language;
}) {
  return (
    <div className="flex w-[320px] shrink-0 flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all duration-300 hover:border-slate-300 hover:shadow-md w-[275px] p-4 sm:w-[350px] sm:p-6 lg:w-[380px]">
      {/* Top: 5 Stars + Verified + ISP Tag */}
      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-0.5 text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={13} className="fill-amber-400" />
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-0.5 rounded-full border border-emerald-200/60 bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
              <CheckCircle2 size={10} className="text-emerald-600" />
              <span>Verified</span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700">
              <CountryFlag code={review.countryCode} size={12} />
              <span>{review.countryTag}</span>
            </span>
          </div>
        </div>

        {/* Quote */}
        <p className="mt-4 text-xs font-medium leading-relaxed text-slate-700 sm:text-sm">
          &ldquo;{review.quote[language]}&rdquo;
        </p>
      </div>

      {/* Bottom: Real Human Avatar + Name + Role */}
      <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
        <ReviewAvatar
          src={review.avatarUrl}
          alt={review.name.en}
          initials={review.initials}
        />
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-bold text-slate-900">
            {review.name[language]}
          </p>
          <p className="truncate text-[11px] text-slate-500">
            {review.role[language]} · {review.location[language]}
          </p>
        </div>
      </div>
    </div>
  );
}

export function CustomerReviewsCarousel() {
  const { language } = useLanguage();
  const t = SECTION_COPY[language];
  const baseId = useId();
  const reviewStream = [...REVIEWS, ...REVIEWS];

  return (
    <section
      id="reviews"
      aria-labelledby={`${baseId}-heading`}
      className="overflow-hidden border-b border-slate-200/80 bg-white py-12 sm:py-16 lg:py-24"
    >
      {/* Header */}
      <div className="shell">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
            {t.eyebrow}
          </p>
          <h2
            id={`${baseId}-heading`}
            className="mt-2 font-display text-2xl font-extrabold leading-[1.2] tracking-tight text-slate-900 sm:text-4xl"
          >
            {t.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base">
            {t.desc}
          </p>
        </Reveal>
      </div>

      {/* Single-Row Smooth Infinite Marquee */}
      <div className="relative mt-10 w-full overflow-hidden">
        {/* Side Fade Masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-6 bg-gradient-to-r from-white via-white/80 to-transparent sm:w-24 lg:w-40" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-6 bg-gradient-to-l from-white via-white/80 to-transparent sm:w-24 lg:w-40" />

        <div className="flex w-max gap-5 animate-marquee hover:[animation-play-state:paused] sm:gap-6">
          {reviewStream.map((rev, idx) => (
            <ReviewCard
              key={`${rev.id}-${idx}`}
              review={rev}
              language={language}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
