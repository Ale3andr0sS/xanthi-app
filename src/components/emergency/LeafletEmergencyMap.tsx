"use client";

import { useEffect, useRef } from "react";
import type { EmergencyType } from "@/data/emergency";
import { emergencyConfig, emergencyCenters, mockRoutes } from "@/data/emergency";

const USER_LOCATION: [number, number] = [41.1413, 24.888];

const ROUTE_COLORS: Record<string, string> = {
  red: "#ef4444",
  orange: "#f97316",
  yellow: "#eab308",
  blue: "#3b82f6",
};

interface Props {
  emergencyType: EmergencyType;
}

export default function LeafletEmergencyMap({ emergencyType }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const L = require("leaflet");

    const config = emergencyConfig[emergencyType];
    const center = emergencyCenters[config.centerId];
    const waypoints = mockRoutes[config.centerId];
    const routeColor = ROUTE_COLORS[config.color] ?? "#ef4444";

    const midLat = (USER_LOCATION[0] + center.lat) / 2;
    const midLng = (USER_LOCATION[1] + center.lng) / 2;

    const map = L.map(containerRef.current, {
      center: [midLat, midLng],
      zoom: 14,
      zoomControl: false,
      attributionControl: false,
      dragging: false,
      scrollWheelZoom: false,
    });
    mapRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
    }).addTo(map);

    // Route polyline with animated dashes
    const latlngs = waypoints.map((w) => [w.lat, w.lng] as [number, number]);
    const polyline = L.polyline(latlngs, {
      color: routeColor,
      weight: 5,
      opacity: 0.9,
      dashArray: "12 8",
    }).addTo(map);

    // Animate dash offset for a "moving route" effect
    let offset = 0;
    const animate = () => {
      offset -= 1;
      const el: SVGPathElement | null = polyline.getElement?.() ?? null;
      if (el) el.style.strokeDashoffset = String(offset);
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);

    // User marker — blue filled circle + outer ring
    L.circleMarker(USER_LOCATION, {
      radius: 9,
      fillColor: "#3b82f6",
      color: "#fff",
      weight: 3,
      fillOpacity: 1,
    })
      .addTo(map)
      .bindTooltip("📍 Εσείς", { permanent: true, direction: "top", offset: [0, -10] });

    L.circleMarker(USER_LOCATION, {
      radius: 16,
      fillColor: "transparent",
      color: "#3b82f6",
      weight: 2,
      opacity: 0.45,
    }).addTo(map);

    // Emergency center marker — colored filled circle
    L.circleMarker([center.lat, center.lng], {
      radius: 11,
      fillColor: routeColor,
      color: "#fff",
      weight: 3,
      fillOpacity: 1,
    })
      .addTo(map)
      .bindTooltip(`${config.icon} ${center.name}`, {
        permanent: true,
        direction: "top",
        offset: [0, -14],
      });

    // Fit map to route bounds
    map.fitBounds(polyline.getBounds(), { padding: [28, 28] });

    return () => {
      cancelAnimationFrame(rafRef.current);
      map.remove();
      mapRef.current = null;
    };
  }, [emergencyType]);

  return <div ref={containerRef} className="w-full h-full" />;
}
