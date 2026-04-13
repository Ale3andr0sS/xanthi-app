"use client";

import { motion } from "framer-motion";
import { useStore } from "@/store/useStore";
import {
  Shield, Bell, Globe, Moon, Sun, LogOut, ChevronRight,
  ClipboardList, Car, Star, User
} from "lucide-react";
import { Logo } from "../shared/Logo";
import { CityLabLogo } from "../shared/CityLabLogo";

export function ProfileView() {
  const darkMode = useStore((s) => s.darkMode);
  const toggleDarkMode = useStore((s) => s.toggleDarkMode);
  const reports = useStore((s) => s.reports);

  const settings = [
    {
      icon: Bell,
      label: "Ειδοποιήσεις",
      detail: "Ενεργές",
      action: () => {},
    },
    {
      icon: Globe,
      label: "Γλώσσα",
      detail: "Ελληνικά",
      action: () => {},
    },
    {
      icon: darkMode ? Sun : Moon,
      label: "Σκοτεινό θέμα",
      detail: darkMode ? "Ενεργό" : "Ανενεργό",
      action: toggleDarkMode,
    },
    {
      icon: LogOut,
      label: "Αποσύνδεση",
      detail: "",
      action: () => {},
      danger: true,
    },
  ];

  return (
    <div className="h-full overflow-y-auto">
      {/* Profile header */}
      <div className="px-4 pt-4 pb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center"
        >
          <div className="w-20 h-20 rounded-3xl overflow-hidden mb-3 shadow-lg shadow-primary/25 ring-2 ring-primary/20">
            <img
              src="/images/profile.jpg"
              alt="Γιώργος Καραντώνης"
              className="w-full h-full object-cover"
            />
          </div>
          <h2 className="text-lg font-bold">Γιώργος Καραντώνης</h2>
          <div className="flex items-center gap-1.5 mt-1">
            <Shield className="w-3.5 h-3.5 text-green-500" />
            <span className="text-xs text-green-600 dark:text-green-400 font-medium">
              Ταυτοποίηση μέσω TaxisNet
            </span>
          </div>
        </motion.div>
      </div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mx-4 mb-4 grid grid-cols-3 gap-2"
      >
        <div className="p-3 bg-card rounded-2xl border border-border text-center">
          <ClipboardList className="w-5 h-5 text-primary mx-auto mb-1" />
          <p className="text-lg font-bold">{reports.length}</p>
          <p className="text-[10px] text-muted-foreground">Αναφορές</p>
        </div>
        <div className="p-3 bg-card rounded-2xl border border-border text-center">
          <Car className="w-5 h-5 text-primary mx-auto mb-1" />
          <p className="text-lg font-bold">24</p>
          <p className="text-[10px] text-muted-foreground">Κρατήσεις</p>
        </div>
        <div className="p-3 bg-card rounded-2xl border border-border text-center">
          <Star className="w-5 h-5 text-yellow-500 mx-auto mb-1" />
          <p className="text-lg font-bold">4.8</p>
          <p className="text-[10px] text-muted-foreground">Βαθμολογία</p>
        </div>
      </motion.div>

      {/* Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mx-4 mb-4"
      >
        <h3 className="text-xs font-semibold text-muted-foreground mb-2 px-1">ΡΥΘΜΙΣΕΙΣ</h3>
        <div className="bg-card rounded-2xl border border-border overflow-hidden divide-y divide-border">
          {settings.map((item, i) => {
            const Icon = item.icon;
            return (
              <button
                key={i}
                onClick={item.action}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-muted/50 transition-colors"
              >
                <Icon className={`w-5 h-5 ${(item as any).danger ? "text-red-500" : "text-muted-foreground"}`} />
                <span className={`flex-1 text-left text-sm font-medium ${(item as any).danger ? "text-red-500" : ""}`}>
                  {item.label}
                </span>
                {item.detail && (
                  <span className="text-xs text-muted-foreground">{item.detail}</span>
                )}
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="px-4 pb-6"
      >
        {/* Divider */}
        <div className="border-t border-border mb-4" />

        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center justify-center gap-2">
            <Logo size={20} />
            <span className="text-xs font-semibold text-muted-foreground">City of Xanthi</span>
          </div>

          {/* City Lab Xanthi logo */}
          <div className="text-muted-foreground/60">
            <CityLabLogo width={120} />
          </div>

          <p className="text-[10px] text-muted-foreground">
            v2.0 · XCL 2026 3ο ΓΕΛ ΞΑΝΘΗΣ
          </p>
        </div>
      </motion.div>
    </div>
  );
}
