import type { Localized } from "@/lib/i18n";

export interface HomeFaq {
  q: Localized<string>;
  a: Localized<string>;
}

export const HOME_FAQS: HomeFaq[] = [
  {
    q: {
      en: "How long does it take to get my RDP after paying with bKash or Nagad?",
      bn: "বিকাশ বা নগদে পেমেন্ট করার পর RDP পেতে কতক্ষণ লাগবে?",
    },
    a: {
      en: "Within 60–90 seconds of a confirmed payment, our automated system builds your Windows 11 RDP login and delivers it straight to your dashboard and email. No manual waiting required.",
      bn: "পেমেন্ট নিশ্চিত হওয়ার ৬০–৯০ সেকেন্ডের মধ্যে আমাদের অটোমেটেড সিস্টেম আপনার Windows 11 RDP লগইন তৈরি করে সরাসরি ড্যাশবোর্ড ও ইমেইলে পাঠিয়ে দেবে। কোনো ম্যানুয়াল অপেক্ষার প্রয়োজন নেই।",
    },
  },
  {
    q: {
      en: "Which countries and ISPs are the residential IPs available in?",
      bn: "কোন কোন দেশের ও কোন ISP-এর রেসিডেন্সিয়াল আইপি পাওয়া যাবে?",
    },
    a: {
      en: "We hold dedicated residential IPs in the United States (US: AT&T, Comcast, Verizon, COX, Spectrum, Frontier, RCN), the United Kingdom (UK: BT, Virgin Media), Germany (DE: Deutsche Telekom) and France (FR: Orange, Free).",
      bn: "আমাদের কাছে যুক্তরাষ্ট্র (US: AT&T, Comcast, Verizon, COX, Spectrum, Frontier, RCN), যুক্তরাজ্য (UK: BT, Virgin Media), জার্মানি (DE: Deutsche Telekom) এবং ফ্রান্সের (FR: Orange, Free) ডেডিকেটেড রেসিডেন্সিয়াল আইপি রয়েছে।",
    },
  },
  {
    q: {
      en: "Can I pick a specific US carrier or state?",
      bn: "আমি কি নির্দিষ্ট কোনো US ক্যারিয়ার বা স্টেট বেছে নিতে পারব?",
    },
    a: {
      en: "At checkout you can choose your preferred US carrier (such as AT&T, Comcast or Verizon). Our core servers are hosted in Ashburn and Dallas, and IPs are assigned from multi-state US geolocations (CA, FL, GA, IL, VA, TX and more).",
      bn: "চেকআউটের সময় আপনি আপনার পছন্দের US ক্যারিয়ার (যেমন AT&T, Comcast বা Verizon) বেছে নিতে পারবেন। আমাদের কোর সার্ভার Ashburn ও Dallas-এ হোস্টেড এবং আইপিগুলো যুক্তরাষ্ট্রের জনপ্রিয় স্টেটগুলোর (CA, FL, GA, IL, VA, TX ইত্যাদি) মাল্টি-স্টেট জিওলোকেশন থেকে অ্যাসাইন করা হয়।",
    },
  },
  {
    q: {
      en: "Is the IP shared or dedicated?",
      bn: "আইপিটি কি শেয়ার্ড নাকি ডেডিকেটেড?",
    },
    a: {
      en: "100% dedicated and static. For the whole length of your subscription this IP is allocated to your account only — it is never shared with another user.",
      bn: "১০০% ডেডিকেটেড ও স্ট্যাটিক। আপনার সাবস্ক্রিপশন চলাকালীন এই আইপিটি শুধুমাত্র আপনার অ্যাকাউন্টের জন্য বরাদ্দ থাকবে—অন্য কোনো ব্যবহারকারীর সাথে কখনোই শেয়ার করা হয় না।",
    },
  },
  {
    q: {
      en: "What should I do if the IP has a connectivity or fraud-score problem?",
      bn: "আইপিতে কানেক্টিভিটি বা ফ্রড-স্কোর সংক্রান্ত কোনো সমস্যা হলে কী করণীয়?",
    },
    a: {
      en: "If your IP shows any technical issue within 7 days of purchase, message our Banani support team on live chat or WhatsApp and we will replace it with a fresh IP free of charge. Every IP is IPQS- and WebRTC-leak-tested before handover.",
      bn: "কেনার ৭ দিনের মধ্যে আইপিতে কোনো প্রযুক্তিগত সমস্যা দেখা দিলে আমাদের বনানী সাপোর্ট টিমকে লাইভ চ্যাট বা WhatsApp-এ জানান—বিনামূল্যে ফ্রেশ IP রিপ্লেসমেন্ট করে দেওয়া হবে। প্রতিটি আইপি হ্যান্ডওভারের আগে IPQS ও WebRTC লিক টেস্ট করা হয়।",
    },
  },
  {
    q: {
      en: "How do I renew next month?",
      bn: "পরবর্তী মাসে রিনিউ করব কীভাবে?",
    },
    a: {
      en: "You will get an email reminder 3 days before expiry. Pay via bKash, Nagad or Visa/Mastercard and your subscription renews while keeping your current IP and data intact.",
      bn: "মেয়াদ শেষ হওয়ার ৩ দিন আগে ইমেইলে রিমাইন্ডার পাবেন। বিকাশ, নগদ বা ভিসা/মাস্টারকার্ডের মাধ্যমে পেমেন্ট করলেই আপনার বর্তমান আইপি ও ডেটা অক্ষুণ্ণ রেখে সাবস্ক্রিপশন রিনিউ হয়ে যাবে।",
    },
  },
];
