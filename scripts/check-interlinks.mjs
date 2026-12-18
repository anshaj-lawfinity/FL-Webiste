#!/usr/bin/env node
// Checks the shared interlink selection. No network, no database.
//   node scripts/check-interlinks.mjs                 built-in fixtures
//   node scripts/check-interlinks.mjs entries.json    also every page in a saved
//                                                     /api/public/interlinks response
import assert from "node:assert/strict";
import fs from "node:fs";
import { INTERLINK_LIMITS, INTERLINK_SELECT_VERSION, countInterlinks, selectInterlinks } from "../src/lib/interlinks/select-interlinks.mjs";

const read = (file) => JSON.parse(fs.readFileSync(new URL(file, import.meta.url), "utf8"));
const config = { popular: read("../src/data/popular-cities.json").popular, nearby: read("../src/data/popular-cities.json").nearby, neighbours: read("../src/data/state-adjacency.json").neighbours };
const LIMIT = { Nearby: INTERLINK_LIMITS.nearby, Popular: INTERLINK_LIMITS.popular, Industry: INTERLINK_LIMITS.industry };

// Rules every result must follow.
function checkPage(entries, path) {
  const groups = selectInterlinks(entries, path, config);
  const byPath = new Map(entries.map((entry) => [entry.publicPath, entry]));
  const current = byPath.get(path);
  // Popular may repeat Nearby only when every Popular link is a Nearby one (a service with few pages).
  const nearHrefs = new Set(groups.find((group) => group.title === "Nearby")?.links.map((link) => link.href) || []);
  const popularGroup = groups.find((group) => group.title === "Popular");
  const popularRepeats = Boolean(popularGroup?.links.every((link) => nearHrefs.has(link.href)));
  const hrefs = groups.filter((group) => !(popularRepeats && group === popularGroup)).flatMap((group) => group.links.map((link) => link.href));
  assert.equal(new Set(hrefs).size, hrefs.length, `${path}: duplicate link`);
  for (const group of groups) {
    const own = group.links.map((link) => link.href);
    assert.equal(new Set(own).size, own.length, `${path}: duplicate link in ${group.title}`);
  }
  if (["city", "state"].includes(current.kind) && nearHrefs.size) assert.ok(popularGroup, `${path}: no Popular tab`);
  assert.ok(!hrefs.includes(path), `${path}: links to itself`);
  for (const group of groups) {
    assert.ok(group.links.length > 0, `${path}: empty ${group.title} tab`);
    assert.ok(group.links.length <= LIMIT[group.title], `${path}: too many ${group.title} links`);
    for (const link of group.links) {
      const target = byPath.get(link.href);
      assert.ok(target, `${path}: ${link.href} is not in the entries`);
      assert.ok(target.family === current.family && target.topic === current.topic, `${path}: ${link.href} is another service`);
      assert.ok(link.name, `${path}: ${link.href} has no name`);
    }
  }
  if (["city", "state"].includes(current.kind)) {
    const places = entries.filter((entry) => entry.publicPath !== path && entry.family === current.family && entry.topic === current.topic && ["city", "state"].includes(entry.kind)).length;
    const nearCount = groups.find((group) => group.title === "Nearby")?.links.length || 0;
    assert.ok(nearCount >= Math.min(INTERLINK_LIMITS.nearbyMin, places), `${path}: only ${nearCount} Nearby links`);
  }
  // Popular is shown whenever the service has a city/state page not already linked.
  const placesLeft = entries.some((entry) => entry.publicPath !== path && entry.family === current.family && entry.topic === current.topic
    && ["city", "state"].includes(entry.kind) && !hrefs.includes(entry.publicPath));
  if (placesLeft) assert.ok(groups.some((group) => group.title === "Popular"), `${path}: no Popular tab`);
  if (["base", "industry", "platform"].includes(current.kind)) assert.ok(!groups.some((group) => group.title === "Nearby"), `${path}: base/industry page has Nearby`);
  return groups;
}

const e = (topic, kind, value, state = "", extra = {}) => ({ family: "company-llp-business-entity-registration", topic, kind, value, state, label: "",
  publicPath: kind === "base" ? `/services/${value}` : kind === "industry" ? `/services/${value}-business-registration` : `/${topic}-in-${value}`, ...extra });
