#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for MiAlforja.top
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `mialforja-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) at 840x560 and logs unique specs in data/used-image-prompts.json.
 *
 * Usage:
 *   node scripts/generate-image.mjs --slug <slug>
 *   node scripts/generate-image.mjs --all-required
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/mialforja-images";
const TOKEN = process.env.MIALFORJA_IMG_TOKEN || "mialforja-img-2026";
const MAX_BYTES = 100 * 1024;
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm low-angle editorial three-quarter rear framing showcasing mounted motorcycle side panniers and top case",
  "50mm eye-level side profile framing of an adventure touring motorcycle packed for a mountain trip",
  "85mm shallow depth-of-field close-up highlighting anodized aluminum latch, corner bumpers, and quick-mount frame",
  "45-degree elevated perspective focusing on a magnetic or quick-ring tank bag mounted over a sculpted fuel tank",
  "wide horizontal golden-hour scenic pass framing with a trail bike fitted with waterproof roll-top soft saddlebags",
  "tight editorial gear still life on a clean workshop bench displaying waterproof dry bag, straps, and packing cubes",
  "dynamic rear three-quarter angle highlighting symmetrical side luggage width and clean tail alignment",
  "overhead 60-degree studio-natural flat-lay of motorcycle straps, cargo net, waterproof pouches, and helmet lock",
  "crisp morning road-side perspective showing an open top case holding two full-face motorcycle helmets cleanly",
  "close editorial three-quarter shot of ballistic nylon waterproof soft panniers strapped securely on a gravel trail",
];

const LIGHTINGS = [
  "crisp early morning Pyrenees sunlight casting clean soft shadows across metal and nylon textures",
  "warm late-afternoon golden-hour sunbeams glazing matte polymer and brushed aluminum luggage surfaces",
  "bright overcast Atlantic coastal daylight providing neutral accurate reflections without harsh glare",
  "soft natural skylight inside a tidy sunlit motorcycle garage workshop",
  "clean high-key Mediterranean morning light highlighting waterproof tarpaulin seams and anodized latches",
  "warm amber late-day mountain pass glow accentuating rugged adventure bike luggage contours",
  "diffused alpine midday shade on a stone overlook with crisp highlights on metallic frames",
];

const SETTINGS = [
  "scenic sunlit mountain pass overlook in the Pyrenees with sweeping asphalt road softly blurred behind",
  "rugged gravel forestry trail in the Alps surrounded by pine trees and distant peaks",
  "clean concrete and timber motorcycle workshop garage with natural side window daylight",
  "dramatic northern coastal cliff highway parking bay overlooking deep blue ocean waves",
  "warm ochre desert canyon dirt road in northern Spain with dry scrubland in background",
  "quiet lakeside asphalt turnout at dawn with calm reflective water and soft mist",
  "sunlit rural stone courtyard next to a mountain inn along a European touring route",
  "modern urban paved boulevard edge beside minimalist stone architecture in morning light",
  "open highland meadow pullout along a scenic twisty pass under crisp clear sky",
  "weathered wooden workbench inside a clean expedition preparation studio",
];

const PALETTES = [
  "brushed silver aluminum, matte charcoal polymer corners, deep asphalt black, crimson accent, warm stone",
  "anodized matte black aluminum, warm ochre gravel dust, slate gray steel rack, pale cream sky",
  "deep waterproof tarpaulin charcoal, cobalt coastal backdrop, crisp stainless steel buckles, warm sunlight",
  "stealth matte black ABS shell, subtle carbon-weave lid texture, dark titanium rack, soft morning concrete",
  "ballistic black Cordura nylon, warm sand-ochre mountain backdrop, subtle crimson strap accent",
  "olive-gray adventure TPU dry pack, brushed aluminum skid plate, sunlit pine greens, neutral slate",
  "matte graphite hard-shell aerodynamic backpack, dark leather saddle, crisp daylight studio tones",
  "gunmetal alloy top box, warm terracotta alpine roadstone, soft silver highlights, bright neutral daylight",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function countExistingImages() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

async function compressUnderLimit(inputBuf, outPath) {
  let quality = 80;
  let width = 840;
  let height = 560;
  let buf = await sharp(inputBuf)
    .resize(width, height, { fit: "cover", position: "center" })
    .webp({ quality, effort: 6 })
    .toBuffer();

  while (buf.length >= MAX_BYTES && quality > 38) {
    quality -= 6;
    buf = await sharp(inputBuf)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality, effort: 6 })
      .toBuffer();
  }

  if (buf.length >= MAX_BYTES) {
    width = 760;
    height = 506;
    buf = await sharp(inputBuf)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality: 52, effort: 6 })
      .toBuffer();
  }

  fs.writeFileSync(outPath, buf);
  return { bytes: buf.length, width, height, quality };
}

async function generateOne(item, idx, usedList) {
  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath)) {
    const sz = fs.statSync(outPath).size;
    if (sz > 0 && sz < MAX_BYTES) {
      console.log(`[SKIP] ${item.slug}.webp already exists (${(sz / 1024).toFixed(1)} KB)`);
      return;
    }
  }

  const existingCount = countExistingImages();
  if (existingCount >= MAX_TOTAL_IMAGES) {
    throw new Error(
      `HARD CAP REACHED: ${existingCount}/${MAX_TOTAL_IMAGES} images already exist. Refusing API call.`
    );
  }

  if (item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(`REFUSED: ${item.slug} is not transactional with requiresImage=true.`);
  }

  const angle = CAMERA_ANGLES[idx % CAMERA_ANGLES.length];
  const lighting = LIGHTINGS[(idx * 3 + 1) % LIGHTINGS.length];
  const setting = SETTINGS[(idx * 7 + 2) % SETTINGS.length];
  const palette = PALETTES[(idx * 5 + 3) % PALETTES.length];
  const subject = item.uniqueVisualBrief || item.title;

  const prompt = [
    `Subject: ${subject}.`,
    `Camera angle: ${angle}.`,
    `Setting: ${setting}.`,
    `Lighting: ${lighting}.`,
    `Color palette: ${palette}.`,
    `Ultra-clean photorealistic editorial photograph, zero text, zero brand logos, zero watermarks.`,
  ].join(" ");

  console.log(`[GEN ${existingCount + 1}/${MAX_TOTAL_IMAGES}] ${item.slug}...`);

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-mialforja-token": TOKEN,
    },
    body: JSON.stringify({
      slug: item.slug,
      prompt,
      size: "landscape",
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok || !data?.b64_json) {
    throw new Error(`Image API failed for ${item.slug}: ${res.status} ${JSON.stringify(data)}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const stats = await compressUnderLimit(rawBuf, outPath);
  console.log(
    `[OK] ${item.slug}.webp -> ${(stats.bytes / 1024).toFixed(1)} KB (${stats.width}x${stats.height}, q=${stats.quality})`
  );

  const entry = {
    slug: item.slug,
    subject,
    angle,
    setting,
    lighting,
    palette,
    model: "gpt-image-2.5-flare",
    quality: "low",
    bytes: stats.bytes,
    width: stats.width,
    height: stats.height,
    createdAt: new Date().toISOString(),
  };

  const prevIdx = usedList.findIndex((u) => u.slug === item.slug);
  if (prevIdx >= 0) usedList[prevIdx] = entry;
  else usedList.push(entry);
  saveUsedPrompts(usedList);
}

