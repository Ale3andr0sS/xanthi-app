"use client";

import { ReactNode } from "react";
import { BottomNav } from "./BottomNav";
import { AppHeader } from "./AppHeader";

export function DeviceFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-cyan-50 dark:from-slate-950 dark:via-slate-900 dark:to-blue-950 p-4">
      {/* Phone frame */}
      <div className="relative w-full max-w-[430px] h-[932px] max-h-[95vh] bg-card rounded-[3rem] shadow-2xl shadow-black/20 border border-border overflow-hidden">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[140px] h-[32px] bg-black rounded-b-3xl z-[60]" />
        {/* Status bar area */}
        <div className="h-[52px] bg-card" />

        {/* App header */}
        <AppHeader />

        {/* Content */}
        <div className="h-[calc(100%-52px-48px-64px)] overflow-y-auto overflow-x-hidden">
          {children}
        </div>

        {/* Bottom nav */}
        <BottomNav />

        {/* Home indicator */}
        <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-foreground/20 rounded-full" />
      </div>
    </div>
  );
}
