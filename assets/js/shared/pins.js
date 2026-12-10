// Map pins for both demos (Dylan brief, fix-first): 44px pins, and pins that would overlap at the
// current zoom are grouped into one count button that zooms in. Keeps every target large and apart.
const GAP = 56; // px between pin centres before they are grouped

export function drawPins(map, layer, list, { pinClass, label, number, onPick, groupLabel }) {
  layer.clearLayers();
  const markers = {};
  const groups = [];
  for (const p of list) {
    const pt = map.latLngToLayerPoint([p.lat, p.lng]);
    const g = groups.find((x) => x.pt.distanceTo(pt) < GAP);
    if (g) g.items.push(p); else groups.push({ pt, items: [p] });
  }
  for (const g of groups) {
    if (g.items.length === 1) {
      const p = g.items[0];
      const m = L.marker([p.lat, p.lng], { title: label(p), alt: label(p), keyboard: true,
        icon: L.divIcon({ className: pinClass, html: `<span>${number(p)}</span>`, iconSize: [44, 44], iconAnchor: [22, 22], popupAnchor: [0, -20] }) });
      m.on('click', () => onPick(p));
      markers[p.id] = m.addTo(layer);
    } else {
      const bounds = L.latLngBounds(g.items.map((p) => [p.lat, p.lng]));
      const text = groupLabel(g.items.length);
      const m = L.marker(bounds.getCenter(), { title: text, alt: text, keyboard: true,
        icon: L.divIcon({ className: `${pinClass} is-group`, html: `<span>${g.items.length}</span>`, iconSize: [48, 48], iconAnchor: [24, 24] }) });
      m.on('click', () => map.fitBounds(bounds, { padding: [70, 70], maxZoom: 18 }));
      m.addTo(layer);
    }
  }
  return markers;
}
