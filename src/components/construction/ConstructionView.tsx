"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { constructionSites } from "@/data/construction";
import { AlertTriangle, Construction, BarChart3 } from "lucide-react";
import { toast } from "sonner";

const LeafletConstructionMap = dynamic(
  () => import("./LeafletConstructionMap"),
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
  { id: "construction", label: "Έργα", icon: "🚧" },
  { id: "derelict", label: "Ετοιμόρροπα", icon: "🏚️" },
];

export function ConstructionView() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredSites =
    activeFilter === "all"
      ? constructionSites
      : constructionSites.filter((s) => s.type === activeFilter);

  const constructionCount = constructionSites.filter((s) => s.type === "construction").length;
  const derelictCount = constructionSites.filter((s) => s.type === "derelict").length;
  const dangerousCount = constructionSites.filter((s) => s.status === "dangerous").length;

  const handleQuickAction = (action: "construction" | "derelict") => {
    toast.info(
      action === "construction"
        ? "Αναφορά νέου έργου / εργασίας"
        : "Καταγγελία ετοιμόρροπου κτιρίου",
      { description: "Η αναφορά σας θα διαβιβαστεί στον Δήμο Ξάνθης." }
    );
  };

  return (
    <div className="h-full flex flex-col">
      {/* Stats banner */}
      <div className="mx-3 mt-2 p-3 rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 text-white flex-shrink-0">
        <div className="flex items-center gap-2 mb-1">
          <BarChart3 className="w-4 h-4 text-yellow-200" />
          <span className="text-xs font-medium text-yellow-100">Έργα & Επικίνδυνα Κτίρια</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span><span className="font-bold">{constructionCount}</span> έργα</span>
          <span className="text-white/30">·</span>
          <span><span className="font-bold">{derelictCount}</span> ετοιμόρροπα</span>
          <span className="text-white/30">·</span>
          <span><span className="font-bold">{dangerousCount}</span> επικίνδυνα</span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2 px-3 py-2 overflow-x-auto flex-shrink-0">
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
        <LeafletConstructionMap sites={filteredSites} />
      </div>

      {/* Quick actions */}
      <div className="px-3 pb-2 grid grid-cols-2 gap-2 flex-shrink-0">
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => handleQuickAction("construction")}
          className="p-3 bg-card rounded-2xl border border-border shadow-sm hover:shadow-md transition-all text-left"
        >
          <div className="w-9 h-9 rounded-xl bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center mb-2">
            <Construction className="w-5 h-5 text-orange-600" />
          </div>
          <p className="text-xs font-semibold leading-tight">Αναφορά Εργασίας / Έργου</p>
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => handleQuickAction("derelict")}
          className="p-3 bg-card rounded-2xl border border-border shadow-sm hover:shadow-md transition-all text-left"
        >
          <div className="w-9 h-9 rounded-xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center mb-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
          </div>
          <p className="text-xs font-semibold leading-tight">Καταγγελία Ετοιμόρροπου Κτιρίου</p>
        </motion.button>
      </div>
    </div>
  );
}
