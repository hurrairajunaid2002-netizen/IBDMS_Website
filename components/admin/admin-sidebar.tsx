"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Activity, Users, Heart,
  LogOut, Droplets, Menu, X, ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { adminLogoutAction } from "@/app/actions/admin-auth";

const navItems = [
  { href: "/admin/dashboard", icon: LayoutDashboard, label: "Dashboard",      id: "overview" },
  { href: "/admin/dashboard#requests", icon: Activity,        label: "Live Requests", id: "requests", badge: "LIVE" },
  { href: "/admin/dashboard#donors",   icon: Heart,           label: "Donor Registry",id: "donors" },
  { href: "/admin/dashboard#recipients", icon: Users,         label: "Recipient Logs",id: "recipients" },
];

export function AdminSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className={cn(
        "flex items-center gap-3 px-4 h-16 border-b border-slate-200 shrink-0 bg-white",
        collapsed && "justify-center"
      )}>
        <div className="w-8 h-8 rounded-lg bg-red-50 border border-red-200 flex items-center justify-center shrink-0">
          <Droplets className="w-4 h-4 text-red-600" />
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <div className="font-bold text-slate-900 text-sm leading-tight">
              IB<span className="text-red-600">DMS</span>
            </div>
            <div className="text-[10px] text-slate-400 leading-tight">Admin Portal</div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto bg-white">
        {!collapsed && (
          <div className="px-2 py-1 mb-2">
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Command Center</span>
          </div>
        )}
        {navItems.map((item) => {
          const isActive = pathname === item.href || (pathname.includes("dashboard") && item.id === "overview");
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 group",
                collapsed ? "justify-center" : "",
                isActive
                  ? "bg-red-50 text-red-700 border border-red-200 shadow-sm"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              )}
            >
              <item.icon className={cn(
                "w-4 h-4 shrink-0",
                isActive ? "text-red-600" : "text-slate-400 group-hover:text-slate-600"
              )} />
              {!collapsed && (
                <>
                  <span className="flex-1 font-medium">{item.label}</span>
                  {item.badge && (
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-red-600 text-white">
                      {item.badge}
                    </span>
                  )}
                  {isActive && <ChevronRight className="w-3 h-3 text-red-400" />}
                </>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-slate-200 shrink-0 bg-white">
        <form action={adminLogoutAction}>
          <button
            type="submit"
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-500 hover:text-red-600 hover:bg-red-50 transition-all duration-200",
              collapsed ? "justify-center" : ""
            )}
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {!collapsed && <span>Sign Out</span>}
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className={cn(
        "hidden lg:flex flex-col bg-white border-r border-slate-200 transition-all duration-300 shrink-0 relative",
        collapsed ? "w-16" : "w-64"
      )}>
        <SidebarContent />
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute top-20 -right-3 z-10 w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-700 hover:border-red-200 transition-colors shadow-sm"
        >
          <ChevronRight className={cn("w-3 h-3 transition-transform", collapsed ? "" : "rotate-180")} />
        </button>
      </aside>

      {/* Mobile header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 h-14 bg-white border-b border-slate-200 flex items-center px-4 gap-3 shadow-sm">
        <button
          onClick={() => setMobileOpen(true)}
          className="p-1.5 rounded-md text-slate-500 hover:text-slate-700 hover:bg-slate-100"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2">
          <Droplets className="w-4 h-4 text-red-600" />
          <span className="font-bold text-sm text-slate-900">IB<span className="text-red-600">DMS</span> Admin</span>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="relative w-64 bg-white border-r border-slate-200 flex flex-col shadow-xl">
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100"
            >
              <X className="w-4 h-4" />
            </button>
            <SidebarContent />
          </div>
        </div>
      )}
    </>
  );
}
