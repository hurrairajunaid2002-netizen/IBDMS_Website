import Link from "next/link";
import { Droplets, GitBranch, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-red-50 border border-red-200 flex items-center justify-center">
                <Droplets className="w-3.5 h-3.5 text-red-600" />
              </div>
              <span className="font-bold text-slate-900">
                IB<span className="text-red-600">DMS</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-xs">
              Intelligent Blood Donation Management System. A research project connecting donors and recipients through technology.
            </p>
            <div className="flex gap-3">
              <a href="mailto:ibdms@university.edu.pk" className="text-slate-400 hover:text-slate-600 transition-colors">
                <Mail className="w-4 h-4" />
              </a>
              <a href="https://github.com/ibdms" className="text-slate-400 hover:text-slate-600 transition-colors">
                <GitBranch className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Platform */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Platform</h4>
            <nav className="space-y-2">
              {[
                { label: "Features",       href: "#features" },
                { label: "Awareness Hub",  href: "#awareness" },
                { label: "Download App",   href: "#download" },
                { label: "Sign In",        href: "/login" },
                { label: "Create Account", href: "/signup" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="block text-sm text-slate-500 hover:text-slate-800 transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Admin */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Administration</h4>
            <nav className="space-y-2">
              {[
                { label: "Admin Portal",    href: "/admin/login" },
                { label: "System Dashboard", href: "/admin/dashboard" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="block text-sm text-slate-500 hover:text-slate-800 transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="mt-4 p-3 rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-500">
              <strong className="text-slate-700">Admin Access</strong>
              <br />
              Restricted to authorized IBDMS administrators only.
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <span>© 2026 IBDMS — Final Year Project. All rights reserved.</span>
          <span>Built with Next.js 16 · FastAPI · React Native</span>
        </div>
      </div>
    </footer>
  );
}
