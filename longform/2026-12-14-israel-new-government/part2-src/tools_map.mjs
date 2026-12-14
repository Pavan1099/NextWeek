// Natural Earth 1:10m land (public domain, via world-atlas) -> coastline rings for the East-Med/Iran region, lon/lat
import fs from 'fs'; import { feature } from 'topojson-client';
const topo = JSON.parse(fs.readFileSync('node_modules/world-atlas/land-10m.json'));
const land = feature(topo, topo.objects.land);
const B = [18, 12, 72, 46], out = [];
for (const poly of land.features[0].geometry.coordinates) for (const ring of poly) {
  if (!ring.some(([x, y]) => x > B[0] && x < B[2] && y > B[1] && y < B[3])) continue;
  const r = []; let lx = 1e9, ly = 1e9;
  for (const [x, y] of ring) { if (Math.hypot(x - lx, y - ly) < 0.015) continue; r.push([+x.toFixed(3), +y.toFixed(3)]); lx = x; ly = y; }
  if (r.length > 3) out.push(r);
}
fs.writeFileSync('data/map.json', JSON.stringify(out));
console.log(out.length, 'rings', out.reduce((a, r) => a + r.length, 0), 'pts', fs.statSync('data/map.json').size, 'bytes');
