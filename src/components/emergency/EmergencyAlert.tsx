"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { X, Phone, Navigation } from "lucide-react";
import { useStore } from "@/store/useStore";
import { emergencyConfig, emergencyCenters } from "@/data/emergency";

const LeafletEmergencyMap = dynamic(() => import("./LeafletEmergencyMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-black/30">
      <div className="w-7 h-7 border-2 border-white border-t-transparent rounded-full animate-spin" />
    </div>
  ),
});

const COLORS = {
  red: {
    grad: "from-red-950 via-red-900 to-red-950",
    ring: "ring-red-500",
    badge: "bg-red-500",
    btn: "bg-red-500 active:bg-red-400",
    pulse: "bg-red-500",
  },
  orange: {
    grad: "from-orange-950 via-orange-900 to-orange-950",
    ring: "ring-orange-500",
    badge: "bg-orange-500",
    btn: "bg-orange-500 active:bg-orange-400",
    pulse: "bg-orange-500",
  },
  yellow: {
    grad: "from-yellow-950 via-yellow-900 to-yellow-950",
    ring: "ring-yellow-400",
    badge: "bg-yellow-500",
    btn: "bg-yellow-500 active:bg-yellow-400",
    pulse: "bg-yellow-500",
  },
  blue: {
    grad: "from-blue-950 via-blue-900 to-blue-950",
    ring: "ring-blue-500",
    badge: "bg-blue-500",
    btn: "bg-blue-500 active:bg-blue-400",
    pulse: "bg-blue-500",
  },
} as const;

export function EmergencyAlert() {
  const panicActive = useStore((s) => s.panicActive);
  const emergencyType = useStore((s) => s.emergencyType);
  const dismissPanic = useStore((s) => s.dismissPanic);

  // Vibrate on open (mobile)
  useEffect(() => {
    if (panicActive && typeof navigator !== "undefined" && navigator.vibrate) {
      navigator.vibrate([500, 150, 500, 150, 500]);
    }
  }, [panicActive]);

  if (!emergencyType) return null;

  const config = emergencyConfig[emergencyType];
  const center = emergencyCenters[config.centerId];
  const c = COLORS[config.color];

  return (
    <AnimatePresence>
      {panicActive && (
        <motion.div
          key="emergency-alert"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className={`fixed inset-0 z-[9999] bg-gradient-to-b ${c.grad} flex flex-col overflow-hidden`}
        >
          {/* Pulsing border */}
          <motion.div
            className={`absolute inset-0 ring-4 ${c.ring} ring-inset pointer-events-none z-10`}
            animate={{ opacity: [1, 0.25, 1] }}
            transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Top bar */}
          <div className="relative z-20 flex items-center justify-between px-4 pt-12 pb-2">
            <div className="flex items-center gap-2">
              <motion.div
                className={`w-2.5 h-2.5 rounded-full ${c.pulse}`}
                animate={{ scale: [1, 1.6, 1], opacity: [1, 0.4, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              />
              <span className="text-white/60 text-[10px] font-bold tracking-widest uppercase">
                Δήμος Ξάνθης — Έκτακτη Ανάγκη
              </span>
            </div>
            <button onClick={dismissPanic} className="text-white/40 hover:text-white/80 p-1 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Icon + title */}
          <div className="relative z-20 px-4 pb-2 text-center">
            <motion.div
              className="text-5xl mb-2 select-none"
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
            >
              {config.icon}
            </motion.div>
            <span className={`inline-block px-3 py-0.5 rounded-full ${c.badge} text-white text-[11px] font-bold tracking-wider mb-1.5`}>
              {config.shortLabel}
            </span>
            <h1 className="text-white font-bold text-xl leading-tight">{config.label}</h1>
            <p className="text-white/65 text-sm mt-1 leading-snug">{config.description}</p>
          </div>

          {/* Map */}
          <div className="relative z-20 mx-4 rounded-2xl overflow-hidden h-44 flex-shrink-0">
            <LeafletEmergencyMap emergencyType={emergencyType} />
            {/* Route info pill */}
            <div className="absolute bottom-2 left-2 right-2 bg-black/65 backdrop-blur-sm rounded-xl px-3 py-2 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <Navigation className="w-3.5 h-3.5 text-white flex-shrink-0" />
                <span className="text-white text-xs font-bold">{config.distanceKm}</span>
                <span className="text-white/50 text-xs">· {config.estimatedMinutes}</span>
              </div>
              <span className="text-white/80 text-xs font-medium truncate">{center.name}</span>
            </div>
          </div>

          {/* Instructions */}
          <div className="relative z-20 mx-4 mt-3 bg-white/8 border border-white/10 rounded-2xl p-3 flex-shrink-0">
            <p className="text-white/40 text-[10px] font-bold uppercase tracking-wider mb-2">
              Οδηγίες
            </p>
            <ul className="space-y-1.5">
              {config.instructions.map((step, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span
                    className={`w-5 h-5 rounded-full ${c.badge} text-white text-[10px] font-bold flex-shrink-0 flex items-center justify-center mt-0.5`}
                  >
                    {i + 1}
                  </span>
                  <span className="text-white/75 text-xs leading-snug">{step}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action buttons */}
          <div className="relative z-20 mt-auto px-4 pb-10 pt-3 flex flex-col gap-2">
            <a
              href={`tel:${center.phone.replace(/\s/g, "")}`}
              className={`flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl ${c.btn} text-white font-bold text-sm transition-colors`}
            >
              <Phone className="w-4 h-4" />
              {center.name} — {center.phone}
            </a>
            <button
              onClick={dismissPanic}
              className="w-full py-3 rounded-2xl bg-white/10 hover:bg-white/15 text-white/70 font-medium text-sm transition-colors"
            >
              Κατανόησα
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
