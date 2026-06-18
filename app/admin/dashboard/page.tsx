import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { KpiCards } from "@/components/admin/kpi-cards";
import { RequestsStream } from "@/components/admin/requests-stream";
import { DonorsTable } from "@/components/admin/donors-table";
import { RecipientsTable } from "@/components/admin/recipients-table";
import { SkeletonCard, SkeletonTable } from "@/components/ui/skeleton";

export default async function AdminDashboardPage() {
  const cookieStore = await cookies();
  const adminToken = cookieStore.get("ibdms_admin_token");

  if (!adminToken?.value) {
    redirect("/admin/login");
  }

  const now = new Date().toLocaleString("en-PK", {
    timeZone: "Asia/Karachi",
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Page header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900">System Overview</h1>
            <p className="text-sm text-slate-400 mt-0.5">
              Real-time monitoring dashboard · {now} PKT
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500 px-3 py-1.5 rounded-lg border border-slate-200 bg-white shadow-sm">
            <span className="w-2 h-2 rounded-full bg-green-500 pulse-dot" />
            All systems operational · Auto-refresh active
          </div>
        </div>

        {/* KPI Row */}
        <section>
          <Suspense
            fallback={
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
                {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
              </div>
            }
          >
            <KpiCards />
          </Suspense>
        </section>

        {/* Live Requests */}
        <section>
          <Suspense
            fallback={
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <SkeletonTable rows={6} />
              </div>
            }
          >
            <RequestsStream />
          </Suspense>
        </section>

        {/* Data tables */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <Suspense
            fallback={
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <SkeletonTable rows={6} />
              </div>
            }
          >
            <DonorsTable />
          </Suspense>

          <Suspense
            fallback={
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <SkeletonTable rows={6} />
              </div>
            }
          >
            <RecipientsTable />
          </Suspense>
        </div>

        <footer className="pb-4 text-center text-xs text-slate-400">
          IBDMS Admin Portal · Read-only mode · Data sourced from FastAPI backend
        </footer>
      </div>
    </div>
  );
}
