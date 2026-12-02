import { COMPANY_INFO } from "@/lib/config/company";
import type { Localized } from "@/lib/i18n";
import {
  Activity,
  BookOpen,
  Building2,
  Cloud,
  Flame,
  Headset,
  Home,
  Mail,
  MessageCircle,
  Phone,
  Search,
  Server,
  ShieldCheck,
  Store,
  Terminal,
  Wrench,
} from "lucide-react";
import type { ComponentType } from "react";
import { FaLinux, FaWhatsapp, FaWindows } from "react-icons/fa";

export type BadgeTone = "amber" | "rose" | "emerald" | "blue";

export interface MegaMenuItem {
  title: Localized<string>;
  desc: Localized<string>;
  href?: string;
  external?: boolean;
  action?: "open-chat";
  icon: ComponentType<{ size?: number; className?: string }>;
  badge?: {
    label: Localized<string>;
    tone: BadgeTone;
  };
}

export interface MegaMenuColumn {
  heading: Localized<string>;
  items: MegaMenuItem[];
}

export interface NavCategory {
  id: string;
  label: Localized<string>;
  icon: ComponentType<{ size?: number; className?: string }>;
  href?: string;
  align?: "left" | "center" | "right";
  columns?: MegaMenuColumn[];
}

export const BADGE_TONE_CLASSES: Record<BadgeTone, string> = {
  amber: "bg-amber-50 text-amber-700 ring-1 ring-amber-200/70",
  rose: "bg-rose-50 text-rose-600 ring-1 ring-rose-200/70",
  emerald: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/70",
  blue: "bg-blue-50 text-blue-700 ring-1 ring-blue-200/70",
};

