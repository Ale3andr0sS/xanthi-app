"use client";

import { useEffect, useRef } from "react";
import {
  defibrillators,
  evStations,
  wasteBins,
  binFillColor,
  evAvailabilityColor,
  BIN_LABELS,
  BIN_EMOJI,
} from "@/data/cityServices";

interface Props {
  showDefibrillators: boolean;
  showEvCharging: boolean;
  showBins: boolean;
}

// Creates a teardrop map-pin divIcon with an emoji inside.
// Optional `badge` appears as a small overlay label (e.g. fill %).
function pinIcon(
  L: any,
  emoji: string,
  bgColor: string,
  badge?: string
) {
  const badgeHtml = badge
    ? `<span style="
        position:absolute;bottom:-5px;right:-5px;
        background:#111827;color:#fff;
        font-size:9px;font-weight:700;
        border-radius:6px;padding:1px 4px;
        border:1.5px solid #fff;white-space:nowrap;
      ">${badge}</span>`
    : "";

  const html = `
    <div style="display:flex;flex-direction:column;align-items:center;">
      <div style="
        position:relative;
        width:36px;height:36px;
        background:${bgColor};
        border-radius:50%;
        border:2.5px solid #fff;
        box-shadow:0 3px 10px rgba(0,0,0,0.35);
        display:flex;align-items:center;justify-content:center;
        font-size:18px;line-height:1;
      ">
        ${emoji}
        ${badgeHtml}
      </div>
      <div style="
        width:0;height:0;
        border-left:7px solid transparent;
        border-right:7px solid transparent;
        border-top:10px solid ${bgColor};
        margin-top:-1px;
      "></div>
    </div>`;

  return L.divIcon({
    html,
    iconSize: [36, 46],
    iconAnchor: [18, 46],
    popupAnchor: [0, -46],
    className: "",
  });
}

export default function LeafletCityServicesMap({
  showDefibrillators,
  showEvCharging,
  showBins,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const layersRef = useRef<{ def: any; ev: any; bins: any }>({
    def: null,
    ev: null,
    bins: null,
  });

  // Initialize map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const L = require("leaflet");

    const map = L.map(containerRef.current, {
      center: [41.1413, 24.888],
      zoom: 14,
      zoomControl: false,
      attributionControl: false,
    });
    mapRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
    }).addTo(map);

    // ── Defibrillator layer ──────────────────────────────────────────────
    const defGroup = L.layerGroup();
    layersRef.current.def = defGroup;

    defibrillators.forEach((d) => {
      const isFunctional = d.status === "functional";
      const bgColor = isFunctional ? "#22c55e" : "#eab308";
      const emoji = isFunctional ? "❤️" : "⚠️";

      const marker = L.marker([d.lat, d.lng], {
        icon: pinIcon(L, emoji, bgColor),
      });

      const statusColor = isFunctional ? "#16a34a" : "#ca8a04";
      marker.bindPopup(
        `<div style="font-family:system-ui;min-width:170px;padding:4px 0">
          <div style="font-size:22px;text-align:center;margin-bottom:6px">${emoji}</div>
          <div style="font-weight:700;font-size:13px;margin-bottom:3px;text-align:center">${d.name}</div>
          <div style="font-size:11px;color:#6b7280;margin-bottom:6px;text-align:center">${d.address}</div>
          <div style="display:flex;align-items:center;justify-content:center;gap:6px">
            <span style="width:8px;height:8px;border-radius:50%;background:${bgColor};display:inline-block"></span>
            <span style="font-size:11px;font-weight:600;color:${statusColor}">
              ${isFunctional ? "Λειτουργικός" : "Χρειάζεται Έλεγχο"}
            </span>
          </div>
          <div style="font-size:10px;color:#9ca3af;margin-top:4px;text-align:center">Τελ. έλεγχος: ${d.lastChecked}</div>
        </div>`,
        { maxWidth: 220 }
      );

      marker.addTo(defGroup);
    });

    // ── EV Charging layer ────────────────────────────────────────────────
    const evGroup = L.layerGroup();
    layersRef.current.ev = evGroup;

    evStations.forEach((s) => {
      const color = evAvailabilityColor(s);
      const badge =
        s.availableSlots === 0
          ? "Πλήρης"
          : `${s.availableSlots}/${s.totalSlots}`;

      const marker = L.marker([s.lat, s.lng], {
        icon: pinIcon(L, "⚡", color, badge),
      });

      const slotsHtml =
        s.availableSlots === 0
          ? `<span style="color:#ef4444;font-weight:700">Πλήρης</span>`
          : `<span style="color:${color};font-weight:700">${s.availableSlots} / ${s.totalSlots} θέσεις ελεύθερες</span>`;

      marker.bindPopup(
        `<div style="font-family:system-ui;min-width:170px;padding:4px 0">
          <div style="font-size:22px;text-align:center;margin-bottom:6px">⚡</div>
          <div style="font-weight:700;font-size:13px;margin-bottom:3px;text-align:center">${s.name}</div>
          <div style="font-size:11px;color:#6b7280;margin-bottom:6px;text-align:center">${s.address}</div>
          <div style="text-align:center;font-size:12px;margin-bottom:3px">${slotsHtml}</div>
          <div style="font-size:10px;color:#9ca3af;text-align:center">Ισχύς: ${s.power}</div>
        </div>`,
        { maxWidth: 220 }
      );

      marker.addTo(evGroup);
    });

    // ── Waste Bins layer ─────────────────────────────────────────────────
    const binsGroup = L.layerGroup();
    layersRef.current.bins = binsGroup;

    wasteBins.forEach((b) => {
      const color = binFillColor(b.fillPercent);
      const emoji = BIN_EMOJI[b.type];

      const marker = L.marker([b.lat, b.lng], {
        icon: pinIcon(L, emoji, color, `${b.fillPercent}%`),
      });

      const barPct = b.fillPercent;
      marker.bindPopup(
        `<div style="font-family:system-ui;min-width:175px;padding:4px 0">
          <div style="font-size:22px;text-align:center;margin-bottom:6px">${emoji}</div>
          <div style="font-weight:700;font-size:13px;margin-bottom:2px;text-align:center">${BIN_LABELS[b.type]}</div>
          <div style="font-size:11px;color:#6b7280;margin-bottom:8px;text-align:center">${b.address}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
            <span style="font-size:11px;font-weight:600">Πλήρωση</span>
            <span style="font-size:13px;font-weight:700;color:${color}">${b.fillPercent}%</span>
          </div>
          <div style="background:#e5e7eb;border-radius:4px;height:8px;overflow:hidden">
            <div style="background:${color};width:${barPct}%;height:100%;border-radius:4px"></div>
          </div>
          <div style="font-size:10px;color:#9ca3af;margin-top:5px;text-align:center">Τελ. αποκομιδή: ${b.lastCollected}</div>
        </div>`,
        { maxWidth: 220 }
      );

      marker.addTo(binsGroup);
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Toggle layers reactively
  useEffect(() => {
    const map = mapRef.current;
    const { def, ev, bins } = layersRef.current;
    if (!map || !def || !ev || !bins) return;

    if (showDefibrillators) def.addTo(map); else map.removeLayer(def);
    if (showEvCharging) ev.addTo(map); else map.removeLayer(ev);
    if (showBins) bins.addTo(map); else map.removeLayer(bins);
  }, [showDefibrillators, showEvCharging, showBins]);

  return <div ref={containerRef} className="w-full h-full" />;
}
