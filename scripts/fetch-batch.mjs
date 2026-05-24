// Batch image fetcher — sequential, with custom destination filenames.
// Usage: node scripts/fetch-batch.mjs
// Queries are inline.

import fs from "fs";
import path from "path";

function loadEnv() {
  if (fs.existsSync(".env.local")) {
    const c = fs.readFileSync(".env.local", "utf-8");
    for (const line of c.split("\n")) {
      const t = line.trim();
      if (t && !t.startsWith("#")) {
        const i = t.indexOf("=");
        if (i !== -1) {
          const k = t.substring(0, i).trim();
          let v = t.substring(i + 1).trim();
          if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
          process.env[k] = v;
        }
      }
    }
  }
}
loadEnv();

const apiKey = process.env.PEXELS_API_KEY;
if (!apiKey) {
  console.error("PEXELS_API_KEY missing");
  process.exit(1);
}

const queries = JSON.parse(process.argv[2]);
const outputDir = process.argv[3] || "public/images";
fs.mkdirSync(outputDir, { recursive: true });

async function fetchOne(query, orientation, filename, pageIdx = 0) {
  const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=8&orientation=${orientation}`;
  const res = await fetch(url, { headers: { Authorization: apiKey } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${query}`);
  const data = await res.json();
  if (!data.photos || data.photos.length === 0) throw new Error(`No results for "${query}"`);
  const photo = data.photos[Math.min(pageIdx, data.photos.length - 1)];
  const imageUrl = photo.src.large2x || photo.src.large || photo.src.original;
  const imgRes = await fetch(imageUrl);
  if (!imgRes.ok) throw new Error(`Failed download ${imageUrl}`);
  const buf = Buffer.from(await imgRes.arrayBuffer());
  const out = path.join(outputDir, filename);
  fs.writeFileSync(out, buf);
  console.log(`✓ ${filename}   ←   ${photo.url}`);
}

(async () => {
  for (const q of queries) {
    try {
      await fetchOne(q.q, q.o || "landscape", q.f, q.p || 0);
    } catch (e) {
      console.error(`✗ ${q.f}: ${e.message}`);
    }
  }
})();