async function main() {
  if (!fs.existsSync(SEO_PLAN_PATH)) {
    throw new Error("data/seo-plan.json not found.");
  }
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const required = plan.filter((p) => p.type === "transactional" && p.requiresImage === true);
  if (required.length > MAX_TOTAL_IMAGES) {
    throw new Error(`Plan has ${required.length} requiresImage items (> ${MAX_TOTAL_IMAGES} hard cap).`);
  }

  const usedList = loadUsedPrompts();
  const slugFlag = process.argv.indexOf("--slug");
  const allFlag = process.argv.includes("--all-required");

  if (slugFlag >= 0) {
    const targetSlug = process.argv[slugFlag + 1];
    const idx = required.findIndex((r) => r.slug === targetSlug);
    if (idx < 0) throw new Error(`Slug "${targetSlug}" is not a requiresImage transactional item.`);
    await generateOne(required[idx], idx, usedList);
    return;
  }

  if (allFlag) {
    for (let i = 0; i < required.length; i++) {
      await generateOne(required[i], i, usedList);
    }
    console.log(`Done. Total WebP images on disk: ${countExistingImages()}/${MAX_TOTAL_IMAGES}`);
    return;
  }

  console.log("Usage: node scripts/generate-image.mjs --slug <slug> | --all-required");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
