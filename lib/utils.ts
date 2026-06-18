import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString("en-PK", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function formatTime(date: string | Date): string {
  return new Date(date).toLocaleTimeString("en-PK", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatDateTime(date: string | Date): string {
  return `${formatDate(date)} · ${formatTime(date)}`;
}

export function getTimeSince(date: string | Date): string {
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export function getCountdown(targetDate: string | Date): string {
  const diff = new Date(targetDate).getTime() - Date.now();
  if (diff <= 0) return "Now";
  const minutes = Math.floor(diff / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;
export type BloodGroup = (typeof BLOOD_GROUPS)[number];

export const BLOOD_COMPATIBILITY: Record<BloodGroup, { canDonateTo: BloodGroup[]; canReceiveFrom: BloodGroup[] }> = {
  "A+":  { canDonateTo: ["A+", "AB+"],                         canReceiveFrom: ["A+", "A-", "O+", "O-"] },
  "A-":  { canDonateTo: ["A+", "A-", "AB+", "AB-"],            canReceiveFrom: ["A-", "O-"] },
  "B+":  { canDonateTo: ["B+", "AB+"],                         canReceiveFrom: ["B+", "B-", "O+", "O-"] },
  "B-":  { canDonateTo: ["B+", "B-", "AB+", "AB-"],            canReceiveFrom: ["B-", "O-"] },
  "AB+": { canDonateTo: ["AB+"],                               canReceiveFrom: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] },
  "AB-": { canDonateTo: ["AB+", "AB-"],                        canReceiveFrom: ["A-", "B-", "AB-", "O-"] },
  "O+":  { canDonateTo: ["A+", "B+", "AB+", "O+"],             canReceiveFrom: ["O+", "O-"] },
  "O-":  { canDonateTo: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"], canReceiveFrom: ["O-"] },
};
