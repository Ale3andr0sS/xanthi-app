"use client";

import { useStore } from "@/store/useStore";
import { Moon, Sun, Bell } from "lucide-react";
import { Logo } from "./Logo";

export function AppHeader() {
  const activeTab = useStore((s) => s.activeTab);
  const mobilityView = useStore((s) => s.mobilityView);
  const reportsView = useStore((s) => s.reportsView);

  const getTitle = () => {
    if (activeTab === "parking") return mobilityView === "transit" ? "Μετακινήσεις" : "Στάθμευση";
    if (activeTab === "reports") return reportsView === "events" ? "Εκδηλώσεις" : "Αναφορές";
    if (activeTab === "accessibility") return "Προσβασιμότητα";
    return "Προφίλ";
  };
  const darkMode = useStore((s) => s.darkMode);
  const toggleDarkMode = useStore((s) => s.toggleDarkMode);

  return (
    <header className="flex items-center justify-between px-5 h-12 bg-card border-b border-border">
      <div className="flex items-center gap-2">
        <Logo size={24} />
        <h1 className="font-semibold text-sm text-foreground">
          {getTitle()}
        </h1>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => {}}
          className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-muted transition-colors"
          aria-label="Ειδοποιήσεις"
        >
          <Bell className="w-4 h-4 text-muted-foreground" />
        </button>
        <button
          onClick={toggleDarkMode}
          className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-muted transition-colors"
          aria-label="Εναλλαγή θέματος"
        >
          {darkMode ? (
            <Sun className="w-4 h-4 text-yellow-400" />
          ) : (
            <Moon className="w-4 h-4 text-muted-foreground" />
          )}
        </button>
      </div>
    </header>
  );
}
