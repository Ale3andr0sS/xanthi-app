"use client";

import { motion } from "framer-motion";
import { useStore } from "@/store/useStore";
import { ArrowLeft, MapPin, Shield, MessageCircle, ImagePlus, CheckCircle2, Loader2, Circle } from "lucide-react";
import { formatDateTime } from "@/lib/utils";

const statusIcon = {
  completed: <CheckCircle2 className="w-5 h-5 text-green-500" />,
  active: <Loader2 className="w-5 h-5 text-yellow-500 animate-spin" />,
  pending: <Circle className="w-5 h-5 text-gray-300 dark:text-gray-600" />,
};

export function ReportDetail() {
  const reports = useStore((s) => s.reports);
  const selectedReport = useStore((s) => s.selectedReport);
  const setSelectedReport = useStore((s) => s.setSelectedReport);

  const report = reports.find((r) => r.id === selectedReport);
  if (!report) return null;

  return (
    <motion.div
      initial={{ x: 300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 300, opacity: 0 }}
      transition={{ type: "spring", damping: 25 }}
      className="h-full flex flex-col"
    >
      {/* Header */}
      <div className="px-4 pt-3 pb-2 flex items-center gap-3">
        <button
          onClick={() => setSelectedReport(null)}
          className="w-8 h-8 rounded-full bg-muted flex items-center justify-center"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="flex-1">
          <h2 className="font-semibold text-sm">{report.title}</h2>
          <p className="text-[10px] text-muted-foreground">{report.id}</p>
        </div>
        <div className="flex items-center gap-1 px-2 py-1 bg-green-100 dark:bg-green-900/30 rounded-lg">
          <Shield className="w-3 h-3 text-green-600" />
          <span className="text-[10px] font-medium text-green-700 dark:text-green-400">TaxisNet</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        {/* Photo placeholder */}
        <div className="w-full h-40 bg-gradient-to-br from-primary/10 to-cyan-500/10 rounded-2xl mb-4 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-8 h-8 text-primary/40 mx-auto" />
            <p className="text-xs text-muted-foreground mt-1">{report.street}</p>
          </div>
        </div>

        {/* Description */}
        <div className="mb-4">
          <h3 className="font-semibold text-sm mb-1">Περιγραφή</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{report.description}</p>
        </div>

        {/* Location */}
        <div className="flex items-center gap-2 mb-6 p-3 bg-muted rounded-xl">
          <MapPin className="w-4 h-4 text-primary" />
          <span className="text-sm">{report.street}, Ξάνθη</span>
        </div>

        {/* Timeline */}
        <h3 className="font-semibold text-sm mb-3">Πορεία αναφοράς</h3>
        <div className="relative">
          {report.timeline.map((entry, index) => (
            <div key={index} className="flex gap-3 mb-0 relative">
              {/* Line */}
              {index < report.timeline.length - 1 && (
                <div className={`absolute left-[9.5px] top-6 w-0.5 h-full ${
                  entry.status === "completed" ? "bg-green-500" : "bg-gray-200 dark:bg-gray-700"
                }`} />
              )}
              {/* Icon */}
              <div className="shrink-0 relative z-10 bg-card">
                {statusIcon[entry.status]}
              </div>
              {/* Content */}
              <div className="pb-5 flex-1">
                <p className={`text-sm font-medium ${entry.status === "pending" ? "text-muted-foreground" : ""}`}>
                  {entry.label}
                </p>
                {entry.detail && (
                  <p className="text-xs text-cyan-600 dark:text-cyan-400 mt-0.5">{entry.detail}</p>
                )}
                {entry.date && (
                  <p className="text-[10px] text-muted-foreground mt-0.5">
                    {formatDateTime(entry.date)}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex gap-2 mt-4">
          <button className="flex-1 py-2.5 bg-muted hover:bg-muted/80 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2">
            <MessageCircle className="w-4 h-4" />
            Σχόλιο
          </button>
          <button className="flex-1 py-2.5 bg-muted hover:bg-muted/80 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2">
            <ImagePlus className="w-4 h-4" />
            Φωτογραφία
          </button>
        </div>
      </div>
    </motion.div>
  );
}
