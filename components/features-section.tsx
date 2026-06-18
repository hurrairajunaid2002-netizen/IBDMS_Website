"use client";

import { motion } from "framer-motion";
import { Radar, MessageSquare, MapPin, Clock, Shield, Smartphone } from "lucide-react";

const features = [
  {
    icon: Radar,
    title: "Progressive Radius Matching",
    description:
      "Automated 5km → 15km → 30km radius expansion ensures donors are always found, even in less-populated areas.",
    tag: "Core Engine",
  },
  {
    icon: MessageSquare,
    title: "RAG Medical Chatbot",
    description:
      "An AI-powered assistant with retrieval-augmented generation guides donors through eligibility, preparation, and post-donation care.",
    tag: "AI-Powered",
  },
  {
    icon: MapPin,
    title: "Live GPS Tracking",
    description:
      "Real-time donor location broadcasting and hospital-centric radius calculations for maximum match speed and precision.",
    tag: "Real-Time",
  },
  {
    icon: Clock,
    title: "< 5 Minute Match Time",
    description:
      "Our notification pipeline and donor readiness system guarantees sub-5-minute match times for critical requests.",
    tag: "Performance",
  },
  {
    icon: Shield,
    title: "60-Day Medical Lockout",
    description:
      "Automated donor lockout system enforces WHO-recommended 60-day recovery periods to protect donor health.",
    tag: "Safety",
  },
  {
    icon: Smartphone,
    title: "Cross-Platform Sync",
    description:
      "Unified authentication between the web portal and mobile app ensures a single seamless identity across all platforms.",
    tag: "Unified",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold text-red-600 uppercase tracking-wider">System Architecture</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-slate-900">
            Built for Emergency-Grade Reliability
          </h2>
          <p className="mt-4 text-slate-600 max-w-xl mx-auto">
            Every component of IBDMS is engineered to function flawlessly under the pressure of critical medical emergencies.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md hover:border-red-200 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-lg bg-red-50 border border-red-200 flex items-center justify-center group-hover:bg-red-100 transition-colors">
                  <feature.icon className="w-5 h-5 text-red-600" />
                </div>
                <span className="text-xs text-slate-400 border border-slate-200 rounded-full px-2 py-0.5 bg-white">
                  {feature.tag}
                </span>
              </div>
              <h3 className="text-base font-semibold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
