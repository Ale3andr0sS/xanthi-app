"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/store/useStore";
import {
  Shield, Bell, Globe, Moon, Sun, LogOut, ChevronRight,
  ClipboardList, Car, Star, Wallet, CreditCard, Bus, ParkingCircle,
  Nfc, Plus, Eye, EyeOff
} from "lucide-react";
import { Logo } from "../shared/Logo";
import { CityLabLogo } from "../shared/CityLabLogo";
import { DimosLogo } from "../shared/DimosLogo";
import { toast } from "sonner";

// Wallet card data
const walletCards = [
  {
    id: "parking",
    name: "Κάρτα Στάθμευσης",
    type: "Στάθμευση",
    number: "**** **** **** 4721",
    credits: 12.50,
    unit: "€",
    color: "from-primary via-blue-700 to-blue-900",
    icon: ParkingCircle,
    nfc: true,
  },
  {
    id: "transit",
    name: "Κάρτα ΜΜΜ",
    type: "Μέσα Μαζικής Μεταφοράς",
    number: "**** **** **** 8934",
    credits: 8.40,
    unit: "€",
    color: "from-cyan-500 via-cyan-600 to-teal-700",
    icon: Bus,
    nfc: true,
  },
];

function NfcPaymentModal({ card, onClose }: { card: typeof walletCards[0]; onClose: () => void }) {
  const Icon = card.icon;
  return (
    <div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center animate-fade-in"
      style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)" }}
    >
      {/* Card type label */}
      <div className="flex items-center gap-2 mb-6 animate-slide-up">
        <Icon className="w-5 h-5 text-cyan-400" />
        <span className="text-white/70 text-sm font-medium">{card.name}</span>
      </div>

      {/* Pulsing NFC rings - CSS animations for perf */}
      <div className="relative flex items-center justify-center mb-6">
        <div className="absolute w-32 h-32 rounded-full border-2 border-cyan-400/30 animate-ping" style={{ animationDuration: "2.5s" }} />
        <div className="absolute w-24 h-24 rounded-full border-2 border-cyan-400/40 animate-ping" style={{ animationDuration: "2.5s", animationDelay: "0.4s" }} />
        <div className="absolute w-16 h-16 rounded-full border-2 border-cyan-400/50 animate-ping" style={{ animationDuration: "2s", animationDelay: "0.2s" }} />
        <div className="w-16 h-16 rounded-full bg-cyan-500/20 flex items-center justify-center animate-pulse-soft">
          <Nfc className="w-8 h-8 text-cyan-400" />
        </div>
      </div>

      <p className="text-xl font-bold text-white animate-slide-up">
        Αναμονή πληρωμής...
      </p>
      <p className="text-sm text-white/50 mt-2 animate-slide-up">
        Πλησιάστε στο τερματικό NFC
      </p>

      {/* Balance */}
      <div className="mt-8 text-center animate-fade-in">
        <p className="text-white/40 text-[10px] uppercase tracking-widest">Υπόλοιπο κάρτας</p>
        <p className="text-3xl font-bold text-white tabular-nums mt-1">
          {card.credits.toFixed(2)}<span className="text-lg ml-0.5 text-white/60">{card.unit}</span>
        </p>
      </div>

      {/* Dimos logo */}
      <div className="mt-8 opacity-30 animate-fade-in">
        <DimosLogo size={50} color="white" />
      </div>

      {/* Cancel */}
      <button
        onClick={onClose}
        className="mt-6 px-8 py-3 bg-white/10 hover:bg-white/20 rounded-2xl text-sm text-white font-semibold transition-colors animate-fade-in"
      >
        Ακύρωση
      </button>
    </div>
  );
}