export const NAV_CATEGORIES: NavCategory[] = [
  {
    id: "home",
    label: { en: "Home", bn: "হোম" },
    icon: Home,
    href: "/",
  },
  {
    id: "servers",
    label: { en: "ISP & VPS", bn: "ISP ও VPS" },
    icon: Cloud,
    align: "left",
    columns: [
      {
        heading: { en: "Residential & Survey", bn: "রেসিডেন্সিয়াল ও সার্ভে" },
        items: [
          {
            title: { en: "Residential ISP VPS", bn: "রেসিডেন্সিয়াল ISP VPS" },
            desc: {
              en: "Static US/UK/EU home broadband IPs",
              bn: "স্ট্যাটিক US/UK/EU হোম ব্রডব্যান্ড IP",
            },
            href: "/isp-vps",
            icon: Home,
            badge: { label: { en: "Popular", bn: "জনপ্রিয়" }, tone: "amber" },
          },
          {
            title: { en: "Survey & QA VPS", bn: "সার্ভে ও QA VPS" },
            desc: {
              en: "Pre-screened IPQS 0–5 low-fraud servers",
              bn: "প্রি-স্ক্রিনড IPQS ০–৫ লো-ফ্রড সার্ভার",
            },
            href: "/survey-vps",
            icon: ShieldCheck,
            badge: { label: { en: "Clean IP", bn: "ক্লিন IP" }, tone: "emerald" },
          },
          {
            title: { en: "Windows VPS / RDP", bn: "Windows VPS / RDP" },
            desc: {
              en: "Dedicated Windows desktop & RDP access",
              bn: "ডেডিকেটেড Windows ডেস্কটপ ও RDP অ্যাক্সেস",
            },
            href: "/isp-vps#plans",
            icon: FaWindows,
          },
        ],
      },
      {
        heading: { en: "Cloud & Scale", bn: "ক্লাউড ও স্কেল" },
        items: [
          {
            title: { en: "Cloud VPS", bn: "ক্লাউড VPS" },
            desc: {
              en: "High-speed NVMe compute · Instant deploy",
              bn: "হাই-স্পিড NVMe কম্পিউট · ইনস্ট্যান্ট ডিপ্লয়",
            },
            href: "/cloud-vps",
            icon: FaLinux,
            badge: { label: { en: "Fast", bn: "ফাস্ট" }, tone: "blue" },
          },
          {
            title: { en: "Reseller Program", bn: "রিসেলার প্রোগ্রাম" },
            desc: {
              en: "Volume discounts up to 20% for teams",
              bn: "টিমের জন্য ২০% পর্যন্ত ভলিউম ডিসকাউন্ট",
            },
            href: "/resellers",
            icon: Store,
          },
          {
            title: { en: "Hot Deals & Offers", bn: "হট ডিল ও অফার" },
            desc: {
              en: "Limited-time server bundles & promos",
              bn: "সীমিত সময়ের সার্ভার বান্ডেল ও প্রোমো",
            },
            href: "/hot-deals",
            icon: Flame,
            badge: { label: { en: "Hot", bn: "হট" }, tone: "rose" },
          },
        ],
      },
    ],
  },
  {
    id: "tools",
    label: { en: "Free Tools", bn: "ফ্রি টুলস" },
    icon: Wrench,
    align: "center",
    columns: [
      {
        heading: {
          en: "IP & Privacy Diagnostics",
          bn: "IP ও প্রাইভেসি ডায়াগনস্টিকস",
        },
        items: [
          {
            title: { en: "IP Fraud Checker", bn: "IP ফ্রড চেকার" },
            desc: {
              en: "Check live IPQS & residential trust score",
              bn: "লাইভ IPQS ও রেসিডেন্সিয়াল ট্রাস্ট স্কোর দেখুন",
            },
            href: "/tools/ip-checker",
            icon: Search,
            badge: { label: { en: "Popular", bn: "জনপ্রিয়" }, tone: "amber" },
          },
          {
            title: { en: "WebRTC Leak Test", bn: "WebRTC লিক টেস্ট" },
            desc: {
              en: "Verify zero real-IP or DNS exposure",
              bn: "রিয়েল-IP বা DNS এক্সপোজার শূন্য কিনা যাচাই করুন",
            },
            href: "/tools/webrtc-test",
            icon: Activity,
          },
        ],
      },
      {
        heading: { en: "Network & Routing", bn: "নেটওয়ার্ক ও রাউটিং" },
        items: [
          {
            title: { en: "Looking Glass", bn: "লুকিং গ্লাস" },
            desc: {
              en: "Test live latency, ping & BGP routing",
              bn: "লাইভ লেটেন্সি, পিং ও BGP রাউটিং টেস্ট করুন",
            },
            href: "/tools/looking-glass",
            icon: Terminal,
            badge: { label: { en: "Live", bn: "লাইভ" }, tone: "emerald" },
          },
          {
            title: { en: "Network Status", bn: "নেটওয়ার্ক স্ট্যাটাস" },
            desc: {
              en: "Real-time node uptime & health monitor",
              bn: "রিয়েল-টাইম নোড আপটাইম ও হেলথ মনিটর",
            },
            href: "/status",
            icon: Server,
          },
        ],
      },
    ],
  },
  {
    id: "guides",
    label: { en: "Guides", bn: "গাইড" },
    icon: BookOpen,
    href: "/blog",
  },
  {
    id: "support",
    label: { en: "Support", bn: "সাপোর্ট" },
    icon: Headset,
    align: "right",
    columns: [
      {
        heading: { en: "Help & Support", bn: "হেল্প ও সাপোর্ট" },
        items: [
          {
            title: { en: "Contact Us", bn: "যোগাযোগ করুন" },
            desc: {
              en: "Get in touch with Dhaka operations",
              bn: "ঢাকা অপারেশনস টিমের সাথে যোগাযোগ করুন",
            },
            href: "/contact",
            icon: Phone,
          },
          {
            title: { en: "About PrimaVPS", bn: "PrimaVPS সম্পর্কে" },
            desc: {
              en: "Company, DBID & compliance details",
              bn: "কোম্পানি, DBID ও কমপ্লায়েন্স তথ্য",
            },
            href: "/about",
            icon: Building2,
          },
        ],
      },
      {
        heading: { en: "Live Chat & Channels", bn: "লাইভ চ্যাট ও চ্যানেল" },
        items: [
          {
            title: { en: "Live Chat", bn: "লাইভ চ্যাট" },
            desc: {
              en: "Instant chat support with our team",
              bn: "আমাদের টিমের সাথে ইনস্ট্যান্ট চ্যাট সাপোর্ট",
            },
            action: "open-chat",
            icon: MessageCircle,
            badge: { label: { en: "24/7", bn: "২৪/৭" }, tone: "emerald" },
          },
          {
            title: { en: "WhatsApp Support", bn: "WhatsApp সাপোর্ট" },
            desc: {
              en: "Chat with us directly on WhatsApp",
              bn: "সরাসরি WhatsApp-এ আমাদের সাথে চ্যাট করুন",
            },
            href: COMPANY_INFO.contact.whatsappUrl,
            external: true,
            icon: FaWhatsapp,
          },
          {
            title: { en: "Email Support", bn: "ইমেইল সাপোর্ট" },
            desc: {
              en: COMPANY_INFO.contact.supportEmail,
              bn: COMPANY_INFO.contact.supportEmail,
            },
            href: `mailto:${COMPANY_INFO.contact.supportEmail}`,
            external: true,
            icon: Mail,
          },
        ],
      },
    ],
  },
];

export const FLAT_SERVER_LINKS =
  NAV_CATEGORIES.find((c) => c.id === "servers")?.columns?.flatMap(
    (col) => col.items,
  ) ?? [];

export const FLAT_TOOL_LINKS =
  NAV_CATEGORIES.find((c) => c.id === "tools")?.columns?.flatMap(
    (col) => col.items,
  ) ?? [];
