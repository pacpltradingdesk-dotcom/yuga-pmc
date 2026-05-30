"use client";

import { useState, useRef, useEffect, useCallback, useId } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { asset } from "@/lib/assetPath";
import { Button } from "@/components/ui/Button";
import { navVerticals } from "@/content/nav";
import { contact } from "@/content/company";
import type { NavVertical } from "@/content/types";

/* ─── PMC dropdown (desktop) — disclosure pattern ──────────────────────── */
function PmcDropdown({
  vertical,
  panelId,
  onClose,
}: {
  vertical: NavVertical;
  panelId: string;
  onClose: () => void;
}): React.ReactElement {
  return (
    <div
      id={panelId}
      className="absolute left-1/2 top-full mt-2 -translate-x-1/2 w-56 rounded-[var(--radius-card)] border border-border bg-surface shadow-[0_8px_32px_rgba(0,0,0,0.5)] py-1 z-50"
    >
      <ul>
        {vertical.children?.map((child) => (
          <li key={child.href}>
            <Link
              href={child.href}
              onClick={onClose}
              className="block px-4 py-2.5 text-sm text-text hover:bg-surface-2 hover:text-accent focus-visible:outline-none focus-visible:bg-surface-2 focus-visible:text-accent transition-colors"
            >
              {child.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ─── Desktop nav item ──────────────────────────────────────────────────── */
function DesktopNavItem({ vertical }: { vertical: NavVertical }): React.ReactElement {
  const [open, setOpen] = useState(false);
  const hasChildren = Boolean(vertical.children?.length);
  const containerRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  const close = useCallback(() => setOpen(false), []);

  // Close on Escape — only when panel is open
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  // Close when focus leaves the container
  useEffect(() => {
    if (!open) return;
    function onFocusOut(e: FocusEvent) {
      if (containerRef.current && !containerRef.current.contains(e.relatedTarget as Node)) {
        close();
      }
    }
    const el = containerRef.current;
    el?.addEventListener("focusout", onFocusOut);
    return () => el?.removeEventListener("focusout", onFocusOut);
  }, [open, close]);

  if (!hasChildren) {
    return (
      <Link
        href={vertical.href}
        className="text-sm text-muted hover:text-text transition-colors px-1 py-2 focus-visible:outline-none focus-visible:text-accent"
      >
        {vertical.label}
      </Link>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1 text-sm text-muted hover:text-text transition-colors px-1 py-2 focus-visible:outline-none focus-visible:text-accent"
      >
        {vertical.label}
        <svg
          className={cn("w-3 h-3 transition-transform duration-200", open && "rotate-180")}
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
        >
          <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && <PmcDropdown vertical={vertical} panelId={panelId} onClose={close} />}
    </div>
  );
}

/* ─── Mobile menu ───────────────────────────────────────────────────────── */
function MobileMenu({
  open,
  onClose,
  hamburgerRef,
}: {
  open: boolean;
  onClose: () => void;
  hamburgerRef: React.RefObject<HTMLButtonElement | null>;
}): React.ReactElement {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Lock body scroll when open
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // Escape key — only when open
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // Move focus into menu when it opens; restore to hamburger on close
  useEffect(() => {
    if (open) {
      closeBtnRef.current?.focus();
    } else {
      hamburgerRef.current?.focus();
    }
  }, [open, hamburgerRef]);

  return (
    <div
      ref={menuRef}
      id="mobile-menu"
      aria-hidden={!open}
      inert={!open}
      className={cn(
        "fixed inset-0 z-40 flex flex-col bg-bg transition-opacity duration-300",
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
      )}
    >
      {/* Top bar with close button */}
      <div className="flex items-center justify-between h-16 px-5 border-b border-border shrink-0">
        <span className="font-display text-2xl font-bold tracking-widest text-text" style={{ fontFamily: "var(--font-display)" }}>
          YUGA
        </span>
        <button
          ref={closeBtnRef}
          onClick={onClose}
          aria-label="Close menu"
          className="p-2 text-muted hover:text-text focus-visible:outline-none focus-visible:text-accent"
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 6l12 12M6 18L18 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {/* Nav links */}
      <nav
        aria-label="Mobile navigation"
        className="flex-1 overflow-y-auto px-5 py-6 flex flex-col gap-1"
      >
        {navVerticals.map((vertical) => (
          <div key={vertical.href}>
            <Link
              href={vertical.href}
              onClick={onClose}
              className="block py-3 text-lg font-semibold text-text hover:text-accent focus-visible:outline-none focus-visible:text-accent border-b border-border/50"
            >
              {vertical.label}
            </Link>
            {vertical.children?.map((child) => (
              <Link
                key={child.href}
                href={child.href}
                onClick={onClose}
                className="block py-2.5 pl-4 text-sm text-muted hover:text-text focus-visible:outline-none focus-visible:text-accent"
              >
                {child.label}
              </Link>
            ))}
          </div>
        ))}
      </nav>

      {/* CTAs */}
      <div className="px-5 py-6 flex flex-col gap-3 border-t border-border shrink-0">
        <Button href="/contact" variant="primary" className="w-full justify-center">
          Get Free Consultation
        </Button>
        <Button href={contact.crmUrl} variant="ghost" external className="w-full justify-center">
          Login to CRM
        </Button>
      </div>
    </div>
  );
}

/* ─── Navbar ────────────────────────────────────────────────────────────── */
export function Navbar(): React.ReactElement {
  const [mobileOpen, setMobileOpen] = useState(false);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 lg:px-8">

          {/* Logo / Wordmark */}
          <Link href="/" className="flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm">
            {/* Logo image (1116x588 source, ~1.9:1); wordmark always visible as fallback */}
            <img
              src={asset("/yuga-logo.webp")}
              alt=""
              width={68}
              height={36}
              className="h-9 w-auto object-contain"
              aria-hidden="true"
              onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
            />
            <span
              className="font-display text-2xl font-bold tracking-widest text-text"
              style={{ fontFamily: "var(--font-display)" }}
            >
              YUGA
            </span>
          </Link>

          {/* Desktop nav */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-6"
          >
            {navVerticals.map((vertical) => (
              <DesktopNavItem key={vertical.href} vertical={vertical} />
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <Button href="/contact" variant="primary">
              Get Free Consultation
            </Button>
            <Button href={contact.crmUrl} variant="ghost" external>
              Login to CRM
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            ref={hamburgerRef}
            className="md:hidden p-2 text-muted hover:text-text focus-visible:outline-none focus-visible:text-accent"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen(true)}
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile slide-over — id="mobile-menu" lives on the toggled element */}
      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        hamburgerRef={hamburgerRef}
      />
    </>
  );
}
