"use client";

import { useEffect, useRef } from "react";
import { AccessibilityPoint } from "@/data/accessibility";

const statusConfig = {
  functional: { label: "Λειτουργική", color: "#22c55e", bg: "#dcfce7", text: "#15803d" },
  problematic: { label: "Προβληματική", color: "#eab308", bg: "#fef9c3", text: "#a16207" },
  blocked: { label: "Κατειλημμένη", color: "#ef4444", bg: "#fee2e2", text: "#dc2626" },
};

const getSymbol = (type: AccessibilityPoint["type"]) => {
  switch (type) {
    case "ramp": return "♿";
    case "blind_guide": return "🦯";
    case "disabled_parking": return "🅿️";
  }
};

interface Props {
  points: AccessibilityPoint[];
}

export default function LeafletAccessibilityMap({ points }: Props) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const L = require("leaflet");

    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
      iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
      shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
    });

    const map = L.map(mapRef.current, { zoomControl: false }).setView([41.1413, 24.8880], 16);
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
    const L = require("leaflet");
    const map = mapInstanceRef.current;
    if (!map) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    points.forEach((point) => {
      const status = statusConfig[point.status];
      const marker = L.circleMarker([point.lat, point.lng], {
        radius: 10,
        fillColor: status.color,
        color: "white",
        weight: 2,
        fillOpacity: 0.9,
      }).addTo(map);

      marker.bindPopup(`
        <div style="padding:12px;min-width:180px;font-family:Comfortaa,system-ui,sans-serif;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">
            <span style="font-size:18px;">${getSymbol(point.type)}</span>
            <h3 style="font-weight:600;font-size:12px;margin:0;">${point.name}</h3>
          </div>
          <p style="font-size:12px;color:#6b7280;margin:0 0 8px 0;">${point.street}</p>
          <span style="font-size:10px;font-weight:500;padding:2px 8px;border-radius:9999px;background:${status.bg};color:${status.text};">${status.label}</span>
        </div>
      `);

      markersRef.current.push(marker);
    });
  }, [points]);

  return <div ref={mapRef} style={{ height: "100%", width: "100%" }} />;
}
