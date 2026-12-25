import React, { useEffect, useRef } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import type { LatLng } from '../types';
import type { MapMarker } from './mapHtml';

export function CashMap({
  center,
  markers,
  route,
}: {
  center: LatLng;
  markers: MapMarker[];
  route?: LatLng[];
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markerRefs = useRef<maplibregl.Marker[]>([]);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || mapRef.current) return;
    const map = new maplibregl.Map({
      container: node,
      style: {
        version: 8,
        sources: {
          osm: {
            type: 'raster',
            tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
            tileSize: 256,
            attribution: '© OpenStreetMap',
          },
        },
        layers: [{ id: 'osm', type: 'raster', source: 'osm' }],
      },
      center: [center.longitude, center.latitude],
      zoom: 13,
    });
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
    mapRef.current = map;
    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [center.latitude, center.longitude]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    markerRefs.current.forEach((m) => m.remove());
    markerRefs.current = markers.map((item) => {
      const el = document.createElement('div');
      el.style.width = '16px';
      el.style.height = '16px';
      el.style.borderRadius = '50%';
      el.style.border = '2px solid #fff';
      el.style.background = item.color;
      return new maplibregl.Marker({ element: el })
        .setLngLat([item.coords.longitude, item.coords.latitude])
        .addTo(map);
    });
    const applyRoute = () => {
      if (map.getLayer('route-line')) map.removeLayer('route-line');
      if (map.getSource('route')) map.removeSource('route');
      if (route && route.length > 1) {
        map.addSource('route', {
          type: 'geojson',
          data: {
            type: 'Feature',
            properties: {},
            geometry: {
              type: 'LineString',
              coordinates: route.map((p) => [p.longitude, p.latitude]),
            },
          },
        });
        map.addLayer({
          id: 'route-line',
          type: 'line',
          source: 'route',
          paint: { 'line-color': '#C9842A', 'line-width': 4 },
        });
      }
    };
    if (map.isStyleLoaded()) applyRoute();
    else map.once('load', applyRoute);
    map.easeTo({ center: [center.longitude, center.latitude], duration: 400 });
  }, [center, markers, route]);

  return (
    <div
      ref={containerRef}
      className="cash-map-root"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        // Own containing block so MapLibre markers stay inside the map, even when a parent screen is transformed.
        transform: 'translateZ(0)',
        zIndex: 0,
      }}
    />
  );
}
