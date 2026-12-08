"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import {
  EmailIcon,
  LinkedInIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "./contact-icons";

type ContactId = "email" | "linkedin" | "phone";

type ContactValue = {
  element: HTMLSpanElement;
  canonicalValue: string;
};

export function ContactButtons() {
  const [copiedId, setCopiedId] = useState<ContactId | null>(null);
  const [status, setStatus] = useState("");
  const statusTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copiedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const selectionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const announce = useCallback((message: string) => {
    setStatus(message);
    if (statusTimer.current) clearTimeout(statusTimer.current);
    statusTimer.current = setTimeout(() => setStatus(""), 2000);
  }, []);

  const copyText = useCallback(async (text: string) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }

    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();

    try {
      if (!document.execCommand("copy")) {
        throw new Error("Clipboard copy command was rejected.");
      }
    } finally {
      document.body.removeChild(textarea);
    }
  }, []);

  const copyFromButton = useCallback(
    async (id: ContactId, text: string) => {
      try {
        await copyText(text);
        setCopiedId(id);
        announce(`Copied: ${text}`);
        if (copiedTimer.current) clearTimeout(copiedTimer.current);
        copiedTimer.current = setTimeout(() => setCopiedId(null), 1500);
      } catch {
        announce("Copy failed");
      }
    },
    [announce, copyText],
  );

  const handleSelection = useCallback(
    async ({ element, canonicalValue }: ContactValue) => {
      const selection = window.getSelection();
      const selectedText = selection?.toString().trim() ?? "";

      if (
        !selectedText ||
        !selection?.anchorNode ||
        !element.contains(selection.anchorNode)
      ) {
        return;
      }

      const text =
        selectedText === element.textContent?.trim()
          ? canonicalValue
          : selectedText;

      try {
        await copyText(text);
        announce(`Copied: ${text}`);
      } catch {
        announce("Copy failed");
      }
    },
    [announce, copyText],
  );

  const handleTouchSelection = useCallback(
    (contactValue: ContactValue) => {
      if (selectionTimer.current) clearTimeout(selectionTimer.current);
      selectionTimer.current = setTimeout(() => {
        void handleSelection(contactValue);
      }, 50);
    },
    [handleSelection],
  );

  useEffect(
    () => () => {
      if (statusTimer.current) clearTimeout(statusTimer.current);
      if (copiedTimer.current) clearTimeout(copiedTimer.current);
      if (selectionTimer.current) clearTimeout(selectionTimer.current);
    },
    [],
  );

  const emailValue = "skander.nefli@gmail.com";
  const linkedInValue = "https://www.linkedin.com/in/skander-nefli/";
  const phoneValue = "+216 21067995";

  return (
    <section
      className="footer-links"
      aria-label="Contact links"
      data-thread-anchor="footer.links"
      data-thread-label="Contact · links"
    >
      <ul className="footer-list">
        <li className="footer-item">
          <a
            className="footer-link"
            href={`mailto:${emailValue}`}
            draggable={false}
            aria-label={`Send an email to ${emailValue}`}
            onClick={(event) => {
              if (window.getSelection()?.toString().trim())
                event.preventDefault();
            }}
          >
            <span className="footer-label">01 / Email</span>
            <span
              className="footer-value"
              onMouseUp={(event) =>
                void handleSelection({
                  element: event.currentTarget,
                  canonicalValue: emailValue,
                })
              }
              onTouchEnd={(event) =>
                handleTouchSelection({
                  element: event.currentTarget,
                  canonicalValue: emailValue,
                })
              }
            >
              {emailValue}
            </span>
            <span className="footer-icon">
              <EmailIcon />
            </span>
          </a>
          <button
            className="footer-copy-button"
            type="button"
            data-copied={copiedId === "email"}
            aria-label="Copy email address"
            onClick={() => void copyFromButton("email", emailValue)}
          >
            {copiedId === "email" ? "Copied" : "Copy"}
          </button>
        </li>

        <li className="footer-item">
          <a
            className="footer-link"
            href={linkedInValue}
            target="_blank"
            rel="noopener noreferrer"
            draggable={false}
            aria-label="Open LinkedIn profile"
            onClick={(event) => {
              if (window.getSelection()?.toString().trim())
                event.preventDefault();
            }}
          >
            <span className="footer-label">02 / LinkedIn</span>
            <span
              className="footer-value"
              onMouseUp={(event) =>
                void handleSelection({
                  element: event.currentTarget,
                  canonicalValue: linkedInValue,
                })
              }
              onTouchEnd={(event) =>
                handleTouchSelection({
                  element: event.currentTarget,
                  canonicalValue: linkedInValue,
                })
              }
            >
              linkedin.com/in/skander-nefli
            </span>
            <span className="footer-icon">
              <LinkedInIcon />
            </span>
          </a>
          <button
            className="footer-copy-button"
            type="button"
            data-copied={copiedId === "linkedin"}
            aria-label="Copy LinkedIn URL"
            onClick={() => void copyFromButton("linkedin", linkedInValue)}
          >
            {copiedId === "linkedin" ? "Copied" : "Copy"}
          </button>
        </li>

        <li className="footer-item">
          <div className="footer-link">
            <span className="footer-label">03 / Phone &amp; WhatsApp</span>
            <span
              className="footer-value"
              onMouseUp={(event) =>
                void handleSelection({
                  element: event.currentTarget,
                  canonicalValue: phoneValue,
                })
              }
              onTouchEnd={(event) =>
                handleTouchSelection({
                  element: event.currentTarget,
                  canonicalValue: phoneValue,
                })
              }
            >
              {phoneValue}
            </span>
            <span className="footer-actions">
              <a
                className="footer-action"
                href="tel:+21621067995"
                draggable={false}
                aria-label="Call +216 21067995"
              >
                <PhoneIcon />
              </a>
              <a
                className="footer-action"
                href="https://wa.me/21621067995"
                target="_blank"
                rel="noopener noreferrer"
                draggable={false}
                aria-label="Message +216 21067995 on WhatsApp"
              >
                <WhatsAppIcon />
              </a>
            </span>
          </div>
          <button
            className="footer-copy-button"
            type="button"
            data-copied={copiedId === "phone"}
            aria-label="Copy phone number"
            onClick={() => void copyFromButton("phone", phoneValue)}
          >
            {copiedId === "phone" ? "Copied" : "Copy"}
          </button>
        </li>
      </ul>
      <p className="footer-status" role="status" aria-live="polite">
        {status}
      </p>
    </section>
  );
}
