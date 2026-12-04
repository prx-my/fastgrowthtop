"use client";

import type { NavLink } from "./types";

/** Hamburger menu for phones and tablets: a <details> disclosure that closes again once a link is picked. */
export function MobileMenu({ links }: { links: NavLink[] }) {
  return (
    <details
      className="mnav"
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) e.currentTarget.open = false;
      }}
    >
      <summary aria-label="Menu">
        <span className="mnav-icon" aria-hidden="true" />
      </summary>
      <nav aria-label="Pages">
        <ul>
          {links.map((l) => (
            <li key={l.href}><a href={l.href}>{l.label}</a></li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
