/*
 * SecureToken Project Overview
 * Copyright (c) 2026 Volano Ventures (https://volano.ventures)
 * Authors: Alessio Treglia (@alessio), Martin Worner (@kmw)
 * All rights reserved.
 */
"use client";

import { useState } from "react";
import { DIAGRAMS } from "@/data/secureToken";

export default function DiagramViewer() {
  const [idx, setIdx] = useState(0);
  const current = DIAGRAMS[idx] ?? DIAGRAMS[0];

  return (
    <>
      <div className="st-diagram-tabs" role="tablist" aria-label="Protocol diagrams">
        {DIAGRAMS.map((d, i) => {
          const active = i === idx;
          return (
            <button
              key={d.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`st-diagram-tab${active ? " active" : ""}`}
              onClick={() => setIdx(i)}
            >
              {d.label}
            </button>
          );
        })}
      </div>

      <div className="st-diagram-frame">
        <img src={current.src} alt={current.alt} />
        <div className="st-diagram-caption">
          <span>{current.desc}</span>
          <a href={current.src} target="_blank" rel="noopener noreferrer">
            Open full SVG &nearr;
          </a>
        </div>
      </div>
    </>
  );
}
