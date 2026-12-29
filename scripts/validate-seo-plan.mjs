#!/usr/bin/env node
/**
 * Validates data/seo-plan.json against all anti-cannibalization, volume, image cap, and ISR vault rules for MiAlforja.top.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const CLUSTERS = [
  "alforjas-blandas-impermeables",
  "maletas-laterales-rigidas",
  "baules-top-case-traseros",
  "bolsas-sobredeposito-tank-bag",
  "bolsas-sillin-rulos-estancos",
  "soportes-herrajes-fijacion",
  "mochilas-perneras-organizacion",
  "equipaje-por-moto-rutas",
];
const VALID_SUBTYPES = new Set([
  "single-product",
  "brand",
  "product-type",
  "top-ranking",
  "vs-comparison",
]);

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const errors = [];

if (plan.length !== 360) errors.push(`Expected 360 plan entries, found ${plan.length}`);

const tx = plan.filter((p) => p.type === "transactional");
const info = plan.filter((p) => p.type === "informational");
if (tx.length !== 180) errors.push(`Expected 180 transactional, found ${tx.length}`);
if (info.length !== 180) errors.push(`Expected 180 informational, found ${info.length}`);

const subtypeCounts = {};
for (const p of tx) {
  if (!VALID_SUBTYPES.has(p.transactionalSubtype)) {
    errors.push(`Invalid subtype on ${p.slug}: ${p.transactionalSubtype}`);
  }
  subtypeCounts[p.transactionalSubtype] = (subtypeCounts[p.transactionalSubtype] || 0) + 1;
  if (!Array.isArray(p.amazonBrandsModels) || p.amazonBrandsModels.length < 1) {
    errors.push(`Transactional ${p.slug} missing amazonBrandsModels`);
  }
}

const withImg = plan.filter((p) => p.requiresImage === true);
if (withImg.length !== 20) errors.push(`Expected exactly 20 requiresImage=true, found ${withImg.length}`);
for (const p of withImg) {
  if (p.type !== "transactional") errors.push(`Non-transactional has requiresImage: ${p.slug}`);
  if (p.seoStatus !== "indexed") errors.push(`requiresImage item not in Day-1 indexed: ${p.slug}`);
  if (!p.uniqueVisualBrief) errors.push(`requiresImage item missing uniqueVisualBrief: ${p.slug}`);
}

const indexed = plan.filter((p) => p.seoStatus === "indexed");
const vault = plan.filter((p) => p.seoStatus === "vault");
if (indexed.length !== 72) errors.push(`Expected 72 Day-1 indexed (20%), found ${indexed.length}`);
if (vault.length !== 288) errors.push(`Expected 288 vault (80%), found ${vault.length}`);

for (const c of CLUSTERS) {
  const cIdx = indexed.filter((p) => p.cluster === c).length;
  if (cIdx < 3) errors.push(`Cluster ${c} has only ${cIdx} Day-1 articles (<3)`);
}

// Check daily drip uniformity (no spikes > 4/day)
const vaultByDate = new Map();
for (const p of vault) {
  vaultByDate.set(p.releaseAt, (vaultByDate.get(p.releaseAt) || 0) + 1);
}
for (const [d, cnt] of vaultByDate.entries()) {
  if (cnt > 4) errors.push(`Vault drip spike on ${d}: ${cnt} articles`);
}

// Check uniqueness (0% cannibalization)
const seenSlugs = new Set();
const seenKw = new Set();
const seenTitles = new Set();
const bySlug = new Map(plan.map((p) => [p.slug, p]));

for (const p of plan) {
  if (!/^[a-z0-9-]+$/.test(p.slug) || /\b202[0-9]\b/.test(p.slug)) {
    errors.push(`Bad slug format or year in slug: ${p.slug}`);
  }
  if (seenSlugs.has(p.slug)) errors.push(`Duplicate slug: ${p.slug}`);
  seenSlugs.add(p.slug);

  const kw = String(p.primaryKeyword || "").toLowerCase().trim();
  if (!kw || seenKw.has(kw)) errors.push(`Duplicate/empty primaryKeyword "${kw}" on ${p.slug}`);
  seenKw.add(kw);

  const t = String(p.title || "").toLowerCase().trim();
  if (!t || seenTitles.has(t)) errors.push(`Duplicate/empty title "${p.title}" on ${p.slug}`);
  seenTitles.add(t);

  if (!CLUSTERS.includes(p.cluster)) errors.push(`Unknown cluster ${p.cluster} on ${p.slug}`);

  for (const rel of p.relatedClusterSlugs || []) {
    const target = bySlug.get(rel);
    if (!target) {
      errors.push(`${p.slug} links to unknown relatedClusterSlug: ${rel}`);
    } else if (target.releaseAt > p.releaseAt) {
      errors.push(`${p.slug} (${p.releaseAt}) links to future vault item ${rel} (${target.releaseAt})`);
    }
  }
}

console.log("=== SEO PLAN VALIDATION (MiAlforja.top) ===");
console.log(
  `Total: ${plan.length} | Tx: ${tx.length} | Info: ${info.length} | Indexed: ${indexed.length} | Vault: ${vault.length} | Images: ${withImg.length}`
);
console.log("Transactional subtypes:", subtypeCounts);
if (errors.length > 0) {
  console.error(`\nFAILED with ${errors.length} errors:`);
  for (const e of errors.slice(0, 30)) console.error("  -", e);
  process.exit(1);
}
console.log("SEO PLAN VALIDATION PASSED (0 errors).");
