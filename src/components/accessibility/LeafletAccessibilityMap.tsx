"use client";

import { useEffect, useRef } from "react";
import { AccessibilityPoint } from "@/data/accessibility";

const statusConfig = {
  functional: { label: "Λειτουργική", color: "#22c55e", textColor: "#15803d" },
  problematic: { label: "Προβληματική", color: "#eab308", textColor: "#a16207" },
  blocked: { label: "Κατειλημμένη", color: "#ef4444", textColor: "#dc2626" },
};

const typeConfig: Record<AccessibilityPoint["type"], { emoji: string; label: string }> = {
  ramp: { emoji: "♿", label: "Ράμπα" },
  blind_guide: { emoji: "🦯", label: "Οδηγός Τυφλών" },
  disabled_parking: { emoji: "🅿️", label: "Θέση ΑμεΑ" },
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
  points: AccessibilityPoint[];
}

export default function LeafletAccessibilityMap({ points }: Props) {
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

    points.forEach((point) => {
      const status = statusConfig[point.status];
      const type = typeConfig[point.type];

      const marker = L.marker([point.lat, point.lng], {
        icon: pinIcon(L, type.emoji, status.color),
      }).addTo(map);

      marker.bindPopup(
        `<div style="font-family:system-ui;min-width:175px;padding:4px 0">
          <div style="font-size:24px;text-align:center;margin-bottom:6px">${type.emoji}</div>
          <div style="font-weight:700;font-size:13px;margin-bottom:2px;text-align:center">${point.name}</div>
          <div style="font-size:11px;color:#6b7280;margin-bottom:8px;text-align:center">${point.street}</div>
          <div style="display:flex;align-items:center;justify-content:center;gap:6px">
            <span style="width:8px;height:8px;border-radius:50%;background:${status.color};display:inline-block"></span>
            <span style="font-size:11px;font-weight:600;color:${status.textColor}">${status.label}</span>
          </div>
          <div style="font-size:10px;color:#9ca3af;margin-top:4px;text-align:center">${type.label}</div>
        </div>`,
        { maxWidth: 220 }
      );

      markersRef.current.push(marker);
    });
  }, [points]);

  return <div ref={mapRef} style={{ height: "100%", width: "100%" }} />;
}
