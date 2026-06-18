"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, Search } from "lucide-react";
import { useBloodRequests } from "@/hooks/use-admin-data";
import type { BloodRequest } from "@/lib/mock-data";
import { Input } from "@/components/ui/input";
import { SkeletonTable } from "@/components/ui/skeleton";
import { getTimeSince, getCountdown, BLOOD_GROUPS, type BloodGroup, cn } from "@/lib/utils";

const STATUS_CONFIG: Record<BloodRequest["status"], { label: string; className: string }> = {
  scanning_5km:  { label: "Scanning 5km",  className: "bg-amber-50 text-amber-700 border-amber-200" },
  scanning_15km: { label: "Scanning 15km", className: "bg-amber-50 text-amber-700 border-amber-200" },
  scanning_30km: { label: "Scanning 30km", className: "bg-red-50 text-red-700 border-red-200" },
  donor_found:   { label: "Donor Found",   className: "bg-blue-50 text-blue-700 border-blue-200" },
  fulfilled:     { label: "Fulfilled",     className: "bg-green-50 text-green-700 border-green-200" },
  expired:       { label: "Expired",       className: "bg-slate-100 text-slate-500 border-slate-200" },
};

const URGENCY_CONFIG: Record<BloodRequest["urgency"], string> = {
  critical: "text-red-600 font-semibold",
  urgent:   "text-amber-600 font-semibold",
  standard: "text-slate-500",
};

function CountdownCell({ nextTierAt }: { nextTierAt: string | null }) {
  const [countdown, setCountdown] = useState(nextTierAt ? getCountdown(nextTierAt) : "—");
  useEffect(() => {
    if (!nextTierAt) return;
    const interval = setInterval(() => setCountdown(getCountdown(nextTierAt)), 1000);
    return () => clearInterval(interval);
  }, [nextTierAt]);
  return <span className="tabular-nums text-xs font-mono text-slate-500">{countdown}</span>;
}

export function RequestsStream() {
  const { data: requests, isLoading } = useBloodRequests();
  const [search, setSearch] = useState("");
  const [filterBlood, setFilterBlood] = useState<BloodGroup | "all">("all");
  const [filterStatus, setFilterStatus] = useState<BloodRequest["status"] | "all">("all");
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 8;

  const filtered = (requests ?? []).filter((r) => {
    const matchSearch = !search ||
      r.recipientName.toLowerCase().includes(search.toLowerCase()) ||
      r.id.toLowerCase().includes(search.toLowerCase()) ||
      r.hospital.toLowerCase().includes(search.toLowerCase()) ||
      r.city.toLowerCase().includes(search.toLowerCase());
    const matchBlood = filterBlood === "all" || r.bloodGroup === filterBlood;
    const matchStatus = filterStatus === "all" || r.status === filterStatus;
    return matchSearch && matchBlood && matchStatus;
  });

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const liveCount = (requests ?? []).filter(r => r.status.startsWith("scanning") || r.status === "donor_found").length;

  const selectCls = "h-8 rounded-md border border-slate-200 bg-white text-xs text-slate-600 px-2 focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-400";

  return (
    <div id="requests" className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-red-50 border border-red-200 flex items-center justify-center">
            <Activity className="w-4 h-4 text-red-600" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Live Requests Stream</h2>
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 pulse-dot" />
              {liveCount} active · auto-refreshes every 6s
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <Input
              placeholder="Search name, ID, hospital..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="pl-8 h-8 text-xs w-48"
            />
          </div>
          <select value={filterBlood} onChange={(e) => { setFilterBlood(e.target.value as BloodGroup | "all"); setPage(1); }} className={selectCls}>
            <option value="all">All Groups</option>
            {BLOOD_GROUPS.map(g => <option key={g} value={g}>{g}</option>)}
          </select>
          <select value={filterStatus} onChange={(e) => { setFilterStatus(e.target.value as BloodRequest["status"] | "all"); setPage(1); }} className={selectCls}>
            <option value="all">All Statuses</option>
            {Object.entries(STATUS_CONFIG).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
        </div>
      </div>

      {/* Table */}
      {isLoading ? (
        <div className="p-5"><SkeletonTable rows={6} /></div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50">
              <tr className="border-b border-slate-200">
                {["Request ID", "Recipient", "Blood", "Hospital / City", "Status", "Urgency", "Next Tier", "Created"].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <AnimatePresence initial={false}>
                {paginated.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-12 text-center text-slate-400 text-sm">
                      No requests match the current filters.
                    </td>
                  </tr>
                ) : (
                  paginated.map((req, rowIdx) => {
                    const st = STATUS_CONFIG[req.status];
                    return (
                      <motion.tr
                        key={req.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className={cn(
                          "border-b border-slate-100 transition-colors hover:bg-slate-50",
                          rowIdx % 2 === 1 && "bg-slate-50/50"
                        )}
                      >
                        <td className="px-4 py-3 font-mono text-xs text-slate-400 whitespace-nowrap">{req.id}</td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="text-sm font-medium text-slate-900">{req.recipientName}</div>
                          <div className="text-xs text-slate-400">{req.recipientPhone}</div>
                        </td>
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full text-xs font-bold bg-red-50 border-2 border-red-200 text-red-700">
                            {req.bloodGroup}
                          </span>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="text-sm text-slate-800 truncate max-w-[160px]">{req.hospital}</div>
                          <div className="text-xs text-slate-400">{req.city}</div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className={cn("inline-flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-full border", st.className)}>
                            {req.status.startsWith("scanning") && (
                              <span className="w-1.5 h-1.5 rounded-full bg-current pulse-dot" />
                            )}
                            {st.label}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className={cn("text-xs capitalize", URGENCY_CONFIG[req.urgency])}>{req.urgency}</span>
                        </td>
                        <td className="px-4 py-3"><CountdownCell nextTierAt={req.nextTierAt} /></td>
                        <td className="px-4 py-3 whitespace-nowrap text-xs text-slate-400">{getTimeSince(req.createdAt)}</td>
                      </motion.tr>
                    );
                  })
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-4 py-3 border-t border-slate-100 bg-slate-50/50">
          <span className="text-xs text-slate-400">
            Showing {((page - 1) * PAGE_SIZE) + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
          </span>
          <div className="flex gap-1">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
              className="h-7 px-2.5 text-xs rounded-md border border-slate-200 text-slate-500 hover:text-slate-800 hover:border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors bg-white">
              Prev
            </button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => i + 1).map(p => (
              <button key={p} onClick={() => setPage(p)}
                className={cn("h-7 w-7 text-xs rounded-md border transition-colors",
                  p === page ? "bg-red-600 border-red-600 text-white font-semibold" : "border-slate-200 text-slate-500 hover:text-slate-800 bg-white")}>
                {p}
              </button>
            ))}
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
              className="h-7 px-2.5 text-xs rounded-md border border-slate-200 text-slate-500 hover:text-slate-800 hover:border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors bg-white">
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
