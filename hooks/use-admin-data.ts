"use client";

import { useQuery } from "@tanstack/react-query";
import {
  mockKpi,
  mockRequests,
  mockDonors,
  mockRecipients,
  type BloodRequest,
  type Donor,
  type Recipient,
  type KpiData,
} from "@/lib/mock-data";

const API_BASE = process.env.NEXT_PUBLIC_FASTAPI_BASE_URL ?? "";

async function fetchOrFallback<T>(endpoint: string, fallback: T): Promise<T> {
  if (!API_BASE) return fallback;
  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      headers: {
        Authorization: `Bearer ${
          typeof document !== "undefined"
            ? document.cookie
                .split(";")
                .find((c) => c.trim().startsWith("ibdms_admin_token="))
                ?.split("=")[1] ?? ""
            : ""
        }`,
      },
      next: { revalidate: 0 },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  } catch {
    return fallback;
  }
}

export function useKpiData() {
  return useQuery<KpiData>({
    queryKey: ["admin", "kpi"],
    queryFn: () => fetchOrFallback("/admin/kpi", mockKpi),
    refetchInterval: 8_000,
    staleTime: 5_000,
  });
}

export function useBloodRequests() {
  return useQuery<BloodRequest[]>({
    queryKey: ["admin", "requests"],
    queryFn: () => fetchOrFallback("/admin/requests", mockRequests),
    refetchInterval: 6_000,
    staleTime: 4_000,
  });
}

export function useDonors() {
  return useQuery<Donor[]>({
    queryKey: ["admin", "donors"],
    queryFn: () => fetchOrFallback("/admin/donors", mockDonors),
    refetchInterval: 15_000,
    staleTime: 10_000,
  });
}

export function useRecipients() {
  return useQuery<Recipient[]>({
    queryKey: ["admin", "recipients"],
    queryFn: () => fetchOrFallback("/admin/recipients", mockRecipients),
    refetchInterval: 20_000,
    staleTime: 15_000,
  });
}