function WalletCard({ card, index, nfcActive, onActivateNfc }: {
  card: typeof walletCards[0];
  index: number;
  nfcActive: boolean;
  onActivateNfc: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`relative w-full rounded-2xl bg-gradient-to-br ${card.color} text-white shadow-lg overflow-hidden
                  ${nfcActive ? "ring-2 ring-white/50 ring-offset-2 ring-offset-transparent" : ""}`}
      style={{ minHeight: "170px" }}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full border-[20px] border-white/20" />
        <div className="absolute -right-4 -bottom-12 w-40 h-40 rounded-full border-[16px] border-white/10" />
      </div>

      {/* Dimos Xanthis logo watermark */}
      <div className="absolute right-3 top-1/2 -translate-y-1/2 opacity-[0.08]">
        <DimosLogo size={100} color="white" />
      </div>

      {/* Card content */}
      <div className="relative z-10 p-4 flex flex-col h-full justify-between">
        <div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <DimosLogo size={28} color="white" />
              <div>
                <span className="text-[10px] font-medium opacity-70 uppercase tracking-wider">{card.type}</span>
                <h3 className="text-sm font-bold">{card.name}</h3>
              </div>
            </div>
            {card.nfc && (
              <div className="flex items-center gap-1 bg-white/15 backdrop-blur-sm px-2 py-1 rounded-lg">
                <Nfc className="w-3.5 h-3.5" />
                <span className="text-[9px] font-semibold">NFC</span>
              </div>
            )}
          </div>
        </div>

        <div className="mt-3">
          <p className="text-[10px] opacity-60 font-mono tracking-widest mb-2">{card.number}</p>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[9px] opacity-50 uppercase">Υπόλοιπο</p>
              <p className="text-2xl font-bold tabular-nums">
                {card.credits.toFixed(2)}<span className="text-sm ml-0.5 opacity-70">{card.unit}</span>
              </p>
            </div>
            {/* Tap to pay button */}
            <button
              data-nfc-pay={card.id}
              onClick={() => onActivateNfc()}
              className="flex flex-col items-center gap-0.5 px-3 py-2 bg-white/15 hover:bg-white/25 rounded-xl transition-colors active:scale-95"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M8.5 14.5c0-1.93 1.57-3.5 3.5-3.5s3.5 1.57 3.5 3.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
                <path d="M6 16c0-3.31 2.69-6 6-6s6 2.69 6 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
                <path d="M3.5 17.5c0-4.69 3.81-8.5 8.5-8.5s8.5 3.81 8.5 8.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
              </svg>
              <span className="text-[8px] font-semibold">Πληρωμή</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function ProfileView() {
  const darkMode = useStore((s) => s.darkMode);
  const toggleDarkMode = useStore((s) => s.toggleDarkMode);
  const reports = useStore((s) => s.reports);
  const [showWallet, setShowWallet] = useState(false);
  const [balanceHidden, setBalanceHidden] = useState(false);
  const [nfcCardId, setNfcCardId] = useState<string | null>(null);

  const activateNfc = (cardId: string) => {
    setNfcCardId(cardId);
    toast.info("Ανέπαφη πληρωμή ενεργοποιήθηκε", {
      description: "Πλησιάστε το κινητό στο τερματικό NFC.",
    });
  };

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

  const totalCredits = walletCards.reduce((sum, c) => sum + c.credits, 0);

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

      {/* Wallet Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="mx-4 mb-4"
      >
        <div className="flex items-center justify-between mb-2 px-1">
          <h3 className="text-xs font-semibold text-muted-foreground">ΠΟΡΤΟΦΟΛΙ</h3>
          <button
            onClick={() => setBalanceHidden(!balanceHidden)}
            className="p-1 rounded-lg hover:bg-muted transition-colors"
          >
            {balanceHidden ? <EyeOff className="w-3.5 h-3.5 text-muted-foreground" /> : <Eye className="w-3.5 h-3.5 text-muted-foreground" />}
          </button>
        </div>

        {/* Total balance card */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowWallet(!showWallet)}
          className="w-full p-4 bg-card rounded-2xl border border-border shadow-sm mb-3 text-left"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-cyan-500 flex items-center justify-center">
                <Wallet className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Συνολικό υπόλοιπο</p>
                <p className="text-xl font-bold tabular-nums">
                  {balanceHidden ? "••••" : `${totalCredits.toFixed(2)}€`}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 bg-green-100 dark:bg-green-900/30 px-2 py-0.5 rounded-full">
                <Nfc className="w-3 h-3 text-green-600 dark:text-green-400" />
                <span className="text-[9px] font-semibold text-green-700 dark:text-green-400">NFC</span>
              </div>
              <motion.div
                animate={{ rotate: showWallet ? 90 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </motion.div>
            </div>
          </div>

          {/* Credit breakdown pills */}
          <div className="flex gap-2 mt-3">
            <div className="flex items-center gap-1.5 bg-primary/10 dark:bg-primary/20 px-2.5 py-1 rounded-xl">
              <ParkingCircle className="w-3 h-3 text-primary" />
              <span className="text-[10px] font-semibold text-primary">
                {balanceHidden ? "••" : "12.50€"}
              </span>
              <span className="text-[9px] text-primary/60">Στάθμευση</span>
            </div>
            <div className="flex items-center gap-1.5 bg-cyan-500/10 dark:bg-cyan-500/20 px-2.5 py-1 rounded-xl">
              <Bus className="w-3 h-3 text-cyan-600 dark:text-cyan-400" />
              <span className="text-[10px] font-semibold text-cyan-600 dark:text-cyan-400">
                {balanceHidden ? "••" : "8.40€"}
              </span>
              <span className="text-[9px] text-cyan-600/60 dark:text-cyan-400/60">ΜΜΜ</span>
            </div>
          </div>
        </motion.button>

        {/* Expandable wallet cards */}
        <AnimatePresence>
          {showWallet && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="overflow-hidden"
            >
              <div className="space-y-3 pb-1">
                {walletCards.map((card, i) => (
                  <WalletCard
                    key={card.id}
                    card={card}
                    index={i}
                    nfcActive={nfcCardId === card.id}
                    onActivateNfc={() => activateNfc(card.id)}
                  />
                ))}

                {/* Add card button */}
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.25 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => toast.info("Σύντομα διαθέσιμο", { description: "Η προσθήκη νέας κάρτας θα είναι διαθέσιμη σε επόμενη ενημέρωση." })}
                  className="w-full py-3 border-2 border-dashed border-border rounded-2xl flex items-center justify-center gap-2
                             text-muted-foreground hover:border-primary/30 hover:text-primary transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span className="text-xs font-medium">Προσθήκη κάρτας</span>
                </motion.button>

                {/* NFC info */}
                <div className="flex items-center gap-2 px-3 py-2 bg-muted/50 rounded-xl">
                  <Nfc className="w-4 h-4 text-muted-foreground shrink-0" />
                  <p className="text-[10px] text-muted-foreground leading-tight">
                    Πλησιάστε το κινητό σε τερματικό NFC για ανέπαφη πληρωμή στάθμευσης ή εισιτηρίου ΜΜΜ.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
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
        <div className="border-t border-border mb-4" />
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center justify-center gap-2">
            <Logo size={20} />
            <span className="text-xs font-semibold text-muted-foreground">City of Xanthi</span>
          </div>
          <div className="text-muted-foreground/60">
            <CityLabLogo width={120} />
          </div>
          <p className="text-[10px] text-muted-foreground">
            v2.0 · XCL 2026 1ο ΓΕΛ, ΔΗΜ. Ω. Σ., 3ο ΓΕΛ, 4ο ΓΕΛ
          </p>
        </div>
      </motion.div>

      {/* NFC Payment Modal - portalled to body */}
      {nfcCardId && typeof document !== "undefined" && createPortal(
        <NfcPaymentModal
          card={walletCards.find(c => c.id === nfcCardId)!}
          onClose={() => setNfcCardId(null)}
        />,
        document.body
      )}
    </div>
  );
}
