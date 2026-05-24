import fs from 'fs';
import path from 'path';

// Helper to parse .env.local or standard env
function loadEnv() {
  if (fs.existsSync('.env.local')) {
    const envContent = fs.readFileSync('.env.local', 'utf-8');
    for (const line of envContent.split('\n')) {
      const trimmed = line.trim();
      if (trimmed && !trimmed.startsWith('#')) {
        const idx = trimmed.indexOf('=');
        if (idx !== -1) {
          const key = trimmed.substring(0, idx).trim();
          let val = trimmed.substring(idx + 1).trim();
          if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
            val = val.slice(1, -1);
          }
          process.env[key] = val;
        }
      }
    }
  }
}

loadEnv();

const apiKey = process.env.PEXELS_API_KEY;

const query = process.argv[2];
const count = parseInt(process.argv[3], 10) || 1;
const orientation = process.argv[4] || 'landscape';
const outputDir = process.argv[5];

if (!query || !outputDir) {
  console.error('Usage: node scripts/fetch-images.mjs "<query>" <count> <orientation> <output_dir>');
  process.exit(1);
}

if (!apiKey) {
  console.error('Error: PEXELS_API_KEY not found in environment or .env.local');
  process.exit(1);
}

async function fetchImage() {
  try {
    const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=${count}&orientation=${orientation}`;
    console.log(`Fetching from Pexels: "${query}" (orientation: ${orientation})...`);
    
    const response = await fetch(url, {
      headers: {
        Authorization: apiKey,
      },
    });

    if (!response.ok) {
      throw new Error(`Pexels API responded with status ${response.status}`);
    }

    const data = await response.json();
    if (!data.photos || data.photos.length === 0) {
      throw new Error(`No photos found for query: "${query}"`);
    }

    const photo = data.photos[0];
    const imageUrl = photo.src.large2x || photo.src.original;
    console.log(`Found image: ${photo.url}`);
    console.log(`Downloading: ${imageUrl}`);

    const imageResponse = await fetch(imageUrl);
    if (!imageResponse.ok) {
      throw new Error(`Failed to download image from ${imageUrl}`);
    }

    const arrayBuffer = await imageResponse.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Create the output directory if it does not exist
    fs.mkdirSync(outputDir, { recursive: true });

    // Determine file extension (usually jpeg)
    const ext = 'jpg';
    const outputPath = path.join(outputDir, `image.${ext}`);

    fs.writeFileSync(outputPath, buffer);
    console.log(`Successfully saved image to ${outputPath}`);
  } catch (error) {
    console.error('Error fetching image:', error.message);
    process.exit(1);
  }
}

fetchImage();
