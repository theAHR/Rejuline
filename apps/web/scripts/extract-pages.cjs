const fs = require("fs");
const path = require("path");

function parseInnovationVue(filePath) {
  const src = fs.readFileSync(filePath, "utf8");
  const titleMatch = src.match(/<h1>([^<]+)<\/h1>/);
  const title = titleMatch ? titleMatch[1].trim() : "";

  const cardMatch = src.match(/<div class="content-card">([\s\S]*?)<\/div>\s*<\/article>/);
  if (!cardMatch) return { title, sections: [] };

  const html = cardMatch[1];
  const sectionParts = html.split(/<section class="block">/).slice(1);
  const sections = sectionParts.map((part) => {
    const section = { paragraphs: [], ordered: [] };

    const h2 = part.match(/<h2>([^<]+)<\/h2>/);
    const h3 = part.match(/<h3>(?! class)([^<]+)<\/h3>/);
    if (h2) {
      section.heading = h2[1].trim();
      section.headingLevel = 2;
    } else if (h3) {
      section.heading = h3[1].trim();
      section.headingLevel = 3;
    }

    const subhead = part.match(/<h3 class="subhead">([^<]+)<\/h3>/);
    if (subhead) section.subhead = subhead[1].trim();

    const formula = part.match(/<p class="formula-line">\s*([\s\S]*?)\s*<\/p>/);
    if (formula) section.formula = formula[1].trim();

    const paragraphs = [...part.matchAll(/<p(?![^>]*class)[^>]*>\s*([\s\S]*?)\s*<\/p>/g)];
    paragraphs.forEach((m) => {
      const text = m[1].replace(/\s+/g, " ").trim();
      if (text) section.paragraphs.push(text);
    });

    const ordered = part.match(/<ol class="numbered">([\s\S]*?)<\/ol>/);
    if (ordered) {
      section.ordered = [...ordered[1].matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) =>
        m[1].replace(/\s+/g, " ").trim()
      );
    }

    return section;
  });

  return { title, sections };
}

function parseProtocolVue(filePath) {
  const src = fs.readFileSync(filePath, "utf8");
  const titleMatch = src.match(/<h1>([^<]+)<\/h1>/);
  const leadMatch = src.match(/<p class="lead">\s*([\s\S]*?)\s*<\/p>/);
  const title = titleMatch ? titleMatch[1].trim() : "";
  const lead = leadMatch ? leadMatch[1].replace(/\s+/g, " ").trim() : "";

  const cardMatch = src.match(/<div class="content-card">([\s\S]*?)<\/div>\s*<\/article>/);
  const sections = [];
  if (cardMatch) {
    const sectionParts = cardMatch[1].split(/<section class="block">/).slice(1);
    for (const part of sectionParts) {
      const h2 = part.match(/<h2>([^<]+)<\/h2>/);
      const section = { title: h2 ? h2[1].trim() : "", ordered: [], list: [] };
      const steps = part.match(/<ol class="steps">([\s\S]*?)<\/ol>/);
      if (steps) {
        section.ordered = [...steps[1].matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) =>
          m[1].replace(/\s+/g, " ").trim()
        );
      }
      const bullets = part.match(/<ul class="bullets">([\s\S]*?)<\/ul>/);
      if (bullets) {
        section.list = [...bullets[1].matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) =>
          m[1].replace(/\s+/g, " ").trim()
        );
      }
      sections.push(section);
    }
  }

  return { title, lead, sections, video: "/RejulineSkinCareProtocol.mp4" };
}

function parseSimpleProduct(filePath) {
  const src = fs.readFileSync(filePath, "utf8");
  const h1 = src.match(/<h1>([^<]+)<\/h1>/);
  const coming = src.match(/<p class="coming-soon">([^<]+)<\/p>/);
  const desc = src.match(/<p class="description">\s*([\s\S]*?)\s*<\/p>/);
  const hero = src.match(/src="(\/[^"]+)"[^>]*class="hero-img"/);
  const image = src.match(/<div class="image-card">[\s\S]*?src="([^"]+)"/);

  return {
    name: h1 ? h1[1].trim() : "",
    comingSoon: coming ? coming[1].trim() : "",
    description: desc ? desc[1].trim() : "",
    heroImage: hero ? hero[1] : undefined,
    image: image ? image[1] : undefined,
  };
}

const base = path.join(__dirname, "../../../RejulineTR/src/pages");
const out = path.join(__dirname, "../lib/content");

const innovationEn = parseInnovationVue(path.join(base, "en/RejulineInnovation.vue"));
const innovationTr = parseInnovationVue(path.join(base, "tr/RejulineYenilikler.vue"));
const protocolEn = parseProtocolVue(path.join(base, "en/SkinCareProtocol.vue"));

const simpleProducts = {
  en: {
    linolife: parseSimpleProduct(path.join(base, "en/products/Linolife.vue")),
    tensolin: parseSimpleProduct(path.join(base, "en/products/Tensolin.vue")),
    "rose-water": parseSimpleProduct(path.join(base, "en/products/RejulineRoseWater.vue")),
  },
  tr: {
    linolife: parseSimpleProduct(path.join(base, "tr/urunler/Linolife.vue")),
    tensolin: parseSimpleProduct(path.join(base, "tr/urunler/Tensolin.vue")),
    "rose-water": parseSimpleProduct(path.join(base, "tr/urunler/RejulineGulSuları.vue")),
  },
};

fs.writeFileSync(path.join(out, "innovation.en.json"), JSON.stringify(innovationEn, null, 2));
fs.writeFileSync(path.join(out, "innovation.tr.json"), JSON.stringify(innovationTr, null, 2));
fs.writeFileSync(path.join(out, "protocol.en.json"), JSON.stringify(protocolEn, null, 2));
fs.writeFileSync(
  path.join(out, "simple-products.json"),
  JSON.stringify(simpleProducts, null, 2)
);

console.log("innovation en sections:", innovationEn.sections.length);
console.log("innovation tr sections:", innovationTr.sections.length);
console.log("protocol sections:", protocolEn.sections.length);
