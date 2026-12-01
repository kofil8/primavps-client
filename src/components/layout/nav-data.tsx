import { COMPANY_INFO } from "@/lib/config/company";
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
  title: string;
  desc: string;
  href?: string;
  external?: boolean;
  action?: "open-chat";
  icon: ComponentType<{ size?: number; className?: string }>;
  badge?: {
    label: string;
    tone: BadgeTone;
  };
}

export interface MegaMenuColumn {
  heading: string;
  items: MegaMenuItem[];
}

export interface NavCategory {
  id: string;
  label: string;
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
    label: "Home",
    icon: Home,
    href: "/",
  },
  {
    id: "servers",
    label: "ISP & VPS",
    icon: Cloud,
    align: "left",
    columns: [
      {
        heading: "Residential & Survey",
        items: [
          {
            title: "Residential ISP VPS",
            desc: "Static US/UK/EU home broadband IPs",
            href: "/isp-vps",
            icon: Home,
            badge: { label: "Popular", tone: "amber" },
          },
          {
            title: "Survey & QA VPS",
            desc: "Pre-screened IPQS 0–5 low-fraud servers",
            href: "/survey-vps",
            icon: ShieldCheck,
            badge: { label: "Clean IP", tone: "emerald" },
          },
          {
            title: "Windows VPS / RDP",
            desc: "Dedicated Windows desktop & RDP access",
            href: "/isp-vps#plans",
            icon: FaWindows,
          },
        ],
      },
      {
        heading: "Cloud & Scale",
        items: [
          {
            title: "Cloud VPS",
            desc: "High-speed NVMe compute · Instant deploy",
            href: "/cloud-vps",
            icon: FaLinux,
            badge: { label: "Fast", tone: "blue" },
          },
          {
            title: "Reseller Program",
            desc: "Volume discounts up to 20% for teams",
            href: "/resellers",
            icon: Store,
          },
          {
            title: "Hot Deals & Offers",
            desc: "Limited-time server bundles & promos",
            href: "/hot-deals",
            icon: Flame,
            badge: { label: "Hot", tone: "rose" },
          },
        ],
      },
    ],
  },
  {
    id: "tools",
    label: "Free Tools",
    icon: Wrench,
    align: "center",
    columns: [
      {
        heading: "IP & Privacy Diagnostics",
        items: [
          {
            title: "IP Fraud Checker",
            desc: "Check live IPQS & residential trust score",
            href: "/tools/ip-checker",
            icon: Search,
            badge: { label: "Popular", tone: "amber" },
          },
          {
            title: "WebRTC Leak Test",
            desc: "Verify zero real-IP or DNS exposure",
            href: "/tools/webrtc-test",
            icon: Activity,
          },
        ],
      },
      {
        heading: "Network & Routing",
        items: [
          {
            title: "Looking Glass",
            desc: "Test live latency, ping & BGP routing",
            href: "/tools/looking-glass",
            icon: Terminal,
            badge: { label: "Live", tone: "emerald" },
          },
          {
            title: "Network Status",
            desc: "Real-time node uptime & health monitor",
            href: "/status",
            icon: Server,
          },
        ],
      },
    ],
  },
  {
    id: "guides",
    label: "Guides",
    icon: BookOpen,
    href: "/blog",
  },
  {
    id: "support",
    label: "Support",
    icon: Headset,
    align: "right",
    columns: [
      {
        heading: "Help & Support",
        items: [
          {
            title: "Contact Us",
            desc: "Get in touch with Dhaka operations",
            href: "/contact",
            icon: Phone,
          },
          {
            title: "About PrimaVPS",
            desc: "Company, DBID & compliance details",
            href: "/about",
            icon: Building2,
          },
        ],
      },
      {
        heading: "Live Chat & Channels",
        items: [
          {
            title: "Live Chat",
            desc: "Instant chat support with our team",
            action: "open-chat",
            icon: MessageCircle,
            badge: { label: "24/7", tone: "emerald" },
          },
          {
            title: "WhatsApp Support",
            desc: "Chat with us directly on WhatsApp",
            href: COMPANY_INFO.contact.whatsappUrl,
            external: true,
            icon: FaWhatsapp,
          },
          {
            title: "Email Support",
            desc: COMPANY_INFO.contact.supportEmail,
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
