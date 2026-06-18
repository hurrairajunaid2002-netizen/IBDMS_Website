"use client";

import { Activity, Heart, CheckCircle, Zap, Users, TrendingUp } from "lucide-react";
import { useKpiData } from "@/hooks/use-admin-data";
import { SkeletonCard } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface KpiCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ElementType;
  accent?: "red" | "green" | "amber" | "blue";
  live?: boolean;
}

function KpiCard({ title, value, subtitle, icon: Icon, accent = "red", live }: KpiCardProps) {
  const accentMap = {
    red:   { icon: "bg-red-50 border-red-200 text-red-600",   ring: "hover:border-red-300",   bg: "hover:shadow-red-100/60" },
    green: { icon: "bg-green-50 border-green-200 text-green-600", ring: "hover:border-green-300", bg: "hover:shadow-green-100/60" },
    amber: { icon: "bg-amber-50 border-amber-200 text-amber-600", ring: "hover:border-amber-300", bg: "hover:shadow-amber-100/60" },
    blue:  { icon: "bg-blue-50 border-blue-200 text-blue-600",   ring: "hover:border-blue-300",   bg: "hover:shadow-blue-100/60" },
  };
  const colors = accentMap[accent];

  return (
    <div className={cn(
      "rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-md",
      colors.ring, colors.bg
    )}>
      <div className="flex items-start justify-between mb-4">
        <div className={cn("w-10 h-10 rounded-lg border flex items-center justify-center", colors.icon)}>
          <Icon className="w-5 h-5" />
        </div>
        {live && (
          <div className="flex items-center gap-1.5 text-[10px] font-semibold text-green-600">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 pulse-dot" />
            LIVE
          </div>
        )}
      </div>
      <div className="text-3xl font-bold text-slate-900 tabular-nums">{value}</div>
      <div className="text-sm text-slate-600 mt-1">{title}</div>
      {subtitle && <div className="text-xs text-slate-400 mt-0.5">{subtitle}</div>}
    </div>
  );
}

export function KpiCards() {
  const { data, isLoading } = useKpiData();

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
        {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    );
  }

  if (!data) return null;

  const cards = [
    { title: "Active Requests",  value: data.activeRequests,                       subtitle: "Currently scanning",  icon: Activity,    accent: "red" as const,   live: true },
    { title: "Available Donors", value: data.availableDonors,                      subtitle: "Verified & ready",    icon: Heart,       accent: "green" as const, live: true },
    { title: "Total Donations",  value: data.completedDonations.toLocaleString(), subtitle: "All time",            icon: CheckCircle, accent: "blue" as const },
    { title: "Fulfilled Today",  value: data.requestsFulfilledToday,               subtitle: "Last 24 hours",       icon: TrendingUp,  accent: "green" as const },
    { title: "Total Users",      value: data.totalUsers,                           subtitle: "Donors + recipients", icon: Users,       accent: "amber" as const },
    { title: "API Response",     value: `${data.serverResponseMs}ms`,              subtitle: "Server latency",      icon: Zap,
      accent: data.serverResponseMs < 100 ? "green" as const : "amber" as const, live: true },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
      {cards.map((card, i) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: i * 0.06 }}
        >
          <KpiCard {...card} />
        </motion.div>
      ))}
    </div>
  );
}
