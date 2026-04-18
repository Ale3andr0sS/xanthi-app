"use client";

import { motion } from "framer-motion";
import { useStore } from "@/store/useStore";
import { Car, ClipboardList, Accessibility, User, AlertTriangle, Construction } from "lucide-react";

const LEFT_TABS = [
  { id: "parking" as const, label: "Στάθμευση", icon: Car },
  { id: "reports" as const, label: "Αναφορές", icon: ClipboardList },
  { id: "construction" as const, label: "Έργα", icon: Construction },
];

const RIGHT_TABS = [
  { id: "accessibility" as const, label: "Προσβ.", icon: Accessibility },
  { id: "profile" as const, label: "Προφίλ", icon: User },
];

export function BottomNav() {
  const activeTab = useStore((s) => s.activeTab);
  const setActiveTab = useStore((s) => s.setActiveTab);

  const renderTab = (tab: { id: "parking" | "reports" | "accessibility" | "profile" | "construction"; label: string; icon: React.ElementType }) => {
    const isActive = activeTab === tab.id;
    const Icon = tab.icon;
    return (
      <button
        key={tab.id}
        onClick={() => setActiveTab(tab.id)}
        className="relative flex flex-col items-center justify-center gap-0.5 flex-1 py-1 transition-colors"
        aria-label={tab.label}
        role="tab"
        aria-selected={isActive}
      >
        {isActive && (
          <motion.div
            layoutId="activeTab"
            className="absolute -top-0.5 w-8 h-1 rounded-full bg-cyan-500"
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
          />
        )}
        <Icon
          className={`w-5 h-5 transition-colors ${
            isActive ? "text-primary" : "text-muted-foreground"
          }`}
        />
        <span
          className={`text-[10px] font-medium transition-colors ${
            isActive ? "text-primary" : "text-muted-foreground"
          }`}
        >
          {tab.label}
        </span>
      </button>
    );
  };

  const isSosActive = activeTab === "emergency";

  return (
    <nav className="absolute bottom-0 left-0 right-0 z-50 glass border-t border-border">
      <div className="relative flex items-center justify-around h-16 px-2">
        {/* Left tabs */}
        {LEFT_TABS.map(renderTab)}

        {/* SOS — raised center button */}
        <div className="relative flex flex-col items-center justify-center flex-1">
          <button
            onClick={() => setActiveTab("emergency")}
            aria-label="SOS"
            role="tab"
            aria-selected={isSosActive}
            className="absolute -top-6"
          >
            <motion.div
              whileTap={{ scale: 0.92 }}
              className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-colors ${
                isSosActive
                  ? "bg-red-500 shadow-red-500/50"
                  : "bg-red-600 hover:bg-red-500 shadow-red-600/40"
              }`}
            >
              {isSosActive ? (
                <motion.div
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                >
                  <AlertTriangle className="w-6 h-6 text-white" />
                </motion.div>
              ) : (
                <AlertTriangle className="w-6 h-6 text-white" />
              )}
            </motion.div>
            <span
              className={`block text-[10px] font-bold mt-1 transition-colors ${
                isSosActive ? "text-red-500" : "text-red-500/70"
              }`}
            >
              SOS
            </span>
          </button>
        </div>

        {/* Right tabs */}
        {RIGHT_TABS.map(renderTab)}
      </div>
    </nav>
  );
}
