"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { BloodGroupBadge } from "@/components/ui/badge";
import { BLOOD_GROUPS, BLOOD_COMPATIBILITY, type BloodGroup } from "@/lib/utils";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

const eligibilityItems = [
  {
    id: "age",
    question: "Are you between 17 and 65 years of age?",
    detail: "The standard eligible age for whole blood donation is 17–65 years. First-time donors over 60 may need physician clearance.",
    required: true,
  },
  {
    id: "weight",
    question: "Do you weigh at least 50 kg (110 lbs)?",
    detail: "A minimum body weight of 50 kg is required to safely donate a standard 450 mL unit of blood.",
    required: true,
  },
  {
    id: "hemoglobin",
    question: "Is your haemoglobin level at or above 12.5 g/dL?",
    detail: "A quick finger-prick test at the donation centre verifies this. If you are anaemic, donation will be deferred.",
    required: true,
  },
  {
    id: "lockout",
    question: "Has it been at least 60 days since your last whole blood donation?",
    detail: "WHO and Pakistan's NBSB recommend a minimum 60-day (8-week) interval between whole blood donations to allow full haemoglobin recovery.",
    required: true,
  },
  {
    id: "illness",
    question: "Are you currently free from fever, cold, or active infection?",
    detail: "Any active illness, even mild flu-like symptoms, defers donation until full recovery — typically 7–14 days after symptom resolution.",
    required: true,
  },
  {
    id: "medication",
    question: "Have you NOT taken aspirin or blood thinners in the last 48 hours?",
    detail: "Aspirin affects platelet function. Donors who took aspirin must wait 48 hours; those on warfarin or heparin are deferred indefinitely.",
    required: true,
  },
  {
    id: "travel",
    question: "Have you NOT travelled to a malaria-endemic region in the last 12 months?",
    detail: "Travel to malaria-risk zones (most of South Asia, Africa) mandates a 12-month deferral to prevent transfusion-transmitted malaria.",
    required: false,
  },
  {
    id: "tattoo",
    question: "Was any recent tattoo or piercing done more than 6 months ago?",
    detail: "Fresh tattoos and piercings carry hepatitis B/C risk. A 6-month deferral applies unless performed under certified sterile conditions.",
    required: false,
  },
];

