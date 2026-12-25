import type { LatLng } from '../types';

export type MapMarker = {
  id: string;
  coords: LatLng;
  color: string;
  label?: string;
};

export function buildMapHtml(options: {
  center: LatLng;
  zoom?: number;
  markers: MapMarker[];
  route?: LatLng[];
}): string {
  const payload = JSON.stringify({
    center: options.center,
    zoom: options.zoom ?? 13,
    markers: options.markers,
    route: options.route ?? [],
  });
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
  <link rel="stylesheet" href="https://unpkg.com/maplibre-gl@5.6.1/dist/maplibre-gl.css" />
  <style>
    html, body, #map { margin: 0; padding: 0; height: 100%; width: 100%; background: #d9e2d3; }
    .pin { width: 16px; height: 16px; border-radius: 50%; border: 2px solid #fff; box-shadow: 0 1px 4px rgba(0,0,0,.35); }
  </style>
</head>
<body>
  <div id="map"></div>
  <script src="https://unpkg.com/maplibre-gl@5.6.1/dist/maplibre-gl.js"></script>
  <script>
    const state = ${payload};
    const map = new maplibregl.Map({
      container: 'map',
      style: {
        version: 8,
        sources: {
          osm: {
            type: 'raster',
            tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
            tileSize: 256,
            attribution: '© OpenStreetMap'
          }
        },
        layers: [{ id: 'osm', type: 'raster', source: 'osm' }]
      },
      center: [state.center.longitude, state.center.latitude],
      zoom: state.zoom
    });
    const markers = [];
    function render(next) {
      markers.splice(0).forEach(m => m.remove());
      (next.markers || []).forEach(item => {
        const el = document.createElement('div');
        el.className = 'pin';
        el.style.background = item.color;
        const marker = new maplibregl.Marker({ element: el })
          .setLngLat([item.coords.longitude, item.coords.latitude])
          .addTo(map);
        markers.push(marker);
      });
      if (map.getSource('route')) {
        map.removeLayer('route-line');
        map.removeSource('route');
      }
      if (next.route && next.route.length > 1) {
        map.addSource('route', {
          type: 'geojson',
          data: {
            type: 'Feature',
            geometry: {
              type: 'LineString',
              coordinates: next.route.map(p => [p.longitude, p.latitude])
            }
          }
        });
        map.addLayer({
          id: 'route-line',
          type: 'line',
          source: 'route',
          paint: { 'line-color': '#C9842A', 'line-width': 4 }
        });
      }
      map.easeTo({ center: [next.center.longitude, next.center.latitude], duration: 400 });
    }
    map.on('load', () => render(state));
    window.updateMap = render;
    document.addEventListener('message', (event) => {
      try { render(JSON.parse(event.data)); } catch (e) {}
    });
    window.addEventListener('message', (event) => {
      try { render(JSON.parse(event.data)); } catch (e) {}
    });
  </script>
</body>
</html>`;
}
