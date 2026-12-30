/*
 * SecureToken Project Overview — Enterprise Vision section
 * Copyright (c) 2026 Volano Ventures (https://volano.ventures)
 * Authors: Alessio Treglia (@alessio), Martin Worner (@kmw)
 * All rights reserved.
 */
"use client";

import { useState } from "react";

type ApprovalMode = "small" | "large" | "change";

const APPROVAL_MODES: {
  id: ApprovalMode;
  label: string;
  rule: string;
  detail: string;
}[] = [
  {
    id: "small",
    label: "Small transfer",
    rule: "1 approval · Instant",
    detail: "Fast for everyday operations.",
  },
  {
    id: "large",
    label: "Large transfer",
    rule: "3 approvals · 1-day wait",
    detail: "Time to spot and stop anything unexpected.",
  },
  {
    id: "change",
    label: "Change approvers",
    rule: "3 approvals · 1-day wait",
    detail: "Current approvers must agree to update the team.",
  },
];

const PILLARS = [
  {
    num: "01",
    title: "No single point of failure",
    body: "Multiple approvers sign off using their phone, a hardware key, or a shared custody wallet. One lost or stolen device cannot move large amounts or change your approvers.",
  },
  {
    num: "02",
    title: "Checks that grow with risk",
    body: "Everyday transfers stay quick. Larger moves — or changes to who can approve — need more signatures and a cooling-off wait.",
  },
  {
    num: "03",
    title: "Transparent & tamper-proof",
    body: "Every request and approval is recorded publicly on chain, so teams have a clear trail of who approved what, and when.",
  },
];

export default function EnterpriseSection() {
  const [mode, setMode] = useState<ApprovalMode>("small");
  const active =
    APPROVAL_MODES.find((item) => item.id === mode) ?? APPROVAL_MODES[0];

  return (
    <section className="st-section st-section-alt st-ent-section" id="enterprise">
      <div className="st-container">
        <div className="st-section-head">
          <p className="st-eyebrow">06 · For Teams &amp; Enterprises</p>
          <h2>
            Shared approval, <em>same simple token.</em>
          </h2>
          <p>
            Organizations shouldn&rsquo;t have to trust a single person or phone
            with their funds. Our enterprise vision lets a team require multiple
            sign-offs — with bigger transfers automatically getting stricter
            checks and a waiting period.
          </p>
        </div>

        <div className="st-ent-pillars">
          {PILLARS.map((pillar) => (
            <article className="st-ent-pillar" key={pillar.num}>
              <div className="st-ent-pillar-num">{pillar.num}</div>
              <h3>{pillar.title}</h3>
              <p>{pillar.body}</p>
            </article>
          ))}
        </div>

        <div className="st-ent-example" aria-label="Example approval rules">
          <div className="st-ent-tabs" role="tablist" aria-label="Approval scenario">
            {APPROVAL_MODES.map((item) => {
              const isSelected = item.id === mode;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`st-ent-tab${isSelected ? " active" : ""}`}
                  onClick={() => setMode(item.id)}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="st-ent-out" role="tabpanel">
            <div className="st-ent-rule">{active.rule}</div>
            <div className="st-ent-sub">{active.detail}</div>
          </div>
        </div>

        <div className="st-ent-bottom">
          <p className="st-ent-status">
            <strong>Status:</strong> The team-approval rules are built and tested
            as a research prototype. Shared-key custody (MPC) and an independent
            security audit are next.
          </p>
          <a
            className="st-btn st-btn-secondary st-ent-link"
            href="https://github.com/alessio/SecureToken/blob/main/docs/enterprise_mpc_design.md"
            target="_blank"
            rel="noopener noreferrer"
          >
            Technical details &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
