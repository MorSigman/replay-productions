// Runs before every build. Stops the build if a logo marked approved is
// missing its proof or file, so an unverified logo can never go live.
import { readFileSync, existsSync } from "node:fs";

const file = process.argv[2] ?? new URL("../src/data/clients.json", import.meta.url);
const data = JSON.parse(readFileSync(file, "utf8"));
const RELATIONS = ["client", "production", "partner"];
const errors = [];
let pending = 0;

for (const [i, l] of (data.logos ?? []).entries()) {
  const at = `logos[${i}] (${l.name ?? "ללא שם"})`;
  if (!l.name) errors.push(`${at}: חסר name`);
  if (!RELATIONS.includes(l.relation)) errors.push(`${at}: relation חייב להיות ${RELATIONS.join(" / ")}`);
  if (!l.approved) { pending++; continue; }
  if (!l.source) errors.push(`${at}: מאושר אבל חסר source (מקור לקשר / אישור בכתב)`);
  if (!l.approvedBy || !l.approvedAt) errors.push(`${at}: מאושר אבל חסרים approvedBy ו-approvedAt`);
  if (!/^\/media\/clients\/[\w.-]+\.(svg|png|webp)$/.test(l.logo ?? "")) errors.push(`${at}: logo חייב להיות קובץ תחת /media/clients/ (svg, png או webp)`);
  else if (!existsSync(new URL(`../public${l.logo}`, import.meta.url))) errors.push(`${at}: הקובץ public${l.logo} לא קיים`);
}

if (errors.length) {
  console.error("clients.json לא תקין:\n- " + errors.join("\n- "));
  process.exit(1);
}
console.log(`clients.json תקין. ${(data.logos ?? []).length - pending} לוגואים מאושרים, ${pending} ממתינים לאישור (לא יוצגו).`);
