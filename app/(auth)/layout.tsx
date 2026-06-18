import Link from "next/link";
import { Droplets } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Background grid */}
      <div className="fixed inset-0 bg-grid opacity-60 pointer-events-none" />
      <div className="fixed inset-0 radial-glow-crimson pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-4 sm:px-6 h-16 border-b border-slate-200 bg-white shadow-sm">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-7 h-7 rounded-lg bg-red-50 border border-red-200 flex items-center justify-center">
            <Droplets className="w-3.5 h-3.5 text-red-600" />
          </div>
          <span className="font-bold text-slate-900 text-sm">
            IB<span className="text-red-600">DMS</span>
          </span>
        </Link>
        <span className="text-xs text-slate-400">Unified Authentication Gateway</span>
      </header>

      {/* Main */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-12">
        {children}
      </main>

      <footer className="relative z-10 py-4 text-center text-xs text-slate-400 border-t border-slate-200 bg-white">
        © 2026 IBDMS · Your data is encrypted and securely synced with the mobile app.
      </footer>
    </div>
  );
}
