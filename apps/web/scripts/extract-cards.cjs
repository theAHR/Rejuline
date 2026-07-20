const fs = require("fs");
const path = require("path");

const base = path.join(__dirname, "../../../RejulineTR/src/pages");
const outDir = path.join(__dirname, "../lib/content/products");

const files = [
  ["en/products/SkinCareOil.vue", "skin-care-oil.en.json"],
  ["tr/urunler/CiltBakimYagi.vue", "skin-care-oil.tr.json"],
  ["en/products/Nodibet.vue", "nodibet.en.json"],
  ["tr/urunler/Nodibet.vue", "nodibet.tr.json"],
];

for (const [file, out] of files) {
  const src = fs.readFileSync(path.join(base, file), "utf8");
  const start = src.indexOf("const cards = [");
  const end = src.indexOf("].map((card)", start);
  if (start === -1 || end === -1) {
    console.log("fail", file);
    continue;
  }
  const arrCode = src.slice(start + "const cards = ".length, end + 1);
  // eslint-disable-next-line no-eval
  const cards = eval(arrCode);
  fs.writeFileSync(path.join(outDir, out), JSON.stringify(cards, null, 2));
  console.log("ok", out, cards.length);
}
