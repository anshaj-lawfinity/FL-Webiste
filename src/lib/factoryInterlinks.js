import adjacency from "@/data/state-adjacency.json";
import cities from "@/data/popular-cities.json";
import { selectInterlinks } from "./interlinks/select-interlinks.mjs";

const WEBSITE = "factorylicence.in";
const TIMEOUT_MS = process.env.NODE_ENV === "development" ? 15000 : 4000;
const CMS_BASE_URL = (
  process.env.NEXT_PUBLIC_CRM_CMS_BASE_URL ||
  process.env.CRM_CMS_BASE_URL ||
  (process.env.NODE_ENV === "development" ? "http://localhost:3000" : "https://internal.lawfinity.in")
).replace(/\/+$/, "");

function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`timed out after ${ms} ms`)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

// One cached list per website; every page selects its own links from it.
async function getInterlinkEntries() {
  const response = await withTimeout(fetch(`${CMS_BASE_URL}/api/public/interlinks?website=${WEBSITE}`, {
    next: { revalidate: process.env.NODE_ENV === "development" ? 0 : 3600 },
  }), TIMEOUT_MS);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const payload = await response.json();
  if (!payload?.success || !Array.isArray(payload.entries)) throw new Error("unexpected response");
  return payload.entries;
}

// Nearby / Popular / By Industry tabs for one page, or [] (the block is then hidden).
export async function getFactoryInterlinks(currentPath) {
  try {
    const groups = selectInterlinks(await getInterlinkEntries(), currentPath, {
      popular: cities.popular,
      nearby: cities.nearby,
      neighbours: adjacency.neighbours,
    });
    return groups.length ? groups : [];
  } catch (error) {
    console.warn(`[factory-interlink] No interlinks for ${currentPath}: ${error.message}`);
    return [];
  }
}
