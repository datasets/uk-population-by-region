// Fetch ONS mid-year population estimates for the UK, its countries and
// England's regions from the Nomis API and write data/*.csv.
// Run: node scripts/build.mjs   (Node 22, no dependencies)
import { writeFileSync, mkdirSync } from "node:fs";

const UA = "datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)";
// NM_31_1: Population estimates - local authority based by five year age band.
// TYPE480 = England's nine regions; the rest are UK, Great Britain, England,
// Wales, Scotland and Northern Ireland. sex=7 all persons, age=0 all ages.
const URL = "https://www.nomisweb.co.uk/api/v01/dataset/NM_31_1.data.csv"
  + "?geography=TYPE480,2092957697,2092957698,2092957699,2092957700,2092957701,2092957702"
  + "&date=1981-latest&sex=7&age=0&measures=20100"
  + "&select=date_name,geography_name,geography_code,obs_value";

const LEVEL = { K02000001: "United Kingdom", K03000001: "Great Britain", E92000001: "country", W92000004: "country", S92000003: "country", N92000002: "country" };

const res = await fetch(URL, { headers: { "User-Agent": UA } });
if (!res.ok) throw new Error(`Nomis: HTTP ${res.status}`);
const text = await res.text();
mkdirSync("archive", { recursive: true });
writeFileSync("archive/nomis-NM_31_1.csv", text);

const unq = (s) => s.replace(/^"|"$/g, "");
const lines = text.trim().split("\n").slice(1);
const seen = new Set();
const rows = [];
for (const line of lines) {
  const [year, name, code, value] = line.split(",").map(unq);
  if (!value || seen.has(`${code} ${year}`)) continue; // blanks: Northern Ireland and UK before 1992
  seen.add(`${code} ${year}`);
  const level = LEVEL[code] === "country" ? "country" : LEVEL[code] ? "total" : "region";
  rows.push({ year: Number(year), name, code, level, population: Number(value) });
}
if (rows.length < 500) throw new Error(`only ${rows.length} rows`);

const order = (r) => ({ total: 0, country: 1, region: 2 })[r.level];
rows.sort((a, b) => a.year - b.year || order(a) - order(b) || a.code.localeCompare(b.code));
const prev = new Map(rows.map((r) => [`${r.code} ${r.year}`, r.population]));

mkdirSync("data", { recursive: true });
const out = ["year,area,area_code,area_type,population,change_from_previous_year_pct"];
for (const r of rows) {
  const p = prev.get(`${r.code} ${r.year - 1}`);
  out.push([r.year, r.name, r.code, r.level, r.population, p ? (100 * (r.population / p - 1)).toFixed(2) : ""].join(","));
}
writeFileSync("data/population-by-year.csv", out.join("\n") + "\n");

// Growth from each area's first year (1981; 1992 for Northern Ireland and the UK) to the latest.
const latest = Math.max(...rows.map((r) => r.year));
const areas = [...new Map(rows.map((r) => [r.code, r])).values()];
const ch = ["area,area_code,area_type,first_year,population_first_year,latest_year,population_latest_year,change_pct,change_last_year_pct"];
for (const a of areas) {
  const mine = rows.filter((r) => r.code === a.code);
  const f = mine[0], l = mine.find((r) => r.year === latest), p = prev.get(`${a.code} ${latest - 1}`);
  ch.push([a.name, a.code, a.level, f.year, f.population, latest, l.population,
    (100 * (l.population / f.population - 1)).toFixed(1), (100 * (l.population / p - 1)).toFixed(2)].join(","));
}
writeFileSync("data/growth.csv", ch.join("\n") + "\n");
console.log(`${rows.length} rows, ${rows[0].year}-${latest}`);
