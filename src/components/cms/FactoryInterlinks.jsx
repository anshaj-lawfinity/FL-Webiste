"use client";

import { useId, useState } from "react";
import Link from "next/link";

/**
 * Nearby / Popular / By Industry links for the same service.
 * variant="sidebar": card under Quick Links in the desktop sidebar.
 * variant="section": below the content on phones, where the sidebar is hidden.
 * Uses no <nav>, so FactoryCmsDomSync (which rewrites the Quick Links <nav>) never touches it.
 * Every tab's links are in the server HTML; inactive panels are only hidden.
 */
export default function FactoryInterlinks({ groups = [], variant = "sidebar", className = "" }) {
  const id = useId().replace(/:/g, "");
  const [active, setActive] = useState(0);
  const tabs = groups.filter((group) => group?.links?.length);
  if (!tabs.length) return null;
  const current = Math.min(active, tabs.length - 1);
  const isSidebar = variant === "sidebar";

  const onKeyDown = (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next = (current + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    setActive(next);
    event.currentTarget.parentElement?.querySelectorAll('[role="tab"]')[next]?.focus();
  };

  const card = (
    <div className="rounded-xl border border-violet-100 bg-white p-6 shadow-md" data-interlinks="true">
      <h3 id={`${id}-heading`} className="mb-3 text-lg font-semibold text-[#7A3EF2]">
        {tabs[current].serviceLabel} {tabs[current].word}:
      </h3>
      <div role="tablist" aria-label="Related pages" className="mb-3 flex gap-1 rounded-lg bg-violet-50 p-1">
        {tabs.map((group, index) => (
          <button
            key={group.title}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-selected={index === current}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={index === current ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={onKeyDown}
            className={`flex-1 rounded-md px-2 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A3EF2] ${
              index === current ? "bg-white text-[#7A3EF2] shadow-sm" : "text-gray-600 hover:text-[#7A3EF2]"
            }`}
          >
            {group.title}
          </button>
        ))}
      </div>
      {tabs.map((group, index) => (
        <div key={group.title} role="tabpanel" id={`${id}-panel-${index}`} aria-labelledby={`${id}-tab-${index}`} hidden={index !== current}>
          <ul className={isSidebar ? "space-y-3 text-sm text-gray-700" : "grid gap-3 text-sm text-gray-700 sm:grid-cols-2"}>
            {group.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-label={`${group.serviceLabel} ${group.word} ${link.name}`}
                  className="block hover:text-[#7A3EF2]"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );

  if (isSidebar) return card;
  return <section className={`mx-auto max-w-7xl px-4 py-6 ${className}`} aria-labelledby={`${id}-heading`}>{card}</section>;
}
