"use client";

import { useEffect, useRef } from "react";
import { ConstructionSite, ConstructionStatus, ConstructionType } from "@/data/construction";

const typeConfig: Record<ConstructionType, { emoji: string; label: string; color: string }> = {
  construction: { emoji: "🚧", label: "Έργο", color: "#f97316" },
  derelict: { emoji: "🏚️", label: "Ετοιμόρροπο", color: "#dc2626" },
};

const statusConfig: Record<ConstructionStatus, { label: string; textColor: string; dot: string }> = {
  active: { label: "Σε εξέλιξη", textColor: "#c2410c", dot: "#f97316" },
  planned: { label: "Προγραμματισμένο", textColor: "#1d4ed8", dot: "#3b82f6" },
  paused: { label: "Σε παύση", textColor: "#a16207", dot: "#eab308" },
  dangerous: { label: "Επικίνδυνο", textColor: "#b91c1c", dot: "#dc2626" },
  fenced: { label: "Περιφραγμένο", textColor: "#a16207", dot: "#eab308" },
  demolition_pending: { label: "Προς κατεδάφιση", textColor: "#6d28d9", dot: "#8b5cf6" },
};

function pinIcon(L: any, emoji: string, bgColor: string) {
  const html = `
    <div style="display:flex;flex-direction:column;align-items:center;">
      <div style="
        width:36px;height:36px;
        background:${bgColor};
        border-radius:50%;
        border:2.5px solid #fff;
        box-shadow:0 3px 10px rgba(0,0,0,0.35);
        display:flex;align-items:center;justify-content:center;
        font-size:18px;line-height:1;
      ">${emoji}</div>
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

interface Props {
  sites: ConstructionSite[];
}

export default function LeafletConstructionMap({ sites }: Props) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const L = require("leaflet");

    const map = L.map(mapRef.current, { zoomControl: false }).setView(
      [41.1413, 24.888],
      16
    );
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/">OSM</a>',
    }).addTo(map);

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const L = require("leaflet");
    const map = mapInstanceRef.current;
    if (!map) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    sites.forEach((site) => {
      const type = typeConfig[site.type];
      const status = statusConfig[site.status];

      const marker = L.marker([site.lat, site.lng], {
        icon: pinIcon(L, type.emoji, type.color),
      }).addTo(map);

      const dateLine =
        site.startDate || site.endDate
          ? `<div style="font-size:10px;color:#6b7280;margin-top:4px;text-align:center">
              ${site.startDate ? "Από " + site.startDate : ""}
              ${site.endDate ? " · Έως " + site.endDate : ""}
            </div>`
          : "";

      const descLine = site.description
        ? `<div style="font-size:11px;color:#374151;margin-top:6px;text-align:center;line-height:1.35">${site.description}</div>`
        : "";

      marker.bindPopup(
        `<div style="font-family:system-ui;min-width:190px;padding:4px 0">
          <div style="font-size:24px;text-align:center;margin-bottom:6px">${type.emoji}</div>
          <div style="font-weight:700;font-size:13px;margin-bottom:2px;text-align:center">${site.name}</div>
          <div style="font-size:11px;color:#6b7280;margin-bottom:8px;text-align:center">${site.street}</div>
          <div style="display:flex;align-items:center;justify-content:center;gap:6px">
            <span style="width:8px;height:8px;border-radius:50%;background:${status.dot};display:inline-block"></span>
            <span style="font-size:11px;font-weight:600;color:${status.textColor}">${status.label}</span>
          </div>
          <div style="font-size:10px;color:#9ca3af;margin-top:4px;text-align:center">${type.label}</div>
          ${descLine}
          ${dateLine}
        </div>`,
        { maxWidth: 240 }
      );

      markersRef.current.push(marker);
    });
  }, [sites]);

  return <div ref={mapRef} style={{ height: "100%", width: "100%" }} />;
}
