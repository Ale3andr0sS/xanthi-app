"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { accessibilityPoints } from "@/data/accessibility";
import { AlertTriangle, Flag, BarChart3 } from "lucide-react";
import { toast } from "sonner";
import { CityServicesView } from "./CityServicesView";

const LeafletAccessibilityMap = dynamic(
  () => import("./LeafletAccessibilityMap"),
  {
    ssr: false,
    loading: () => (
      <div className="h-full bg-muted animate-pulse flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-muted-foreground text-sm">Φόρτωση χάρτη...</p>
        </div>
      </div>
    ),
  }
);

const filters = [
  { id: "all", label: "Όλα", icon: "🗺️" },
  { id: "ramp", label: "Ράμπες", icon: "♿" },
  { id: "blind_guide", label: "Οδηγοί Τυφλών", icon: "🦯" },
  { id: "disabled_parking", label: "Θέσεις ΑμεΑ", icon: "🅿️" },
];

type SubTab = "accessibility" | "services";

export function AccessibilityView() {
  const [subTab, setSubTab] = useState<SubTab>("accessibility");
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredPoints =
    activeFilter === "all"
      ? accessibilityPoints
      : accessibilityPoints.filter((p) => p.type === activeFilter);

  const handleQuickAction = (action: string) => {
    toast.info(
      action === "problem"
        ? "Φόρμα αναφοράς προσβασιμότητας"
        : "Φόρμα καταγγελίας παράνομης στάθμευσης",
      { description: "Η αναφορά σας θα διαβιβαστεί στον Δήμο Ξάνθης." }
    );
  };

  return (
    <div className="h-full flex flex-col">
      {/* Sub-tab toggle */}
      <div className="flex mx-3 mt-2 p-0.5 bg-muted rounded-xl flex-shrink-0">
        <button
          onClick={() => setSubTab("accessibility")}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-all ${
            subTab === "accessibility"
              ? "bg-card text-primary shadow-sm"
              : "text-muted-foreground"
          }`}
        >
          ♿ Προσβασιμότητα
        </button>
        <button
          onClick={() => setSubTab("services")}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-all ${
            subTab === "services"
              ? "bg-card text-primary shadow-sm"
              : "text-muted-foreground"
          }`}
        >
          🏙️ Υπηρεσίες Πόλης
        </button>
      </div>

      <AnimatePresence mode="wait">
        {subTab === "services" ? (
          <motion.div
            key="services"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="flex-1 min-h-0"
          >
            <CityServicesView />
          </motion.div>
        ) : (
          <motion.div
            key="accessibility"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="flex-1 min-h-0 flex flex-col"
          >
            {/* Stats banner */}
            <div className="mx-3 mt-2 p-3 rounded-2xl bg-gradient-to-r from-primary to-primary/80 text-white">
              <div className="flex items-center gap-2 mb-1">
                <BarChart3 className="w-4 h-4 text-cyan-300" />
                <span className="text-xs font-medium text-cyan-200">Στατιστικά Ξάνθης</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span><span className="font-bold">247</span> ράμπες</span>
                <span className="text-white/30">·</span>
                <span><span className="font-bold">12</span> ενεργές αναφορές</span>
                <span className="text-white/30">·</span>
                <span><span className="font-bold">89%</span> ικανοποίηση</span>
              </div>
            </div>

            {/* Filters */}
            <div className="flex gap-2 px-3 py-2 overflow-x-auto">
              {filters.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setActiveFilter(f.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all border ${
                    activeFilter === f.id
                      ? "bg-primary text-white border-primary"
                      : "bg-card border-border hover:border-primary/30"
                  }`}
                >
                  <span className="mr-1">{f.icon}</span>{f.label}
                </button>
              ))}
            </div>

            {/* Map */}
            <div className="flex-1 mx-3 mb-2 rounded-2xl overflow-hidden shadow-lg border border-border min-h-0">
              <LeafletAccessibilityMap points={filteredPoints} />
            </div>

            {/* Quick actions */}
            <div className="px-3 pb-2 grid grid-cols-2 gap-2">
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={() => handleQuickAction("problem")}
                className="p-3 bg-card rounded-2xl border border-border shadow-sm hover:shadow-md transition-all text-left"
              >
                <div className="w-9 h-9 rounded-xl bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center mb-2">
                  <AlertTriangle className="w-5 h-5 text-yellow-600" />
                </div>
                <p className="text-xs font-semibold leading-tight">Αναφορά Προβλήματος Προσβασιμότητας</p>
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={() => handleQuickAction("illegal")}
                className="p-3 bg-card rounded-2xl border border-border shadow-sm hover:shadow-md transition-all text-left"
              >
                <div className="w-9 h-9 rounded-xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center mb-2">
                  <Flag className="w-5 h-5 text-red-600" />
                </div>
                <p className="text-xs font-semibold leading-tight">Καταγγελία Παράνομης Στάθμευσης σε Ράμπα</p>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
