/**
 * Regenerates components/work/europe-grid.ts (the Stride regions map).
 * The geo packages are not project dependencies; install them anywhere:
 *
 *   mkdir /tmp/geo && cd /tmp/geo && npm i world-atlas@2 topojson-client d3-geo
 *   node scripts/europe-grid.mjs /tmp/geo   # prints JSON { rows, anchors }
 *
 * then paste rows and anchors into europe-grid.ts.
 */
import { createRequire } from "module";
const require = createRequire(process.argv[2] + "/");
const topo = require("world-atlas/countries-50m.json");
const { feature } = require("topojson-client");
const d3 = require("d3-geo");
const all = feature(topo, topo.objects.countries).features;
const CODES = {
  Belgium: "B",
  France: "F",
  Netherlands: "N",
  Germany: "G",
  Spain: "S",
  Italy: "I",
  Austria: "A",
  Switzerland: "C",
  Portugal: "P",
  Luxembourg: "L",
};
const COLS = 64,
  ROWS = 50;
const bbox = {
  type: "Feature",
  geometry: {
    type: "MultiPoint",
    coordinates: [
      [-10, 35.6],
      [19.5, 56.2],
    ],
  },
};
const proj = d3
  .geoConicConformal()
  .rotate([-5, 0])
  .parallels([38, 52])
  .fitSize([COLS, ROWS], bbox);
// only test countries whose bbox can intersect
const near = all.filter((f) => {
  const [[a, b], [c, d]] = d3.geoBounds(f);
  return c > -12 && a < 22 && d > 34 && b < 58;
});
const rows = [];
for (let r = 0; r < ROWS; r++) {
  let line = "";
  for (let c = 0; c < COLS; c++) {
    const x = c + 0.5 + (r % 2 ? 0.5 : 0),
      y = r + 0.5;
    const ll = proj.invert([x, y]);
    let ch = ".";
    for (const f of near)
      if (d3.geoContains(f, ll)) {
        ch = CODES[f.properties.name] ?? "x";
        break;
      }
    line += ch;
  }
  rows.push(line);
}
const anchors = {};
for (const [name, code] of Object.entries(CODES)) {
  const f = all.find((f) => f.properties.name === name);
  // largest polygon centroid (skip overseas territories)
  const g =
    f.geometry.type === "MultiPolygon"
      ? {
          type: "Polygon",
          coordinates: f.geometry.coordinates.sort(
            (a, b) =>
              d3.geoArea({ type: "Polygon", coordinates: b }) -
              d3.geoArea({ type: "Polygon", coordinates: a }),
          )[0],
        }
      : f.geometry;
  const [x, y] = proj(d3.geoCentroid(g));
  anchors[code] = [+x.toFixed(1), +y.toFixed(1)];
}
console.log(JSON.stringify({ rows, anchors }, null, 1));
