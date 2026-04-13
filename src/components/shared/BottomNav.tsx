"use client";

import { motion } from "framer-motion";
import { useStore } from "@/store/useStore";
import { Car, ClipboardList, Accessibility, User } from "lucide-react";

const tabs = [
  { id: "parking" as const, label: "Στάθμευση", icon: Car },
  { id: "reports" as const, label: "Αναφορές", icon: ClipboardList },
  { id: "accessibility" as const, label: "Προσβασιμότητα", icon: Accessibility },
  { id: "profile" as const, label: "Προφίλ", icon: User },
];

export function BottomNav() {
  const activeTab = useStore((s) => s.activeTab);
  const setActiveTab = useStore((s) => s.setActiveTab);

  return (
    <nav className="absolute bottom-0 left-0 right-0 z-50 glass border-t border-border">
      <div className="flex items-center justify-around h-16 px-2">
        {tabs.map((tab) => {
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
        })}
      </div>
    </nav>
  );
}
