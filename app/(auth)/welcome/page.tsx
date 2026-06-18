"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Download, MapPin, MessageSquare, Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const appFeatures = [
  {
    icon: MapPin,
    title: "Live GPS Donor Matching",
    description: "Get matched with the nearest available donor in under 5 minutes using our progressive radius engine.",
  },
  {
    icon: MessageSquare,
    title: "RAG Medical Chatbot",
    description: "Ask our AI assistant anything about blood donation, eligibility, and post-donation care — 24/7.",
  },
  {
    icon: Zap,
    title: "Emergency Blood Requests",
    description: "Trigger emergency broadcast requests that notify all available donors in expanding radius zones.",
  },
];

export default function WelcomePage() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-lg"
    >
      <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-md text-center space-y-8">
        {/* Success icon */}
        <motion.div
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.2 }}
          className="flex justify-center"
        >
          <div className="w-20 h-20 rounded-full bg-green-50 border-2 border-green-200 flex items-center justify-center shadow-sm">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
        </motion.div>

        {/* Message */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="space-y-3"
        >
          <h1 className="text-2xl font-bold text-slate-900">
            Account Successfully Synchronized
          </h1>
          <p className="text-slate-600 text-sm leading-relaxed max-w-sm mx-auto">
            Your IBDMS account has been created and is synced with the mobile app database.
            Download the app to access the full system.
          </p>
        </motion.div>

        {/* App features */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="space-y-3 text-left"
        >
          {appFeatures.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.55 + i * 0.1 }}
              className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-200"
            >
              <div className="w-8 h-8 rounded-lg bg-red-50 border border-red-200 flex items-center justify-center shrink-0">
                <f.icon className="w-4 h-4 text-red-600" />
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-900">{f.title}</div>
                <div className="text-xs text-slate-500 leading-snug mt-0.5">{f.description}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="space-y-3"
        >
          <Button size="lg" className="w-full" asChild>
            <a href="#download">
              <Download className="w-4 h-4" />
              Download the Mobile App
            </a>
          </Button>
          <Button variant="ghost" size="sm" className="w-full text-slate-500" asChild>
            <Link href="/">
              Return to website
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
}
