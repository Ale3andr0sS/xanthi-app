"use client";

import { useEffect, useRef } from "react";
import { ParkingSpot } from "@/data/parking";

const getMarkerColor = (status: ParkingSpot["status"]) => {
  switch (status) {
    case "available": return "#22c55e";
    case "reserved": return "#eab308";
    case "occupied": return "#ef4444";
  }
};

interface LeafletMapProps {
  spots: ParkingSpot[];
  onSpotClick: (spot: ParkingSpot) => void;
  onBookFromPopup: (spot: ParkingSpot) => void;
  activeBooking: string | null;
}

export default function LeafletMap({ spots, onSpotClick, onBookFromPopup, activeBooking }: LeafletMapProps) {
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

  // Update markers when spots change
  useEffect(() => {
    const L = require("leaflet");
    const map = mapInstanceRef.current;
    if (!map) return;

    // Remove existing markers
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    spots.forEach((spot) => {
      const color = getMarkerColor(spot.status);
      const marker = L.circleMarker([spot.lat, spot.lng], {
        radius: 10,
        fillColor: color,
        color: "white",
        weight: 2,
        fillOpacity: 0.9,
      }).addTo(map);

      const statusLabel = spot.status === "available" ? "Διαθέσιμη" : spot.status === "reserved" ? "Δεσμευμένη" : "Κατειλημμένη";
      const statusBg = spot.status === "available" ? "#dcfce7" : spot.status === "reserved" ? "#fef9c3" : "#fee2e2";
      const statusColor = spot.status === "available" ? "#15803d" : spot.status === "reserved" ? "#a16207" : "#dc2626";

      const bookBtn = spot.status === "available" && !activeBooking
        ? `<button id="book-${spot.id}" style="padding:6px 12px;background:#1e3a8a;color:white;font-size:12px;font-weight:600;border-radius:12px;border:none;cursor:pointer;">Κράτηση</button>`
        : "";

      marker.bindPopup(`
        <div style="padding:12px;min-width:200px;font-family:Comfortaa,system-ui,sans-serif;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
            <span style="font-size:16px;">🚗</span>
            <h3 style="font-weight:600;font-size:14px;margin:0;">${spot.name}</h3>
          </div>
          <p style="font-size:12px;color:#6b7280;margin:0 0 4px 0;">${spot.street}</p>
          <p style="font-size:12px;color:#9ca3af;margin:0 0 12px 0;">Απόσταση: ${spot.distance}</p>
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <span style="font-size:11px;font-weight:500;padding:2px 8px;border-radius:9999px;background:${statusBg};color:${statusColor};">${statusLabel}</span>
            ${bookBtn}
          </div>
        </div>
      `);

      marker.on("click", () => onSpotClick(spot));

      marker.on("popupopen", () => {
        const btn = document.getElementById(`book-${spot.id}`);
        if (btn) {
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            onBookFromPopup(spot);
            map.closePopup();
          });
        }
      });

      markersRef.current.push(marker);
    });
  }, [spots, activeBooking, onSpotClick, onBookFromPopup]);

  return <div ref={mapRef} style={{ height: "100%", width: "100%" }} />;
}
