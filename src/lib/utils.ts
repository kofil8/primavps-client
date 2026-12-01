import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(bdt: number): string {
  return `৳${bdt.toLocaleString("en-US")}`;
}

export function formatHourly(bdt: number): string {
  return `~৳${(bdt / 720).toFixed(2)}/hr`;
}
