/*
 * SecureToken Project Overview
 * Copyright (c) 2026 Volano Ventures (https://volano.ventures)
 * Authors: Alessio Treglia (@alessio), Martin Worner (@kmw)
 * All rights reserved.
 */
"use client";

import Link from "next/link";
import { useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";

export default function SecureTokenNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="st-header">
      <div className="st-container st-nav-inner">
        <a className="st-brand" href="#top">
          <img src="/secure-token/securetoken-logo.svg" alt="SecureToken logo" />
          <span>SecureToken</span>
        </a>
        <div className="st-nav-right">
          <ThemeToggle className="st-theme-toggle" />
          <button
            className="st-nav-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="st-nav-links"
            aria-label="Toggle navigation"
            onClick={() => setOpen((v) => !v)}
          >
            Menu
          </button>
        </div>
        <nav
          id="st-nav-links"
          className={`st-nav-links${open ? " open" : ""}`}
          aria-label="SecureToken navigation"
        >
          <a href="#motivations" onClick={() => setOpen(false)}>Motivations</a>
          <a href="#design" onClick={() => setOpen(false)}>Design</a>
          <a href="#security" onClick={() => setOpen(false)}>Security Model</a>
          <a href="#walkthrough" onClick={() => setOpen(false)}>Walkthrough</a>
          <a href="#diagrams" onClick={() => setOpen(false)}>Diagrams</a>
          <a href="#enterprise" onClick={() => setOpen(false)}>Enterprise</a>
          <Link href="/" onClick={() => setOpen(false)}>Volano</Link>
          <a
            className="st-nav-cta"
            href="https://github.com/alessio/SecureToken"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}
