"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useStore } from "@/store/useStore";
import { ParkingSpot } from "@/data/parking";
import { motion, AnimatePresence } from "framer-motion";
import { formatTime } from "@/lib/utils";
import { MapPin, Navigation, X, Timer, Car, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

const LeafletMap = dynamic(
  () => import("./LeafletMap"),
  {
    ssr: false,
    loading: () => (
      <div className="h-full bg-muted animate-pulse flex items-center justify-center rounded-2xl">
        <div className="text-center">
          <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-muted-foreground text-sm">Φόρτωση χάρτη...</p>
        </div>
      </div>
    ),
  }
);

export default function ParkingMap() {
  const [selectedSpot, setSelectedSpot] = useState<ParkingSpot | null>(null);

  const spots = useStore((s) => s.spots);
  const activeBooking = useStore((s) => s.activeBooking);
  const bookingTimer = useStore((s) => s.bookingTimer);
  const bookSpot = useStore((s) => s.bookSpot);
  const cancelBooking = useStore((s) => s.cancelBooking);
  const arriveAtSpot = useStore((s) => s.arriveAtSpot);
  const tickTimer = useStore((s) => s.tickTimer);
  const expireBooking = useStore((s) => s.expireBooking);

  // Timer effect
  useEffect(() => {
    if (!activeBooking) return;
    const interval = setInterval(() => {
      const currentTimer = useStore.getState().bookingTimer;
      if (currentTimer <= 1) {
        expireBooking();
        toast.error("Η κράτηση έληξε", {
          description: "Ο χρόνος κράτησης εξαντλήθηκε.",
        });
        clearInterval(interval);
      } else {
        tickTimer();
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [activeBooking, tickTimer, expireBooking]);

  const handleBook = (spot: ParkingSpot) => {
    bookSpot(spot.id);
    setSelectedSpot(null);
    toast.success("Επιτυχής κράτηση!", {
      description: `Η θέση ${spot.name} δεσμεύτηκε. Έχετε 10 λεπτά.`,
    });
  };

  const handleArrive = () => {
    arriveAtSpot();
    toast("Η θέση σας ταυτοποιήθηκε αυτόματα μέσω contactless", {
      icon: "✅",
      duration: 4000,
    });
  };

  const handleCancel = () => {
    cancelBooking();
    toast.info("Η κράτηση ακυρώθηκε");
  };

  const bookedSpot = activeBooking ? spots.find((s) => s.id === activeBooking) : null;

  return (
    <div className="h-full flex flex-col relative">
      {/* Active booking banner */}
      <AnimatePresence>
        {bookedSpot && (
          <motion.div
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -60, opacity: 0 }}
            className="mx-3 mt-2 mb-1 p-3 rounded-2xl bg-gradient-to-r from-yellow-500 to-amber-500 text-white shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Timer className="w-5 h-5" />
                <div>
                  <p className="text-xs font-medium opacity-80">Ενεργή κράτηση · {bookedSpot.name}</p>
                  <p className="text-2xl font-bold tabular-nums">{formatTime(bookingTimer)}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleArrive}
                  className="px-3 py-1.5 bg-white/20 hover:bg-white/30 rounded-xl text-xs font-semibold transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5 inline mr-1" />
                  Προσομοίωση Άφιξης
                </button>
                <button
                  onClick={handleCancel}
                  className="p-1.5 bg-white/20 hover:bg-white/30 rounded-xl transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Legend */}
      <div className="flex items-center gap-3 px-4 py-2">
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="text-[10px] text-muted-foreground">Διαθέσιμη</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <span className="text-[10px] text-muted-foreground">Δεσμευμένη</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <span className="text-[10px] text-muted-foreground">Κατειλημμένη</span>
        </div>
        <div className="ml-auto text-[10px] text-muted-foreground font-medium">
          {spots.filter((s) => s.status === "available").length} διαθέσιμες
        </div>
      </div>

      {/* Map */}
      <div className="flex-1 mx-3 mb-2 rounded-2xl overflow-hidden shadow-lg border border-border">
        <LeafletMap
          spots={spots}
          onSpotClick={setSelectedSpot}
          onBookFromPopup={handleBook}
          activeBooking={activeBooking}
        />
      </div>

      {/* Bottom sheet for selected spot */}
      <AnimatePresence>
        {selectedSpot && !activeBooking && (
          <motion.div
            initial={{ y: 200, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 200, opacity: 0 }}
            transition={{ type: "spring", damping: 25 }}
            className="absolute bottom-[70px] left-3 right-3 p-4 bg-card rounded-2xl shadow-2xl border border-border z-[40]"
          >
            <button
              onClick={() => setSelectedSpot(null)}
              className="absolute top-3 right-3 w-7 h-7 rounded-full bg-muted flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-start gap-3">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                selectedSpot.status === "available" ? "bg-green-100 dark:bg-green-900/30" :
                selectedSpot.status === "reserved" ? "bg-yellow-100 dark:bg-yellow-900/30" :
                "bg-red-100 dark:bg-red-900/30"
              }`}>
                <Car className={`w-6 h-6 ${
                  selectedSpot.status === "available" ? "text-green-600" :
                  selectedSpot.status === "reserved" ? "text-yellow-600" :
                  "text-red-600"
                }`} />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">{selectedSpot.name}</h3>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {selectedSpot.street}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Απόσταση: {selectedSpot.distance}
                </p>
              </div>
            </div>

            {selectedSpot.status === "available" ? (
              <button
                onClick={() => handleBook(selectedSpot)}
                className="w-full mt-4 py-3 bg-primary hover:bg-primary/90 text-white font-semibold rounded-xl
                           transition-all active:scale-[0.98] shadow-lg shadow-primary/25"
              >
                Κράτηση Θέσης
              </button>
            ) : (
              <div className="mt-4 py-3 bg-muted rounded-xl text-center text-sm text-muted-foreground font-medium">
                {selectedSpot.status === "reserved" ? "Η θέση είναι δεσμευμένη" : "Η θέση είναι κατειλημμένη"}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
