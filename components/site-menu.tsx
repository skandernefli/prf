"use client";

import { useLenis } from "lenis/react";
import { useEffect, useRef } from "react";

import {
  EmailIcon,
  LinkedInIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/portfolio/contact-icons";

import styles from "./site-menu.module.css";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const EMAIL = "skander.nefli@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/skander-nefli/";
const PHONE = "+216 21067995";

const NAV_ITEMS = [
  { index: "01", label: "Capabilities", href: "/#capabilities" },
  { index: "02", label: "Projects", href: "/#projects" },
  { index: "03", label: "About", href: "/#conclusion" },
  { index: "04", label: "Contact", href: "/#footer" },
] as const;

type SiteMenuProps = {
  open: boolean;
  onClose: () => void;
};

export function SiteMenu({ open, onClose }: SiteMenuProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    if (!open) return;

    const root = document.documentElement;
    root.dataset.menuOpen = "true";
    lenis?.stop();

    return () => {
      delete root.dataset.menuOpen;
      lenis?.start();
    };
  }, [lenis, open]);

  useEffect(() => {
    if (!open) return;

    const overlay = overlayRef.current;
    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const frame = window.requestAnimationFrame(() => {
      closeRef.current?.focus({ preventScroll: true });
    });

    const trapFocus = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !overlay) return;

      const focusable = Array.from(
        overlay.querySelectorAll<HTMLElement>(FOCUSABLE),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus({ preventScroll: true });
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus({ preventScroll: true });
      }
    };

    document.addEventListener("keydown", trapFocus);

    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", trapFocus);
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, [onClose, open]);

  return (
    <div
      ref={overlayRef}
      className={styles.overlay}
      data-open={open}
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      aria-hidden={!open}
      inert={!open}
    >
      <div className={styles.inner}>
        <div className={styles.identity}>
          <p className={styles.identityName}>Skander Nefli</p>
          <a className={styles.identityEmail} href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <p className={styles.identityNote}>For inquiries</p>
        </div>

        <nav className={styles.nav} aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              className={styles.navLink}
              href={item.href}
              onClick={onClose}
            >
              <span className={styles.navIndex}>{item.index}</span>
              <span className={styles.navLabel}>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className={styles.display} aria-hidden="true">
          <span className={styles.displayName}>Skander Nefli</span>
          <span className={styles.displayMenu}>(Menu)</span>
        </div>

        <div className={styles.contacts} aria-label="Contact links">
          <a
            className={styles.contactLink}
            href={`mailto:${EMAIL}`}
            aria-label={`Send an email to ${EMAIL}`}
          >
            <EmailIcon />
          </a>
          <a
            className={styles.contactLink}
            href={LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open LinkedIn profile"
          >
            <LinkedInIcon />
          </a>
          <a
            className={styles.contactLink}
            href="tel:+21621067995"
            aria-label={`Call ${PHONE}`}
          >
            <PhoneIcon />
          </a>
          <a
            className={styles.contactLink}
            href="https://wa.me/21621067995"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Message ${PHONE} on WhatsApp`}
          >
            <WhatsAppIcon />
          </a>
        </div>

        <div className={styles.dots} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <button
          ref={closeRef}
          className={styles.close}
          type="button"
          aria-label="Close menu"
          onClick={onClose}
        >
          <span className={styles.closeMark} aria-hidden="true">
            (X)
          </span>
          <span>Close</span>
        </button>
      </div>
    </div>
  );
}
