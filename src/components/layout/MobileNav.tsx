"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { NavItem } from "@/config/site";
import { contactLinks, siteConfig } from "@/config/site";
import { buttonClasses } from "@/components/ui/Button";
import { CloseIcon, MailIcon, MenuIcon, PhoneIcon } from "@/components/ui/icons";
import { cn } from "@/utils/cn";
import { Logo } from "./Logo";

type MobileNavProps = { items: NavItem[]; cta: NavItem; onDark?: boolean };

/**
 * Full-screen menu for small screens. Closes on Escape, link click, or the close button.
 * Rendered in a portal: the sticky header uses backdrop-filter, which would otherwise
 * confine this fixed-position panel to the header box.
 */
export function MobileNav({ items, cta, onDark = false }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    openButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        return;
      }
      // Keep keyboard focus inside the open menu.
      if (event.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>("a, button");
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  return (
    <>
      <button
        ref={openButtonRef}
        type="button"
        className={cn(
          "-mr-2 inline-flex size-11 items-center justify-center rounded-full",
          onDark
            ? "text-white hover:bg-white/10 focus-visible:outline-white"
            : "text-ink-950 hover:bg-ink-950/5",
        )}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(true)}
      >
        <MenuIcon className="size-6" />
        <span className="sr-only">Open menu</span>
      </button>

      {open &&
        createPortal(
          <div
            ref={panelRef}
            id={panelId}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-forest-900 text-sand-50 motion-safe:animate-[menu-in_200ms_ease-out]"
            // Any link inside the menu (logo, nav, CTA) closes it on navigation.
            onClick={(event) => {
              if ((event.target as HTMLElement).closest("a")) setOpen(false);
            }}
          >
            <div className="flex h-20 shrink-0 items-center justify-between px-5 sm:px-8">
              <Logo onDark />
              <button
                type="button"
                className="-mr-2 inline-flex size-11 items-center justify-center rounded-full hover:bg-sand-50/10 focus-visible:outline-sand-50"
                onClick={close}
              >
                <CloseIcon className="size-6" />
                <span className="sr-only">Close menu</span>
              </button>
            </div>

            <nav aria-label="Main" className="flex-1 px-5 pt-8 sm:px-8">
              <ul className="space-y-1">
                {items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block py-3 font-display text-3xl text-sand-50 hover:text-sand-200 focus-visible:outline-sand-50"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="space-y-6 border-t border-sand-50/15 px-5 py-8 sm:px-8">
              <Link
                href={cta.href}
                className={buttonClasses({ variant: "light", size: "lg", className: "w-full" })}
              >
                {cta.label}
              </Link>
              <ul className="space-y-3 text-sm text-sand-100/85">
                <li className="flex items-center gap-3">
                  <PhoneIcon className="size-5 text-sand-300" />
                  <a
                    href={contactLinks.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-sand-50 focus-visible:outline-sand-50"
                  >
                    WhatsApp {siteConfig.contact.whatsappDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <MailIcon className="size-5 text-sand-300" />
                  <a
                    href={contactLinks.email}
                    className="break-all hover:text-sand-50 focus-visible:outline-sand-50"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
