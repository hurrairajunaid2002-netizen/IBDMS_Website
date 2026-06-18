"use client";

import { useState } from "react";
import { Users, Search, Download } from "lucide-react";
import { useRecipients } from "@/hooks/use-admin-data";
import type { Recipient } from "@/lib/mock-data";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SkeletonTable } from "@/components/ui/skeleton";
import { formatDate, BLOOD_GROUPS, type BloodGroup, cn } from "@/lib/utils";

function FulfilmentBar({ total, fulfilled }: { total: number; fulfilled: number }) {
  const pct = total > 0 ? Math.round((fulfilled / total) * 100) : 0;
  return (
    <div className="space-y-0.5">
      <div className="flex justify-between text-[10px] text-slate-400">
        <span>{fulfilled}/{total}</span>
        <span>{pct}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
        <div
          className={cn("h-full rounded-full transition-all", pct>=80?"bg-green-500":pct>=50?"bg-amber-500":"bg-red-500")}
          style={{width:`${pct}%`}}
        />
      </div>
    </div>
  );
}

function exportCSV(recipients: Recipient[]) {
  const headers = ["ID","Full Name","Phone","Email","Blood Group","City","Total Requests","Fulfilled","Registered","Last Active"];
  const rows = recipients.map(r=>[r.id,r.fullName,r.phone,r.email,r.bloodGroup,r.city,r.totalRequests,r.fulfilledRequests,formatDate(r.registeredAt),formatDate(r.lastActiveAt)]);
  const csv = [headers,...rows].map(r=>r.join(",")).join("\n");
  const blob = new Blob([csv],{type:"text/csv"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a"); a.href=url; a.download=`ibdms-recipients-${Date.now()}.csv`; a.click(); URL.revokeObjectURL(url);
}

export function RecipientsTable() {
  const { data: recipients, isLoading } = useRecipients();
  const [search, setSearch] = useState("");
  const [filterBlood, setFilterBlood] = useState<BloodGroup|"all">("all");
  const [filterCity, setFilterCity] = useState("all");
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 10;

  const cities = ["all", ...Array.from(new Set((recipients??[]).map(r=>r.city))).sort()];

  const filtered = (recipients??[]).filter(r=>{
    const matchSearch = !search || r.fullName.toLowerCase().includes(search.toLowerCase()) || r.email.toLowerCase().includes(search.toLowerCase()) || r.phone.includes(search);
    const matchBlood = filterBlood==="all" || r.bloodGroup===filterBlood;
    const matchCity = filterCity==="all" || r.city===filterCity;
    return matchSearch && matchBlood && matchCity;
  });

  const totalPages = Math.ceil(filtered.length/PAGE_SIZE);
  const paginated = filtered.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);
  const selectCls = "h-8 rounded-md border border-slate-200 bg-white text-xs text-slate-600 px-2 focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-400";

  return (
    <div id="recipients" className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center">
            <Users className="w-4 h-4 text-blue-600" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Recipient & History Logs</h2>
            <p className="text-xs text-slate-400">{(recipients??[]).length} total recipients</p>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <Input placeholder="Search recipients..." value={search} onChange={(e)=>{setSearch(e.target.value);setPage(1);}} className="pl-8 h-8 text-xs w-44" />
          </div>
          <select value={filterBlood} onChange={(e)=>{setFilterBlood(e.target.value as BloodGroup|"all");setPage(1);}} className={selectCls}>
            <option value="all">All Groups</option>
            {BLOOD_GROUPS.map(g=><option key={g} value={g}>{g}</option>)}
          </select>
          <select value={filterCity} onChange={(e)=>{setFilterCity(e.target.value);setPage(1);}} className={selectCls}>
            {cities.map(c=><option key={c} value={c}>{c==="all"?"All Cities":c}</option>)}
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
                {["Recipient","Contact","Blood","City","Requests","Fulfilment Rate","Registered","Last Active"].map(h=>(
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr><td colSpan={8} className="py-12 text-center text-slate-400 text-sm">No recipients match the current filters.</td></tr>
              ) : (
                paginated.map((rec, rowIdx) => (
                  <tr key={rec.id} className={cn("border-b border-slate-100 transition-colors hover:bg-slate-50", rowIdx%2===1 && "bg-slate-50/50")}>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center text-[10px] font-bold text-blue-600 shrink-0">
                          {rec.fullName.split(" ").map(n=>n[0]).slice(0,2).join("")}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-slate-900">{rec.fullName}</div>
                          <div className="text-[10px] text-slate-400 font-mono">{rec.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="text-xs text-slate-600">{rec.phone}</div>
                      <div className="text-xs text-slate-400 truncate max-w-[140px]">{rec.email}</div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-full text-xs font-bold bg-red-50 border-2 border-red-200 text-red-700">{rec.bloodGroup}</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600 whitespace-nowrap">{rec.city}</td>
                    <td className="px-4 py-3"><span className="text-sm font-bold text-slate-900">{rec.totalRequests}</span></td>
                    <td className="px-4 py-3 w-28"><FulfilmentBar total={rec.totalRequests} fulfilled={rec.fulfilledRequests} /></td>
                    <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">{formatDate(rec.registeredAt)}</td>
                    <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">{formatDate(rec.lastActiveAt)}</td>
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
              <button key={p} onClick={()=>setPage(p)} className={cn("h-7 w-7 text-xs rounded-md border transition-colors", p===page?"bg-red-600 border-red-600 text-white font-semibold":"border-slate-200 text-slate-500 hover:text-slate-800 bg-white")}>{p}</button>
            ))}
            <button onClick={()=>setPage(p=>Math.min(totalPages,p+1))} disabled={page===totalPages} className="h-7 px-2.5 text-xs rounded-md border border-slate-200 text-slate-500 hover:text-slate-800 disabled:opacity-40 disabled:cursor-not-allowed bg-white transition-colors">Next</button>
          </div>
        </div>
      )}
    </div>
  );
}