const fixtures = [
  e("company-registration", "base", "company-registration"),
  e("company-registration", "state", "delhi", "delhi"),
  e("company-registration", "city", "noida", "uttar-pradesh"),
  e("company-registration", "city", "gurgaon", "haryana"),
  e("company-registration", "city", "lucknow", "uttar-pradesh"),
  e("company-registration", "state", "uttar-pradesh", "uttar-pradesh"),
  e("company-registration", "state", "haryana", "haryana"),
  e("company-registration", "city", "mumbai", "maharashtra"),
  e("company-registration", "city", "pune", "maharashtra"),
  e("company-registration", "state", "maharashtra", "maharashtra"),
  e("company-registration", "city", "kochi", "kerala"),
  e("company-registration", "state", "tamil-nadu", "tamil-nadu"),
  e("company-registration", "industry", "bakery"),
  e("company-registration", "industry", "dairy"),
  e("company-registration", "industry", "wholesale"),
  e("llp-registration", "city", "noida", "uttar-pradesh"),
  e("llp-registration", "state", "uttar-pradesh", "uttar-pradesh"),
];
let checked = 0;
for (const entry of fixtures) { checkPage(fixtures, entry.publicPath); checked++; }

const tabs = (path) => Object.fromEntries(selectInterlinks(fixtures, path, config).map((group) => [group.title, group.links.map((link) => link.href)]));
// Delhi is the hub: its nearby cities come first.
assert.deepEqual(tabs("/company-registration-in-delhi").Nearby.slice(0, 2), ["/company-registration-in-gurgaon", "/company-registration-in-noida"]);
// A city links back to the hub, then the hub's other nearby cities, then its own state's cities.
assert.deepEqual(tabs("/company-registration-in-noida").Nearby.slice(0, 3), ["/company-registration-in-delhi", "/company-registration-in-gurgaon", "/company-registration-in-lucknow"]);
// A city with fewer than 2 nearby cities gets neighbouring states.
assert.ok(tabs("/company-registration-in-kochi").Nearby.includes("/company-registration-in-tamil-nadu"));
// A hub (Delhi) without nearby city pages falls back to neighbouring states.
const noNcr = fixtures.filter((entry) => !["noida", "gurgaon"].includes(entry.value));
const delhiNear = Object.fromEntries(selectInterlinks(noNcr, "/company-registration-in-delhi", config).map((group) => [group.title, group.links.map((link) => link.href)])).Nearby;
assert.ok(delhiNear?.includes("/company-registration-in-haryana") && delhiNear.includes("/company-registration-in-uttar-pradesh"));
// Popular never repeats a Nearby link.
const noida = tabs("/company-registration-in-noida");
assert.ok(!noida.Popular.some((href) => noida.Nearby.includes(href)));
// Base page: Popular and Industry only. Another topic (LLP) never appears.
const base = tabs("/services/company-registration");
assert.deepEqual(Object.keys(base), ["Popular", "Industry"]);
assert.ok(!JSON.stringify(tabs("/company-registration-in-noida")).includes("/llp-registration"));
// Industry page starts after itself, the same way every time.
assert.deepEqual(tabs("/services/bakery-business-registration").Industry, ["/services/dairy-business-registration", "/services/wholesale-business-registration"]);
assert.deepEqual(tabs("/services/company-registration"), base);
// Unknown page or bad input gives no tabs.
assert.deepEqual(selectInterlinks(fixtures, "/not-a-page", config), []);
assert.deepEqual(selectInterlinks(null, "/x", config), []);
assert.deepEqual(selectInterlinks([{ publicPath: "//evil.com", family: "a", topic: "b", kind: "city", value: "c" }], "//evil.com", config), []);
// The same destination in Nearby and Popular is one automatic link, not two.
const oneDestination = [e("one-link-service", "state", "delhi", "delhi"), e("one-link-service", "state", "haryana", "haryana")];
const oneDestinationGroups = selectInterlinks(oneDestination, oneDestination[0].publicPath, config);
assert.equal(new Set(oneDestinationGroups.flatMap((group) => group.links.map((link) => link.href))).size, 1);
assert.equal(countInterlinks(oneDestinationGroups), 1);
checked++;

if (process.argv[2]) {
  const payload = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
  const entries = payload.entries || payload;
  let withTabs = 0;
  for (const entry of entries) { if (checkPage(entries, entry.publicPath).length) withTabs++; checked++; }
  console.log(`real data: ${entries.length} pages checked, ${withTabs} have tabs`);
}
console.log(`PASS v${INTERLINK_SELECT_VERSION}: ${checked} checks`);
