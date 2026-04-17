"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cityEvents, eventCategories, CityEvent } from "@/data/events";
import { Calendar, MapPin, Heart, Users } from "lucide-react";
import { toast } from "sonner";
import { formatDate } from "@/lib/utils";

export function EventsView() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [interested, setInterested] = useState<Set<string>>(new Set());

  const filteredEvents = activeFilter === "all"
    ? cityEvents
    : cityEvents.filter((e) => e.category === activeFilter);

  const toggleInterested = (eventId: string) => {
    setInterested((prev) => {
      const next = new Set(prev);
      if (next.has(eventId)) {
        next.delete(eventId);
        toast.info("Αφαιρέθηκε από τα ενδιαφέροντα");
      } else {
        next.add(eventId);
        toast.success("Προστέθηκε στα ενδιαφέροντα!", {
          description: "Θα λάβετε υπενθύμιση πριν την εκδήλωση.",
        });
      }
      return next;
    });
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="px-4 pt-3 pb-1">
        <h2 className="text-lg font-bold">Εκδηλώσεις</h2>
        <p className="text-xs text-muted-foreground">{filteredEvents.length} εκδηλώσεις στην Ξάνθη</p>
      </div>

      {/* Category filters */}
      <div className="flex gap-2 px-3 py-2 overflow-x-auto">
        {eventCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveFilter(cat.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all border ${
              activeFilter === cat.id
                ? "bg-primary text-white border-primary"
                : "bg-card border-border hover:border-primary/30"
            }`}
          >
            <span className="mr-1">{cat.emoji}</span>{cat.label}
          </button>
        ))}
      </div>

      {/* Events list */}
      <div className="flex-1 overflow-y-auto px-3 pb-20 space-y-3">
        {filteredEvents.map((event, index) => {
          const isInterested = interested.has(event.id);
          const isPast = event.date < new Date();
          const isUpcoming = !isPast && event.date.getTime() - Date.now() < 7 * 24 * 60 * 60 * 1000;

          return (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden"
            >
              {/* Event image/banner placeholder */}
              <div className={`h-28 flex items-center justify-center relative ${
                isPast ? "bg-muted" : "bg-gradient-to-br from-primary/10 via-cyan-500/10 to-primary/5"
              }`}>
                <span className="text-5xl">{event.emoji}</span>

                {/* Date badge */}
                <div className="absolute top-2 left-2 bg-white dark:bg-card rounded-xl px-2.5 py-1.5 shadow-md border border-border">
                  <p className="text-[10px] font-bold text-primary leading-none">
                    {event.date.toLocaleDateString("el-GR", { month: "short" }).toUpperCase()}
                  </p>
                  <p className="text-lg font-bold leading-none mt-0.5">
                    {event.date.getDate()}
                  </p>
                </div>

                {/* Status badges */}
                {isUpcoming && (
                  <div className="absolute top-2 right-2 bg-cyan-500 text-white px-2 py-0.5 rounded-lg text-[9px] font-bold">
                    ΣΎΝΤΟΜΑ
                  </div>
                )}
                {isPast && (
                  <div className="absolute top-2 right-2 bg-muted-foreground/30 text-white px-2 py-0.5 rounded-lg text-[9px] font-bold">
                    ΟΛΟΚΛΗΡΩΘΗΚΕ
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-3">
                <h3 className="font-bold text-sm mb-1">{event.title}</h3>

                <div className="flex items-center gap-3 mb-2">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-muted-foreground" />
                    <span className="text-[10px] text-muted-foreground">
                      {formatDate(event.date)}
                      {event.endDate && ` — ${formatDate(event.endDate)}`}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1 mb-2">
                  <MapPin className="w-3 h-3 text-muted-foreground" />
                  <span className="text-[10px] text-muted-foreground">{event.location}</span>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-2">
                  {event.description}
                </p>

                {/* Action bar */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Users className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-medium">
                      {(event.interested + (isInterested ? 1 : 0)).toLocaleString()} ενδιαφέρονται
                    </span>
                  </div>

                  <button
                    onClick={() => toggleInterested(event.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all active:scale-95 ${
                      isInterested
                        ? "bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400"
                        : "bg-muted hover:bg-muted/80 text-muted-foreground"
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${isInterested ? "fill-current" : ""}`} />
                    {isInterested ? "Με ενδιαφέρει" : "Ενδιαφέρομαι"}
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
