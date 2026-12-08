"use client";

import { Link } from "next-view-transitions";
import { useCallback, useEffect, useState } from "react";

import { SiteMenu } from "@/components/site-menu";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    window.addEventListener("popstate", closeMenu);
    return () => window.removeEventListener("popstate", closeMenu);
  }, [closeMenu]);

  return (
    <>
      <header className="site-header">
        <Link className="wordmark" href="/#top" aria-label="Skander Nefli home">
          SN
        </Link>
        <button
          className="menu-trigger"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="menu-trigger-disc" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <path d="M12 4v15M6 13l6 6 6-6" />
            </svg>
          </span>
          <span className="menu-trigger-label" aria-hidden="true">
            Menu
          </span>
        </button>
      </header>
      <SiteMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}
