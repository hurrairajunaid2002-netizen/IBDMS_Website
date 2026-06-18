"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, EyeOff, ShieldCheck, Lock } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { adminLoginAction } from "@/app/actions/admin-auth";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" size="lg" disabled={pending}>
      {pending ? (
        <span className="flex items-center gap-2">
          <span className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
          Verifying credentials...
        </span>
      ) : (
        <span className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4" />
          Authenticate
        </span>
      )}
    </Button>
  );
}

export default function AdminLoginPage() {
  const [state, action] = useActionState(adminLoginAction, {});
  const [showPw, setShowPw] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 relative">
      <div className="fixed inset-0 bg-grid opacity-60 pointer-events-none" />
      <div className="fixed inset-0 radial-glow-crimson pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md px-4"
      >
        {/* Restricted banner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-6 flex items-center gap-2 px-3 py-2 rounded-lg border border-red-200 bg-red-50 text-xs text-red-700"
        >
          <Lock className="w-3.5 h-3.5 shrink-0" />
          Restricted area — Authorized IBDMS administrators only
        </motion.div>

        <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-md">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 w-14 h-14 rounded-2xl bg-red-50 border border-red-200 flex items-center justify-center shadow-sm">
              <ShieldCheck className="w-7 h-7 text-red-600" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Admin Portal</h1>
            <p className="text-sm text-slate-500 mt-1.5">
              IBDMS Command Center — Sign in to monitor the system
            </p>
          </div>

          {state.error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700"
            >
              {state.error}
            </motion.div>
          )}

          <form action={action} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="username">Administrator Username</Label>
              <Input id="username" name="username" placeholder="admin" autoComplete="username" autoFocus />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password" name="password"
                  type={showPw ? "text" : "password"}
                  placeholder="••••••••••••" autoComplete="current-password" className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <SubmitButton />
          </form>

          <div className="mt-6 pt-4 border-t border-slate-100 text-center">
            <Link href="/" className="text-xs text-slate-400 hover:text-slate-600 transition-colors">
              ← Return to public website
            </Link>
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-slate-400">
          All admin sessions are logged and audited for security compliance.
        </p>
      </motion.div>
    </div>
  );
}