function BloodCompatibilityTool() {
  const [selected, setSelected] = useState<BloodGroup | null>(null);
  const compat = selected ? BLOOD_COMPATIBILITY[selected] : null;

  return (
    <div className="space-y-6">
      <p className="text-sm text-slate-600 mb-4">
        Click your blood type to instantly see who you can donate to and receive from.
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        {BLOOD_GROUPS.map((g) => (
          <BloodGroupBadge
            key={g}
            group={g}
            selected={selected === g}
            onClick={() => setSelected(selected === g ? null : g)}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {selected && compat && (
          <motion.div
            key={selected}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Can donate to */}
              <div className="rounded-xl border border-green-200 bg-green-50 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                  <span className="text-xs font-semibold text-green-700 uppercase tracking-wide">
                    Can Donate To
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {BLOOD_GROUPS.map((g) => (
                    <span
                      key={g}
                      className={`inline-flex items-center justify-center w-10 h-10 rounded-full text-xs font-bold border-2 transition-all duration-200 ${
                        compat.canDonateTo.includes(g)
                          ? "bg-green-600 border-green-600 text-white shadow-sm"
                          : "bg-white border-slate-200 text-slate-300"
                      }`}
                    >
                      {g}
                    </span>
                  ))}
                </div>
              </div>

              {/* Can receive from */}
              <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <AlertCircle className="w-4 h-4 text-blue-600 shrink-0" />
                  <span className="text-xs font-semibold text-blue-700 uppercase tracking-wide">
                    Can Receive From
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {BLOOD_GROUPS.map((g) => (
                    <span
                      key={g}
                      className={`inline-flex items-center justify-center w-10 h-10 rounded-full text-xs font-bold border-2 transition-all duration-200 ${
                        compat.canReceiveFrom.includes(g)
                          ? "bg-blue-600 border-blue-600 text-white shadow-sm"
                          : "bg-white border-slate-200 text-slate-300"
                      }`}
                    >
                      {g}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {selected === "O-" && (
              <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                <span><strong>O-</strong> is the universal donor — compatible with all 8 blood types. Extremely valuable in emergencies when patient blood type is unknown.</span>
              </div>
            )}
            {selected === "AB+" && (
              <div className="flex items-start gap-2 p-3 rounded-lg bg-blue-50 border border-blue-200 text-xs text-blue-700">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-blue-600" />
                <span><strong>AB+</strong> is the universal recipient — can receive blood from all 8 types. AB+ plasma is also universally compatible for transfusion.</span>
              </div>
            )}
          </motion.div>
        )}

        {!selected && (
          <motion.p
            key="prompt"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-sm text-slate-400 py-4"
          >
            Select a blood type above to view compatibility
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function EligibilityChecklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const allRequired = eligibilityItems.filter((i) => i.required);
  const passedRequired = allRequired.filter((i) => checked[i.id]);
  const eligiblePercent = Math.round((passedRequired.length / allRequired.length) * 100);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-600">
          Check each item that applies to you to assess your pre-donation eligibility.
        </p>
        <div className="shrink-0 text-right">
          <div className={`text-2xl font-bold ${eligiblePercent === 100 ? "text-green-600" : eligiblePercent > 60 ? "text-amber-600" : "text-slate-400"}`}>
            {eligiblePercent}%
          </div>
          <div className="text-xs text-slate-400">eligible</div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            eligiblePercent === 100 ? "bg-green-500" : eligiblePercent > 60 ? "bg-amber-500" : "bg-red-500"
          }`}
          style={{ width: `${eligiblePercent}%` }}
        />
      </div>

      <Accordion type="multiple" className="space-y-1">
        {eligibilityItems.map((item) => (
          <AccordionItem key={item.id} value={item.id} className="border border-slate-200 rounded-lg overflow-hidden bg-white">
            <div className="flex items-start gap-3 px-4 py-3">
              <button
                onClick={() => setChecked((c) => ({ ...c, [item.id]: !c[item.id] }))}
                className={`mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 transition-all cursor-pointer ${
                  checked[item.id]
                    ? "bg-green-500 border-green-500"
                    : "border-slate-300 hover:border-red-400 bg-white"
                }`}
                aria-label={`Toggle ${item.question}`}
              >
                {checked[item.id] && <CheckCircle2 className="w-3 h-3 text-white" />}
              </button>
              <AccordionTrigger className="flex-1 py-0 text-left">
                <span className="text-sm font-medium leading-snug pr-2 text-slate-800">
                  {item.question}
                  {item.required && (
                    <span className="ml-1 text-red-500 text-xs">*</span>
                  )}
                </span>
              </AccordionTrigger>
            </div>
            <AccordionContent className="px-4 pb-3 pt-0 ml-8 bg-slate-50">
              {item.detail}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      {eligiblePercent === 100 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center gap-3 p-4 rounded-xl bg-green-50 border border-green-200"
        >
          <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
          <div>
            <div className="text-sm font-semibold text-green-700">You appear eligible to donate!</div>
            <div className="text-xs text-slate-600 mt-0.5">
              This is a pre-screening tool only. Final eligibility is determined by a certified phlebotomist at the donation site.
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

export function AwarenessHub() {
  const [activeTab, setActiveTab] = useState<"compat" | "eligibility">("compat");

  return (
    <section id="awareness" className="py-24 bg-white relative">
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-xs font-semibold text-red-600 uppercase tracking-wider">Awareness Hub</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-slate-900">
            Know Before You Donate
          </h2>
          <p className="mt-4 text-slate-600 max-w-xl mx-auto">
            Use our interactive tools to check blood compatibility and pre-screen your donation eligibility in seconds.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm"
        >
          {/* Tab switcher */}
          <div className="flex border-b border-slate-200 mb-8 gap-1">
            {[
              { key: "compat", label: "Blood Compatibility Tool" },
              { key: "eligibility", label: "Pre-Eligibility Checklist" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as "compat" | "eligibility")}
                className={`relative pb-3 px-2 text-sm font-medium transition-colors ${
                  activeTab === tab.key
                    ? "text-slate-900"
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                {tab.label}
                {activeTab === tab.key && (
                  <motion.div
                    layoutId="awareness-tab-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-600 rounded-full"
                  />
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {activeTab === "compat" ? (
              <motion.div
                key="compat"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.2 }}
              >
                <BloodCompatibilityTool />
              </motion.div>
            ) : (
              <motion.div
                key="eligibility"
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
              >
                <EligibilityChecklist />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
