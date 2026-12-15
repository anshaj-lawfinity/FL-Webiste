// Shared interlink selection. The same file is copied into every website repo:
// change it in all of them together and bump the version.
// Input entries come from the CMS endpoint /api/public/interlinks?website=...
//   { family, topic, kind, value, state, label, publicPath }
export const INTERLINK_SELECT_VERSION = "1.0.2";
export const INTERLINK_LIMITS = { nearby: 8, nearbyMin: 5, popular: 9, industry: 8, stateCities: 5, neighbourStates: 4 };

const ACRONYMS = { llp: "LLP", opc: "OPC", ngo: "NGO", gst: "GST", msme: "MSME", fssai: "FSSAI", iso: "ISO", pf: "PF", noc: "NOC", rera: "RERA", ncr: "NCR", up: "UP", cfo: "CFO", fema: "FEMA", roc: "ROC", it: "IT" };
const humanize = (value) => String(value || "").split("-").filter(Boolean)
  .map((word) => ACRONYMS[word.toLowerCase()] || word[0].toUpperCase() + word.slice(1)).join(" ");
const displayLabel = (entry) => {
  const label = String(entry.label || "").trim();
  return label ? label.split(" ").map((word) => ACRONYMS[word.toLowerCase()] || word).join(" ") : humanize(entry.value);
};

// Small stable hash, so each page starts its industry list at a different, fixed place.
const hash = (text) => [...String(text)].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) >>> 0, 7);

const isValidEntry = (entry) => entry && typeof entry.publicPath === "string" && /^\/(?!\/)/.test(entry.publicPath)
  && entry.family && entry.topic && entry.kind && entry.value;

/**
 * Returns the tabs for one page:
 *   [{ title: "Nearby" | "Popular" | "Industry", word: "in" | "for", serviceLabel, links: [{ href, name }] }]
 * Only links of the same family and topic. Never the current page, never a duplicate href,
 * never an empty tab. Returns [] when the current page is not in the entries.
 */
