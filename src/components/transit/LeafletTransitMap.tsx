"use client";

import { useEffect, useRef } from "react";
import { BusRoute } from "@/data/transit";

interface Props {
  routes: BusRoute[];
  activeFilter: string;
}

export default function LeafletTransitMap({ routes, activeFilter }: Props) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const layersRef = useRef<any[]>([]);
  const busMarkersRef = useRef<any[]>([]);
  const animFrameRef = useRef<number | null>(null);

  // Initialize map
  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;
    if (typeof window === "undefined") return;
    const L = require("leaflet");

    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
      iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
      shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
    });

    const map = L.map(mapRef.current, { zoomControl: false }).setView([41.1410, 24.8880], 15);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/">OSM</a>',
    }).addTo(map);

    mapInstanceRef.current = map;
    return () => { map.remove(); mapInstanceRef.current = null; };
  }, []);

  // Draw routes and animate buses
  useEffect(() => {
    if (typeof window === "undefined") return;
    const L = require("leaflet");
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clear old layers
    layersRef.current.forEach((l) => l.remove());
    layersRef.current = [];
    busMarkersRef.current.forEach((m) => m.marker.remove());
    busMarkersRef.current = [];
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);

    const filtered = activeFilter === "all" ? routes : routes.filter((r) => r.id === activeFilter);

    filtered.forEach((route) => {
      const latlngs = route.stops.map((s) => [s.lat, s.lng]);

      // Draw route polyline
      const polyline = L.polyline(latlngs, {
        color: route.color,
        weight: 4,
        opacity: 0.7,
        dashArray: "8 6",
      }).addTo(map);
      layersRef.current.push(polyline);

      // Draw stop markers
      route.stops.forEach((stop, i) => {
        const isTerminal = i === 0 || i === route.stops.length - 1;
        const marker = L.circleMarker([stop.lat, stop.lng], {
          radius: isTerminal ? 8 : 5,
          fillColor: route.color,
          color: "white",
          weight: 2,
          fillOpacity: 0.9,
        }).addTo(map);

        marker.bindPopup(`
          <div style="padding:8px;min-width:140px;font-family:Comfortaa,sans-serif;">
            <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;">
              <span style="font-size:14px;">🚏</span>
              <b style="font-size:12px;">${stop.name}</b>
            </div>
            <span style="font-size:10px;color:#6b7280;">Γραμμή ${route.number} · ${route.name}</span>
          </div>
        `);

        layersRef.current.push(marker);
      });

      // Create animated bus marker
      const busIcon = L.divIcon({
        html: `<div style="
          width:28px;height:28px;border-radius:50%;
          background:${route.color};color:white;
          display:flex;align-items:center;justify-content:center;
          font-size:14px;border:2px solid white;
          box-shadow:0 2px 8px rgba(0,0,0,0.3);
          font-family:Comfortaa,sans-serif;font-weight:700;
        ">${route.number}</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
        className: "",
      });

      const busMarker = L.marker([latlngs[0][0], latlngs[0][1]], { icon: busIcon }).addTo(map);
      busMarkersRef.current.push({ marker: busMarker, route: latlngs, progress: Math.random() });
    });

    // Animation loop
    let lastTime = 0;
    const speed = 0.00015; // progress per frame (~30s for full route)

    function animate(time: number) {
      const delta = time - lastTime;
      lastTime = time;

      busMarkersRef.current.forEach((bus) => {
        bus.progress += speed;
        if (bus.progress >= bus.route.length - 1) bus.progress = 0;

        const idx = Math.floor(bus.progress);
        const frac = bus.progress - idx;
        const nextIdx = Math.min(idx + 1, bus.route.length - 1);

        const lat = bus.route[idx][0] + (bus.route[nextIdx][0] - bus.route[idx][0]) * frac;
        const lng = bus.route[idx][1] + (bus.route[nextIdx][1] - bus.route[idx][1]) * frac;

        bus.marker.setLatLng([lat, lng]);
      });

      animFrameRef.current = requestAnimationFrame(animate);
    }

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [routes, activeFilter]);

  return <div ref={mapRef} style={{ height: "100%", width: "100%" }} />;
}
