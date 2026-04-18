"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { defibrillators, evStations, wasteBins } from "@/data/cityServices";

const LeafletCityServicesMap = dynamic(
  () => import("./LeafletCityServicesMap"),
  {
    ssr: false,
    loading: () => (
      <div className="h-full bg-muted animate-pulse flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    ),
  }
);

interface Layer {
  id: "def" | "ev" | "bins";
  label: string;
  icon: string;
  color: string;
  activeClass: string;
}

const LAYERS: Layer[] = [
  {
    id: "def",
    label: "Απινιδωτές",
    icon: "❤️",
    color: "#22c55e",
    activeClass: "bg-green-500 border-green-500 text-white",
  },
  {
    id: "ev",
    label: "Φόρτιση EV",
    icon: "⚡",
    color: "#3b82f6",
    activeClass: "bg-blue-500 border-blue-500 text-white",
  },
  {
    id: "bins",
    label: "Κάδοι",
    icon: "🗑️",
    color: "#f97316",
    activeClass: "bg-orange-500 border-orange-500 text-white",
  },
];

// Quick stats
const criticalBins = wasteBins.filter((b) => b.fillPercent >= 85).length;
const needsCheckDef = defibrillators.filter((d) => d.status === "needs_check").length;
const fullEv = evStations.filter((s) => s.availableSlots === 0).length;

export function CityServicesView() {
  const [active, setActive] = useState<Record<"def" | "ev" | "bins", boolean>>(
    { def: true, ev: true, bins: true }
  );

  const toggle = (id: "def" | "ev" | "bins") =>
    setActive((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="h-full flex flex-col">
      {/* Alert strip — show only when there are issues */}
      {(criticalBins > 0 || needsCheckDef > 0 || fullEv > 0) && (
        <div className="mx-3 mt-2 px-3 py-2 bg-red-500/10 border border-red-500/25 rounded-2xl flex flex-wrap gap-x-4 gap-y-1">
          {criticalBins > 0 && (
            <span className="text-red-400 text-xs">
              🗑️ <strong>{criticalBins}</strong> κάδοι &gt;85% πλήρεις
            </span>
          )}
          {needsCheckDef > 0 && (
            <span className="text-yellow-500 text-xs">
              ❤️ <strong>{needsCheckDef}</strong> απινιδωτές χρειάζονται έλεγχο
            </span>
          )}
          {fullEv > 0 && (
            <span className="text-red-400 text-xs">
              ⚡ <strong>{fullEv}</strong> σταθμοί φόρτισης πλήρεις
            </span>
          )}
        </div>
      )}

      {/* Layer toggles */}
      <div className="flex gap-2 px-3 py-2">
        {LAYERS.map((l) => (
          <button
            key={l.id}
            onClick={() => toggle(l.id)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
              active[l.id]
                ? l.activeClass
                : "bg-card border-border text-muted-foreground"
            }`}
          >
            <span>{l.icon}</span>
            <span className="hidden sm:inline">{l.label}</span>
            <span className="sm:hidden">{l.label.split(" ")[0]}</span>
          </button>
        ))}
      </div>

      {/* Map */}
      <div className="flex-1 mx-3 rounded-2xl overflow-hidden border border-border shadow-lg min-h-0">
        <LeafletCityServicesMap
          showDefibrillators={active.def}
          showEvCharging={active.ev}
          showBins={active.bins}
        />
      </div>

      {/* Legend */}
      <div className="mx-3 mt-2 mb-2 grid grid-cols-3 gap-2">
        {/* Defibrillators */}
        <div className="bg-card border border-border rounded-xl p-2 text-center">
          <p className="text-[10px] text-muted-foreground font-medium mb-1">Απινιδωτές</p>
          <p className="text-foreground font-bold text-sm">{defibrillators.length}</p>
          <div className="flex justify-center gap-1.5 mt-1">
            <span className="flex items-center gap-0.5 text-[9px] text-green-500">
              <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
              OK
            </span>
            <span className="flex items-center gap-0.5 text-[9px] text-yellow-500">
              <span className="w-2 h-2 rounded-full bg-yellow-500 inline-block" />
              Έλεγχος
            </span>
          </div>
        </div>

        {/* EV Stations */}
        <div className="bg-card border border-border rounded-xl p-2 text-center">
          <p className="text-[10px] text-muted-foreground font-medium mb-1">EV Φόρτιση</p>
          <p className="text-foreground font-bold text-sm">{evStations.length}</p>
          <div className="flex justify-center gap-1.5 mt-1">
            <span className="flex items-center gap-0.5 text-[9px] text-green-500">
              <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
              Ελεύθερο
            </span>
            <span className="flex items-center gap-0.5 text-[9px] text-red-500">
              <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
              Πλήρες
            </span>
          </div>
        </div>

        {/* Bins */}
        <div className="bg-card border border-border rounded-xl p-2 text-center">
          <p className="text-[10px] text-muted-foreground font-medium mb-1">Κάδοι</p>
          <p className="text-foreground font-bold text-sm">{wasteBins.length}</p>
          <div className="flex justify-center gap-1 mt-1 flex-wrap">
            <span className="flex items-center gap-0.5 text-[9px] text-green-500">
              <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />&lt;40%
            </span>
            <span className="flex items-center gap-0.5 text-[9px] text-yellow-500">
              <span className="w-2 h-2 rounded-full bg-yellow-500 inline-block" />~70%
            </span>
            <span className="flex items-center gap-0.5 text-[9px] text-red-500">
              <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />&gt;85%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
