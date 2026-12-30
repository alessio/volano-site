/*
 * SecureToken Project Overview
 * Copyright (c) 2026 Volano Ventures (https://volano.ventures)
 * Authors: Alessio Treglia (@alessio), Martin Worner (@kmw)
 * All rights reserved.
 */
"use client";

import { useState } from "react";
import { WALKTHROUGH_STEPS, type StatusTone } from "@/data/secureToken";

function QrSvg({ seed }: { seed: number }) {
  const cells: { x: number; y: number }[] = [];
  for (let y = 0; y < 21; y += 1) {
    for (let x = 0; x < 21; x += 1) {
      const inFinder = (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
      if (inFinder) continue;
      const hash = ((x * 37 + y * 17 + (seed + 1) * 53) ^ (x * y + seed * 11)) % 7;
      if (hash === 0 || hash === 2 || hash === 5) {
        cells.push({ x, y });
      }
    }
  }

  return (
    <svg viewBox="0 0 21 21" width="92" height="92" aria-hidden="true">
      {[
        [0, 0],
        [14, 0],
        [0, 14],
      ].map(([ox, oy]) => (
        <g key={`${ox}-${oy}`}>
          <rect x={ox} y={oy} width="7" height="7" fill="#07152f" />
          <rect x={ox + 1} y={oy + 1} width="5" height="5" fill="#ffffff" />
          <rect x={ox + 2} y={oy + 2} width="3" height="3" fill="#008f88" />
        </g>
      ))}
      {cells.map((c) => (
        <rect key={`${c.x}-${c.y}`} x={c.x} y={c.y} width="1" height="1" fill="#0b1b36" />
      ))}
    </svg>
  );
}

export default function ProtocolWalkthrough() {
  const [stepIdx, setStepIdx] = useState(0);
  const [status, setStatus] = useState<{ text: string; tone: StatusTone }>({
    text: WALKTHROUGH_STEPS[0].mmInitialStatus,
    tone: WALKTHROUGH_STEPS[0].mmInitialTone,
  });

  const step = WALKTHROUGH_STEPS[stepIdx];

  function selectStep(nextIdx: number) {
    const clamped = Math.max(0, Math.min(WALKTHROUGH_STEPS.length - 1, nextIdx));
    const next = WALKTHROUGH_STEPS[clamped];
    setStepIdx(clamped);
    setStatus({ text: next.mmInitialStatus, tone: next.mmInitialTone });
  }

  return (
    <>
      <div className="st-step-nav" role="tablist" aria-label="Walkthrough steps">
        {WALKTHROUGH_STEPS.map((s, idx) => {
          const active = idx === stepIdx;
          return (
            <button
              key={s.label}
              type="button"
              role="tab"
              aria-selected={active}
              className={`st-step-btn${active ? " active" : ""}`}
              onClick={() => selectStep(idx)}
            >
              <span className="st-step-num">0{idx + 1}</span>
              {s.label}
            </button>
          );
        })}
      </div>

      <div className="st-walkthrough-summary">
        <div>
          <h3>{step.title}</h3>
          <p>{step.desc}</p>
        </div>
        <span className={`st-pill ${step.pillClass}`}>{step.pillText}</span>
      </div>

      <div className="st-stage-grid">
        <div className="st-browser-frame" aria-label="Desktop browser with MetaMask popup mockup">
          <div className="st-browser-chrome">
            <div className="st-chrome-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="st-chrome-url">{step.mmUrl}</div>
            <span className="st-chrome-ext">MetaMask</span>
          </div>
          <div className="st-browser-body">
            <div className="st-mm-window">
              <div className="st-mm-topbar">
                <div className="st-mm-brand">
                  <span className="st-mm-fox" aria-hidden="true">M</span>
                  <span>MetaMask</span>
                </div>
                <span className="st-mm-net">Sepolia · 11155111</span>
              </div>
              <div className="st-mm-content">
                <span className="st-mm-action-tag">{step.mmTag}</span>
                <h4 className="st-mm-title">{step.mmTitle}</h4>
                <p className="st-mm-subtitle">{step.mmSubtitle}</p>
                <div className="st-mm-fields">
                  {step.mmFields.map(([k, v]) => (
                    <div className="st-mm-row" key={k}>
                      <span>{k}</span>
                      <code>{v}</code>
                    </div>
                  ))}
                </div>
                <div className={`st-mm-status-box ${status.tone}`} role="status" aria-live="polite">
                  {status.text}
                </div>
                <div className="st-mm-btns">
                  <button
                    className="st-mm-btn st-mm-btn-cancel"
                    type="button"
                    onClick={() => setStatus({ text: step.mmCancelMsg, tone: step.mmCancelTone })}
                  >
                    {step.mmCancelLabel}
                  </button>
                  <button
                    className="st-mm-btn st-mm-btn-confirm"
                    type="button"
                    onClick={() => setStatus({ text: step.mmConfirmMsg, tone: step.mmConfirmTone })}
                  >
                    {step.mmConfirmLabel}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="st-qr-bridge" aria-label="Air-gapped QR transport bridge">
          <div className="st-qr-card">
            <QrSvg seed={step.qrPattern} />
          </div>
          <span className="st-qr-label">{step.qrPrefix}</span>
          <div className="st-qr-dir">{step.qrCaption}</div>
        </div>

        <div className="st-phone-frame" aria-label="Handheld mobile authenticator mockup">
          <div className="st-phone-screen">
            <div className="st-phone-status">
              <span>9:41</span>
              <span className="st-phone-island" aria-hidden="true" />
              <span>5G</span>
            </div>
            <div className="st-phone-banner">Testnet Only · Device Key</div>
            <div className="st-phone-app-head">
              <div className="st-phone-app-name">
                <img src="/secure-token/securetoken-logo.svg" alt="" />
                <span>2FA Signer</span>
              </div>
              <span className={`st-pill ${step.phoneBadgeClass}`} style={{ fontSize: "9.5px", padding: "2px 7px" }}>
                {step.phoneBadge}
              </span>
            </div>
            <div className="st-phone-body">
              <div className="st-phone-type">{step.phoneType}</div>
              <h4 className="st-phone-title">{step.phoneTitle}</h4>
              <p className="st-phone-desc">{step.phoneDesc}</p>
              <div className="st-phone-fields">
                {step.phoneFields.map(([k, v]) => (
                  <div className="st-phone-row" key={k}>
                    <span>{k}</span>
                    <code>{v}</code>
                  </div>
                ))}
              </div>
              <div className="st-phone-actions">
                <button
                  className="st-phone-btn st-phone-btn-primary"
                  type="button"
                  onClick={() => setStatus({ text: step.phonePrimaryMsg, tone: "success" })}
                >
                  {step.phonePrimaryLabel}
                </button>
                <button
                  className="st-phone-btn st-phone-btn-ghost"
                  type="button"
                  onClick={() => setStatus({ text: step.phoneSecondaryMsg, tone: "warn" })}
                >
                  {step.phoneSecondaryLabel}
                </button>
              </div>
            </div>
            <div className="st-phone-home" aria-hidden="true" />
          </div>
        </div>
      </div>

      <dl className="st-outcome-strip">
        <div>
          <dt>Contract Call</dt>
          <dd><code>{step.call}</code></dd>
        </div>
        <div>
          <dt>Event Emitted</dt>
          <dd><code>{step.event}</code></dd>
        </div>
        <div>
          <dt>Guard / Revert</dt>
          <dd><code>{step.guard}</code></dd>
        </div>
      </dl>

      <div className="st-walkthrough-pager">
        <button
          className="st-btn st-btn-secondary"
          type="button"
          disabled={stepIdx === 0}
          onClick={() => selectStep(stepIdx - 1)}
        >
          &larr; Previous Step
        </button>
        <span className="st-progress">
          Step {stepIdx + 1} of {WALKTHROUGH_STEPS.length}
        </span>
        <button
          className="st-btn st-btn-primary"
          type="button"
          disabled={stepIdx === WALKTHROUGH_STEPS.length - 1}
          onClick={() => selectStep(stepIdx + 1)}
        >
          Next Step &rarr;
        </button>
      </div>
    </>
  );
}
