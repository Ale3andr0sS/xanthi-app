"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { busRoutes, getNextArrivals } from "@/data/transit";
import { Bus, Clock, MapPin, AlertTriangle } from "lucide-react";

const LeafletTransitMap = dynamic(() => import("./LeafletTransitMap"), {
  ssr: false,
  loading: () => (
    <div className="h-full bg-muted animate-pulse flex items-center justify-center rounded-2xl">
      <div className="text-center">
        <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-muted-foreground text-sm">Φόρτωση χάρτη...</p>
      </div>
    </div>
  ),
});

const filters = [
  { id: "all", label: "Όλες" },
  ...busRoutes.map((r) => ({ id: r.id, label: `Γρ. ${r.number}` })),
];

export function TransitView() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedRoute, setSelectedRoute] = useState<string | null>(null);

  const statusConfig = {
    operational: { label: "Ενεργή", color: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" },
    delayed: { label: "Καθυστέρηση", color: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400" },
    cancelled: { label: "Ακυρώθηκε", color: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400" },
  };

  return (
    <div className="h-full flex flex-col">
      {/* Route filters */}
      <div className="flex gap-2 px-3 py-2 overflow-x-auto">
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => { setActiveFilter(f.id); setSelectedRoute(null); }}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all border ${
              activeFilter === f.id
                ? "bg-primary text-white border-primary"
                : "bg-card border-border hover:border-primary/30"
            }`}
          >
            {f.id !== "all" && (
              <span
                className="inline-block w-2 h-2 rounded-full mr-1.5"
                style={{ backgroundColor: busRoutes.find((r) => r.id === f.id)?.color }}
              />
            )}
            {f.label}
          </button>
        ))}
      </div>

      {/* Map */}
      <div className="flex-1 mx-3 mb-2 rounded-2xl overflow-hidden shadow-lg border border-border">
        <LeafletTransitMap routes={busRoutes} activeFilter={activeFilter} />
      </div>

      {/* Route cards */}
      <div className="px-3 pb-2 space-y-2 max-h-[180px] overflow-y-auto">
        {(activeFilter === "all" ? busRoutes : busRoutes.filter((r) => r.id === activeFilter)).map((route) => {
          const arrivals = getNextArrivals(route);
          const status = statusConfig[route.status];
          return (
            <motion.div
              key={route.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 bg-card rounded-2xl border border-border shadow-sm"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-white font-bold text-sm"
                    style={{ backgroundColor: route.color }}
                  >
                    {route.number}
                  </div>
                  <div>
                    <h3 className="text-xs font-bold">{route.name}</h3>
                    <p className="text-[10px] text-muted-foreground">{route.frequency}</p>
                  </div>
                </div>
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${status.color}`}>
                  {route.status === "delayed" && <AlertTriangle className="w-2.5 h-2.5 inline mr-0.5" />}
                  {status.label}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-muted-foreground" />
                  <span className="text-[10px] text-muted-foreground">Επόμενο:</span>
                  <span className="text-[10px] font-semibold text-primary">{arrivals[0]}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-muted-foreground" />
                  <span className="text-[10px] text-muted-foreground">{route.stops.length} στάσεις</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
