import type { BloodGroup } from "./utils";

export interface BloodRequest {
  id: string;
  recipientName: string;
  recipientPhone: string;
  bloodGroup: BloodGroup;
  units: number;
  hospital: string;
  city: string;
  status: "scanning_5km" | "scanning_15km" | "scanning_30km" | "donor_found" | "fulfilled" | "expired";
  createdAt: string;
  nextTierAt: string | null;
  matchedDonorName: string | null;
  urgency: "critical" | "urgent" | "standard";
  coordinates: { lat: number; lng: number };
}

export interface Donor {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  bloodGroup: BloodGroup;
  city: string;
  coordinates: { lat: number; lng: number };
  totalDonations: number;
  lastDonationDate: string | null;
  lockoutEndsAt: string | null;
  isAvailable: boolean;
  registeredAt: string;
  isVerified: boolean;
}

export interface Recipient {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  bloodGroup: BloodGroup;
  city: string;
  totalRequests: number;
  fulfilledRequests: number;
  registeredAt: string;
  lastActiveAt: string;
}

export interface KpiData {
  activeRequests: number;
  availableDonors: number;
  completedDonations: number;
  serverResponseMs: number;
  totalUsers: number;
  requestsFulfilledToday: number;
}

const cities = ["Karachi", "Lahore", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Peshawar", "Quetta"];
const hospitals = [
  "Aga Khan University Hospital",
  "Jinnah Postgraduate Medical Centre",
  "Services Hospital",
  "PIMS Islamabad",
  "Lady Reading Hospital",
  "Civil Hospital Karachi",
  "Shaukat Khanum Cancer Hospital",
  "Combined Military Hospital",
];

const firstNames = ["Ali", "Fatima", "Ahmed", "Ayesha", "Muhammad", "Sara", "Omar", "Zainab", "Hassan", "Mariam", "Usman", "Nadia", "Bilal", "Rabia", "Imran"];
const lastNames = ["Khan", "Ahmed", "Malik", "Qureshi", "Chaudhry", "Butt", "Sheikh", "Siddiqui", "Hussain", "Akhtar", "Mirza", "Rizvi", "Ansari", "Zaidi"];

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomName(): string {
  return `${randomFrom(firstNames)} ${randomFrom(lastNames)}`;
}

function randomPhone(): string {
  return `03${Math.floor(Math.random() * 9)}${Math.floor(10000000 + Math.random() * 89999999)}`;
}

function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}

function minsFromNow(n: number): string {
  const d = new Date();
  d.setMinutes(d.getMinutes() + n);
  return d.toISOString();
}

const bloodGroups: BloodGroup[] = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const statuses: BloodRequest["status"][] = ["scanning_5km", "scanning_15km", "scanning_30km", "donor_found", "fulfilled", "expired"];
const urgencies: BloodRequest["urgency"][] = ["critical", "urgent", "standard"];

export const mockRequests: BloodRequest[] = Array.from({ length: 40 }, (_, i) => {
  const status = statuses[i % statuses.length];
  const isDone = status === "fulfilled" || status === "expired";
  return {
    id: `REQ-${(1000 + i).toString()}`,
    recipientName: randomName(),
    recipientPhone: randomPhone(),
    bloodGroup: bloodGroups[i % 8],
    units: Math.ceil(Math.random() * 3),
    hospital: randomFrom(hospitals),
    city: randomFrom(cities),
    status,
    createdAt: daysAgo(Math.floor(Math.random() * 7)),
    nextTierAt: isDone ? null : minsFromNow(5 + Math.floor(Math.random() * 25)),
    matchedDonorName: status === "donor_found" || status === "fulfilled" ? randomName() : null,
    urgency: urgencies[i % 3],
    coordinates: { lat: 24.86 + Math.random() * 6, lng: 67.01 + Math.random() * 8 },
  };
});

export const mockDonors: Donor[] = Array.from({ length: 50 }, (_, i) => {
  const lastDonation = Math.random() > 0.3 ? daysAgo(Math.floor(Math.random() * 120)) : null;
  const inLockout = lastDonation && new Date(lastDonation).getTime() > Date.now() - 60 * 24 * 60 * 60 * 1000;
  return {
    id: `DON-${(2000 + i).toString()}`,
    fullName: randomName(),
    phone: randomPhone(),
    email: `donor${2000 + i}@ibdms.app`,
    bloodGroup: bloodGroups[i % 8],
    city: randomFrom(cities),
    coordinates: { lat: 24.86 + Math.random() * 6, lng: 67.01 + Math.random() * 8 },
    totalDonations: Math.floor(Math.random() * 15),
    lastDonationDate: lastDonation,
    lockoutEndsAt: inLockout
      ? new Date(new Date(lastDonation!).getTime() + 60 * 24 * 60 * 60 * 1000).toISOString()
      : null,
    isAvailable: !inLockout,
    registeredAt: daysAgo(Math.floor(30 + Math.random() * 300)),
    isVerified: Math.random() > 0.15,
  };
});

export const mockRecipients: Recipient[] = Array.from({ length: 45 }, (_, i) => {
  const total = Math.floor(Math.random() * 8) + 1;
  return {
    id: `REC-${(3000 + i).toString()}`,
    fullName: randomName(),
    phone: randomPhone(),
    email: `recipient${3000 + i}@ibdms.app`,
    bloodGroup: bloodGroups[i % 8],
    city: randomFrom(cities),
    totalRequests: total,
    fulfilledRequests: Math.floor(total * (0.5 + Math.random() * 0.5)),
    registeredAt: daysAgo(Math.floor(10 + Math.random() * 200)),
    lastActiveAt: daysAgo(Math.floor(Math.random() * 14)),
  };
});

export const mockKpi: KpiData = {
  activeRequests: mockRequests.filter(r => r.status.startsWith("scanning") || r.status === "donor_found").length,
  availableDonors: mockDonors.filter(d => d.isAvailable && d.isVerified).length,
  completedDonations: mockDonors.reduce((sum, d) => sum + d.totalDonations, 0),
  serverResponseMs: 42 + Math.floor(Math.random() * 30),
  totalUsers: mockDonors.length + mockRecipients.length,
  requestsFulfilledToday: mockRequests.filter(r => r.status === "fulfilled").length,
};
