"use client";

import { useState } from "react";
import { Heart, Search, Download, CheckCircle2, XCircle, Clock } from "lucide-react";
import { useDonors } from "@/hooks/use-admin-data";
import type { Donor } from "@/lib/mock-data";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SkeletonTable } from "@/components/ui/skeleton";
import { formatDate, BLOOD_GROUPS, type BloodGroup, cn } from "@/lib/utils";

function LockoutCell({ donor }: { donor: Donor }) {
  if (!donor.lockoutEndsAt) {
    return (
      <div className="flex items-center gap-1.5">
        <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
        <span className="text-xs text-green-700 font-medium">Available</span>
      </div>
    );
  }
  const daysLeft = Math.ceil(
    (new Date(donor.lockoutEndsAt).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
  );
  return (
    <div>
      <div className="flex items-center gap-1.5">
        <Clock className="w-3.5 h-3.5 text-amber-500" />
        <span className="text-xs text-amber-700 font-medium">{daysLeft}d lockout</span>
      </div>
      <div className="text-[10px] text-slate-400 mt-0.5">Until {formatDate(donor.lockoutEndsAt)}</div>
    </div>
  );
}

function exportCSV(donors: Donor[]) {
  const headers = ["ID","Full Name","Phone","Email","Blood Group","City","Total Donations","Last Donation","Available","Verified","Registered"];
  const rows = donors.map(d => [d.id,d.fullName,d.phone,d.email,d.bloodGroup,d.city,d.totalDonations,d.lastDonationDate??"Never",d.isAvailable?"Yes":"No",d.isVerified?"Yes":"No",formatDate(d.registeredAt)]);
  const csv = [headers,...rows].map(r=>r.join(",")).join("\n");
  const blob = new Blob([csv],{type:"text/csv"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a"); a.href=url; a.download=`ibdms-donors-${Date.now()}.csv`; a.click(); URL.revokeObjectURL(url);
}

export function DonorsTable() {
  const { data: donors, isLoading } = useDonors();
  const [search, setSearch] = useState("");
  const [filterBlood, setFilterBlood] = useState<BloodGroup | "all">("all");
  const [filterAvail, setFilterAvail] = useState<"all"|"available"|"locked">("all");
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 10;

  const filtered = (donors ?? []).filter(d => {
    const matchSearch = !search || d.fullName.toLowerCase().includes(search.toLowerCase()) || d.email.toLowerCase().includes(search.toLowerCase()) || d.phone.includes(search) || d.city.toLowerCase().includes(search.toLowerCase());
    const matchBlood = filterBlood === "all" || d.bloodGroup === filterBlood;
    const matchAvail = filterAvail === "all" || (filterAvail === "available" && d.isAvailable) || (filterAvail === "locked" && !d.isAvailable);
    return matchSearch && matchBlood && matchAvail;
  });

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);
  const selectCls = "h-8 rounded-md border border-slate-200 bg-white text-xs text-slate-600 px-2 focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-400";

  return (
    <div id="donors" className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-red-50 border border-red-200 flex items-center justify-center">
            <Heart className="w-4 h-4 text-red-600" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Donor Registry</h2>
            <p className="text-xs text-slate-400">{(donors ?? []).length} total donors</p>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <Input placeholder="Search donors..." value={search} onChange={(e)=>{setSearch(e.target.value);setPage(1);}} className="pl-8 h-8 text-xs w-44" />
          </div>
          <select value={filterBlood} onChange={(e)=>{setFilterBlood(e.target.value as BloodGroup|"all");setPage(1);}} className={selectCls}>
            <option value="all">All Groups</option>
            {BLOOD_GROUPS.map(g=><option key={g} value={g}>{g}</option>)}
          </select>
          <select value={filterAvail} onChange={(e)=>{setFilterAvail(e.target.value as typeof filterAvail);setPage(1);}} className={selectCls}>
            <option value="all">All Availability</option>
            <option value="available">Available</option>
            <option value="locked">In Lockout</option>
          </select>
          <Button variant="outline" size="sm" onClick={()=>exportCSV(filtered)} className="h-8 text-xs gap-1">
            <Download className="w-3.5 h-3.5" />Export CSV
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="p-5"><SkeletonTable rows={8} /></div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50">
              <tr className="border-b border-slate-200">
                {["Donor","Contact","Blood","City","Donations","Last Donation","Lockout Status","Verified"].map(h=>(
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr><td colSpan={8} className="py-12 text-center text-slate-400 text-sm">No donors match the current filters.</td></tr>
              ) : (
                paginated.map((donor, rowIdx) => (
                  <tr key={donor.id} className={cn("border-b border-slate-100 transition-colors hover:bg-slate-50", rowIdx%2===1 && "bg-slate-50/50")}>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-red-50 border border-red-200 flex items-center justify-center text-[10px] font-bold text-red-600 shrink-0">
                          {donor.fullName.split(" ").map(n=>n[0]).slice(0,2).join("")}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-slate-900">{donor.fullName}</div>
                          <div className="text-[10px] text-slate-400 font-mono">{donor.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="text-xs text-slate-600">{donor.phone}</div>
                      <div className="text-xs text-slate-400 truncate max-w-[140px]">{donor.email}</div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-full text-xs font-bold bg-red-50 border-2 border-red-200 text-red-700">{donor.bloodGroup}</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600 whitespace-nowrap">{donor.city}</td>
                    <td className="px-4 py-3">
                      <span className="text-sm font-bold text-slate-900">{donor.totalDonations}</span>
                      <span className="text-xs text-slate-400 ml-1">times</span>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">{donor.lastDonationDate ? formatDate(donor.lastDonationDate) : "Never"}</td>
                    <td className="px-4 py-3 whitespace-nowrap"><LockoutCell donor={donor} /></td>
                    <td className="px-4 py-3">
                      {donor.isVerified ? (
                        <div className="flex items-center gap-1 text-green-600"><CheckCircle2 className="w-4 h-4" /><span className="text-xs font-medium">Verified</span></div>
                      ) : (
                        <div className="flex items-center gap-1 text-slate-400"><XCircle className="w-4 h-4" /><span className="text-xs">Pending</span></div>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-between px-4 py-3 border-t border-slate-100 bg-slate-50/50">
          <span className="text-xs text-slate-400">Showing {((page-1)*PAGE_SIZE)+1}–{Math.min(page*PAGE_SIZE,filtered.length)} of {filtered.length}</span>
          <div className="flex gap-1">
            <button onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1} className="h-7 px-2.5 text-xs rounded-md border border-slate-200 text-slate-500 hover:text-slate-800 disabled:opacity-40 disabled:cursor-not-allowed bg-white transition-colors">Prev</button>
            {Array.from({length:Math.min(5,totalPages)},(_,i)=>i+1).map(p=>(
              <button key={p} onClick={()=>setPage(p)} className={cn("h-7 w-7 text-xs rounded-md border transition-colors", p===page ? "bg-red-600 border-red-600 text-white font-semibold":"border-slate-200 text-slate-500 hover:text-slate-800 bg-white")}>{p}</button>
            ))}
            <button onClick={()=>setPage(p=>Math.min(totalPages,p+1))} disabled={page===totalPages} className="h-7 px-2.5 text-xs rounded-md border border-slate-200 text-slate-500 hover:text-slate-800 disabled:opacity-40 disabled:cursor-not-allowed bg-white transition-colors">Next</button>
          </div>
        </div>
      )}
    </div>
  );
}