export function selectInterlinks(entries, currentPath, { popular = [], nearby = {}, neighbours = {} } = {}) {
  const valid = (Array.isArray(entries) ? entries : []).filter(isValidEntry);
  const current = valid.find((entry) => entry.publicPath === currentPath);
  if (!current) return [];

  const seenPaths = new Set();
  const mine = valid.filter((entry) => {
    if (entry.family !== current.family || entry.topic !== current.topic || seenPaths.has(entry.publicPath)) return false;
    seenPaths.add(entry.publicPath);
    return true;
  });
  const shown = new Set([currentPath]);
  const take = (candidates, limit) => {
    const links = [];
    for (const entry of candidates) {
      if (links.length >= limit) break;
      if (!entry || shown.has(entry.publicPath)) continue;
      shown.add(entry.publicPath);
      links.push({ href: entry.publicPath, name: displayLabel(entry) });
    }
    return links;
  };

  const rank = (entry) => { const index = popular.indexOf(entry.value); return index < 0 ? Infinity : index; };
  const byPlace = (a, b) => rank(a) - rank(b) || displayLabel(a).localeCompare(displayLabel(b));
  // A state page whose value is a popular city (e.g. Delhi) also counts as a city.
  const isCityLike = (entry) => entry.kind === "city" || (entry.kind === "state" && popular.includes(entry.value));
  const findCity = (value) => mine.find((entry) => isCityLike(entry) && entry.value === value);
  const sameStateCities = () => mine.filter((entry) => isCityLike(entry) && entry.publicPath !== currentPath
    && entry.state && entry.state === current.state).sort(byPlace);
  const neighbourStates = () => {
    const statePages = new Map(mine.filter((entry) => entry.kind === "state").map((entry) => [entry.state, entry]));
    const seen = new Set([current.state]);
    const found = [];
    let level = [current.state];
    for (let depth = 0; depth < 4 && found.length < INTERLINK_LIMITS.neighbourStates && level.length; depth++) {
      const next = [];
      for (const state of level) {
        for (const neighbour of neighbours[state] || []) {
          if (seen.has(neighbour)) continue;
          seen.add(neighbour);
          next.push(neighbour);
          if (statePages.has(neighbour)) found.push(statePages.get(neighbour));
        }
      }
      level = next;
    }
    return found.slice(0, INTERLINK_LIMITS.neighbourStates);
  };

  // With fewer than 2 nearby cities, add the own state page and then the neighbouring states.
  const withStateFallback = (list) => (list.filter(Boolean).length >= 2 ? list
    : [...list, mine.find((entry) => entry.kind === "state" && entry.state === current.state), ...neighbourStates()]);
  let near = [];
  if (nearby[current.value] && isCityLike(current)) {
    // A hub city (Delhi) shows its configured nearby cities first.
    near = withStateFallback([...nearby[current.value].map(findCity), ...sameStateCities()]);
  } else if (current.kind === "city") {
    // A city near a hub (Noida near Delhi) shows the hub, then the hub's other nearby cities
    // (Gurgaon, Ghaziabad...), then cities of its own state.
    const hubGroups = Object.entries(nearby).filter(([, values]) => values.includes(current.value));
    const hubs = hubGroups.flatMap(([hub, values]) => [findCity(hub), ...values.filter((value) => value !== current.value).map(findCity)]);
    near = withStateFallback([...hubs, ...sameStateCities()]);
  } else if (current.kind === "state") {
    near = [...sameStateCities().slice(0, INTERLINK_LIMITS.stateCities), ...neighbourStates()];
  }
  const nearLinks = take(near, INTERLINK_LIMITS.nearby);
  // City and state pages show at least 5 Nearby links when the service has them:
  // too few nearby places are topped up with its other city/state pages.
  if (["city", "state"].includes(current.kind) && nearLinks.length < INTERLINK_LIMITS.nearbyMin) {
    const others = mine.filter((entry) => entry.kind === "city" || entry.kind === "state").sort(byPlace);
    nearLinks.push(...take(others, INTERLINK_LIMITS.nearbyMin - nearLinks.length));
  }
  // Popular is always shown when the service has city/state pages: the big cities first,
  // then its other cities and states in a random order. The order is seeded by the page
  // path, so each page has its own mix but the same one on every render.
  const shuffled = (list) => list.map((entry) => [hash(`${currentPath}|${entry.publicPath}`), entry])
    .sort((a, b) => a[0] - b[0]).map(([, entry]) => entry);
  const bigCities = shuffled(mine.filter((entry) => isCityLike(entry) && popular.includes(entry.value)));
  const otherPlaces = shuffled(mine.filter((entry) => (entry.kind === "city" || entry.kind === "state") && !bigCities.includes(entry)));
  const popularLinks = take([...bigCities, ...otherPlaces], INTERLINK_LIMITS.popular);
  // A service with few pages has all of them in Nearby: Popular then repeats them, so the tab is never missing.
  if (!popularLinks.length && nearLinks.length) {
    const nearHrefs = new Set(nearLinks.map((link) => link.href));
    popularLinks.push(...shuffled([...bigCities, ...otherPlaces].filter((entry) => nearHrefs.has(entry.publicPath)))
      .slice(0, INTERLINK_LIMITS.popular).map((entry) => ({ href: entry.publicPath, name: displayLabel(entry) })));
  }

  const industries = mine.filter((entry) => entry.kind === "industry" || entry.kind === "platform")
    .sort((a, b) => displayLabel(a).localeCompare(displayLabel(b)));
  let start = 0;
  if (industries.length) {
    const own = industries.findIndex((entry) => entry.publicPath === currentPath);
    start = own >= 0 ? own + 1 : hash(currentPath) % industries.length;
  }
  const industryLinks = take([...industries.slice(start), ...industries.slice(0, start)], INTERLINK_LIMITS.industry);

  // The topic names the service ("fssai-license" -> "FSSAI License").
  const serviceLabel = humanize(current.topic);
  return [
    { title: "Nearby", word: "in", links: nearLinks },
    { title: "Popular", word: "in", links: popularLinks },
    { title: "Industry", word: "for", links: industryLinks },
  ].filter((group) => group.links.length).map((group) => ({ ...group, serviceLabel }));
}

export const countInterlinks = (groups) => new Set(groups.flatMap((group) => group.links.map((link) => link.href))).size;
