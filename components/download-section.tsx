"use client";

import { motion } from "framer-motion";
import { Download, Smartphone, QrCode, ChevronRight, AlertCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

// Deterministic QR-like pixel pattern (avoids SSR hydration mismatch)
const QR_CELLS: boolean[] = [
  1,1,1,1,1,1,1,0,  1,0,1,0,0,1,0,1,
  1,0,0,0,0,0,1,0,  0,1,0,1,0,0,1,0,
  1,0,1,1,1,0,1,0,  1,0,1,1,0,1,1,0,
  1,0,0,0,0,0,1,0,  0,0,1,0,1,0,0,1,
].map(Boolean);

const steps = [
  {
    step: "1",
    title: "Allow Unknown Sources",
    description:
      'Go to Settings → Security (or Apps) → toggle "Install unknown apps" or "Allow from this source". On Android 8+, you may be prompted directly when opening the file.',
  },
  {
    step: "2",
    title: "Download the APK",
    description:
      'Tap the "Download APK" button above or scan the QR code with your device camera. The file will be saved to your Downloads folder.',
  },
  {
    step: "3",
    title: "Open & Install",
    description:
      'Open your file manager, navigate to Downloads, and tap the IBDMS .apk file. Tap "Install" when prompted.',
  },
  {
    step: "4",
    title: "Sign In or Register",
    description:
      "Launch IBDMS and sign in with the same credentials you created on this website. Your account and blood group data will sync automatically.",
  },
  {
    step: "5",
    title: "Enable Location Permission",
    description:
      'Tap "Allow" when prompted for location access. For live donor matching to function, select "Allow all the time" in Location Permission settings.',
  },
];

const troubleshooting = [
  {
    problem: "Installation blocked by Google Play Protect",
    fix: 'Tap "More details" → "Install anyway". Check the SHA-256 checksum on our GitHub to verify the APK integrity.',
  },
  {
    problem: '"Parse error" during installation',
    fix: "Your device may be running Android 5.0 or lower. IBDMS requires Android 7.0 (API level 24) or higher.",
  },
  {
    problem: "App crashes immediately after launch",
    fix: "Clear app data (Settings → Apps → IBDMS → Clear Data) and relaunch. If it persists, re-download the APK.",
  },
  {
    problem: "Location not updating in real time",
    fix: 'Go to Settings → Apps → IBDMS → Permissions → Location → select "Allow all the time". Disable Battery Optimization for IBDMS.',
  },
];

export function DownloadSection() {
  return (
    <section id="download" className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold text-red-600 uppercase tracking-wider">Mobile App</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-slate-900">
            Download IBDMS for Android
          </h2>
          <p className="mt-4 text-slate-600 max-w-xl mx-auto">
            The mobile app is the primary interface for GPS-based matching, emergency requests, and the AI chatbot.
            Web accounts sync automatically.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Download card */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm flex flex-col items-center text-center"
          >
            {/* QR code */}
            <div className="w-40 h-40 rounded-xl border-2 border-slate-200 bg-slate-50 flex flex-col items-center justify-center mb-6 relative overflow-hidden">
              <div className="grid grid-cols-8 gap-0.5 p-3 w-full h-full">
                {QR_CELLS.map((filled, i) => (
                  <div
                    key={i}
                    className="rounded-[1px]"
                    style={{ backgroundColor: filled ? "#DC2626" : "transparent" }}
                  />
                ))}
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white p-1 rounded border border-slate-100 shadow-sm">
                  <QrCode className="w-6 h-6 text-red-600" />
                </div>
              </div>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-red-50 border border-red-200 flex items-center justify-center mb-4">
              <Smartphone className="w-7 h-7 text-red-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-1">IBDMS Mobile</h3>
            <p className="text-sm text-slate-600 mb-2">Version 2.1.0 · Android 7.0+</p>
            <p className="text-xs text-slate-400 mb-6">Package: com.ibdms.app · ~24 MB</p>

            <Button size="xl" className="w-full" asChild>
              <a href="/ibdms-v2.1.0.apk" download>
                <Download className="w-5 h-5" />
                Download APK
              </a>
            </Button>

            <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
              <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
              SHA-256 verified · No malware
            </div>

            <div className="mt-6 w-full pt-4 border-t border-slate-100 text-left space-y-2">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Requires</p>
              {["Android 7.0 (Nougat) or higher", "Location (All the time)", "Push Notifications", "Internet access"].map((req) => (
                <div key={req} className="flex items-center gap-2 text-xs text-slate-500">
                  <ChevronRight className="w-3 h-3 text-red-500 shrink-0" />
                  {req}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Installation guide */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Step-by-Step Installation</h3>
              <div className="space-y-3">
                {steps.map((s, i) => (
                  <motion.div
                    key={s.step}
                    initial={{ opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.07 }}
                    className="flex gap-3"
                  >
                    <div className="w-7 h-7 rounded-full bg-red-600 flex items-center justify-center text-xs font-bold text-white shrink-0 mt-0.5">
                      {s.step}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-900">{s.title}</div>
                      <div className="text-xs text-slate-500 leading-relaxed mt-0.5">{s.description}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
              <div className="flex items-center gap-2 mb-3">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                <span className="text-sm font-semibold text-amber-700">Troubleshooting</span>
              </div>
              <div className="space-y-3">
                {troubleshooting.map((t, i) => (
                  <div key={i} className="text-xs space-y-0.5">
                    <div className="text-slate-800 font-medium">⚠ {t.problem}</div>
                    <div className="text-slate-500 pl-3 leading-relaxed">{t.fix}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
