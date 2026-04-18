"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, CheckCircle, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/store/useStore";
import { emergencyConfig } from "@/data/emergency";
import type { EmergencyType } from "@/data/emergency";

const TYPES: EmergencyType[] = ["medical", "fire", "civil_protection", "police"];

const TYPE_STYLES: Record<string, string> = {
  red: "border-red-500/30 bg-red-500/10 data-[active=true]:bg-red-500 data-[active=true]:border-red-500 data-[active=true]:text-white text-red-400",
  orange: "border-orange-500/30 bg-orange-500/10 data-[active=true]:bg-orange-500 data-[active=true]:border-orange-500 data-[active=true]:text-white text-orange-400",
  yellow: "border-yellow-500/30 bg-yellow-500/10 data-[active=true]:bg-yellow-500 data-[active=true]:border-yellow-500 data-[active=true]:text-white text-yellow-400",
  blue: "border-blue-500/30 bg-blue-500/10 data-[active=true]:bg-blue-500 data-[active=true]:border-blue-500 data-[active=true]:text-white text-blue-400",
};

export function EmergencyView() {
  const triggerPanic = useStore((s) => s.triggerPanic);

  const [selected, setSelected] = useState<EmergencyType | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    if (!selected) return;
    const config = emergencyConfig[selected];
    triggerPanic(selected);
    toast.error(`${config.icon} ΕΚΤΑΚΤΗ ΑΝΑΓΚΗ: ${config.label}`, {
      description: "Η ειδοποίηση εστάλη σε όλους τους πολίτες",
      duration: 6000,
    });
    setSent(true);
    setConfirming(false);
    setTimeout(() => {
      setSent(false);
      setSelected(null);
    }, 3500);
  };

  return (
    <div className="h-full overflow-y-auto">
      <div className="px-4 py-4 space-y-4">

        {/* Header */}
        <div className="text-center pt-2 pb-1">
          <div className="w-16 h-16 rounded-full bg-red-500/12 border border-red-500/30 flex items-center justify-center mx-auto mb-3">
            <ShieldAlert className="w-8 h-8 text-red-500" />
          </div>
          <h2 className="text-foreground font-bold text-lg">Κέντρο Έκτακτης Ανάγκης</h2>
          <p className="text-muted-foreground text-xs mt-1 leading-snug">
            Αποστολή άμεσης ειδοποίησης σε όλους τους πολίτες του Δήμου Ξάνθης
          </p>
        </div>

        {/* Warning banner */}
        <div className="bg-red-500/8 border border-red-500/25 rounded-2xl p-3 flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
          <p className="text-red-400 text-xs leading-snug">
            Χρήση <strong>μόνο</strong> σε πραγματική έκτακτη ανάγκη. Η ειδοποίηση αποστέλλεται άμεσα και ταυτόχρονα σε όλους τους χρήστες της εφαρμογής.
          </p>
        </div>

        {/* Emergency type grid */}
        <div>
          <p className="text-muted-foreground text-[11px] font-semibold uppercase tracking-wider mb-2.5 px-0.5">
            Επιλογή Τύπου
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            {TYPES.map((type) => {
              const cfg = emergencyConfig[type];
              const styles = TYPE_STYLES[cfg.color];
              const isActive = selected === type;
              return (
                <button
                  key={type}
                  data-active={isActive}
                  onClick={() => {
                    setSelected(type);
                    setConfirming(false);
                  }}
                  className={`border rounded-2xl p-3.5 text-left transition-all ${styles}`}
                >
                  <div className="text-2xl mb-1.5 leading-none">{cfg.icon}</div>
                  <div className="text-xs font-bold leading-snug">{cfg.label}</div>
                  <div className="text-[10px] opacity-60 mt-0.5">{cfg.distanceKm} · {cfg.estimatedMinutes}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Send / confirm flow */}
        <AnimatePresence mode="wait">
          {sent ? (
            <motion.div
              key="sent"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="bg-green-500/10 border border-green-500/30 rounded-2xl p-4 flex items-center gap-3"
            >
              <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
              <div>
                <p className="text-green-400 font-semibold text-sm">Ειδοποίηση Εστάλη</p>
                <p className="text-green-400/60 text-xs">Όλοι οι πολίτες ειδοποιήθηκαν</p>
              </div>
            </motion.div>
          ) : selected && !confirming ? (
            <motion.div
              key="send-btn"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
            >
              {/* Panic button — big red */}
              <motion.button
                onClick={() => setConfirming(true)}
                whileTap={{ scale: 0.97 }}
                className="w-full py-5 rounded-2xl bg-red-500 hover:bg-red-600 active:bg-red-700 text-white font-bold text-base transition-colors flex flex-col items-center gap-1 shadow-lg shadow-red-500/30"
              >
                <AlertTriangle className="w-6 h-6" />
                <span>ΑΠΟΣΤΟΛΗ ΕΙΔΟΠΟΙΗΣΗΣ</span>
                <span className="text-red-200 text-xs font-normal">{emergencyConfig[selected].label}</span>
              </motion.button>
            </motion.div>
          ) : selected && confirming ? (
            <motion.div
              key="confirm"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="bg-card border border-border rounded-2xl p-4 space-y-3"
            >
              <p className="text-foreground font-semibold text-sm text-center">
                Επιβεβαίωση Αποστολής
              </p>
              <p className="text-muted-foreground text-xs text-center leading-snug">
                Θέλετε να αποστείλετε ειδοποίηση{" "}
                <strong className="text-foreground">{emergencyConfig[selected].label}</strong>{" "}
                σε όλους τους πολίτες;
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setConfirming(false)}
                  className="flex-1 py-2.5 rounded-xl bg-muted text-muted-foreground text-sm font-medium"
                >
                  Ακύρωση
                </button>
                <button
                  onClick={handleSend}
                  className="flex-1 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white text-sm font-bold transition-colors"
                >
                  Αποστολή
                </button>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Bottom spacer */}
        <div className="h-4" />
      </div>
    </div>
  );
}
