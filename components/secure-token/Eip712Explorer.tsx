/*
 * SecureToken Project Overview
 * Copyright (c) 2026 Volano Ventures (https://volano.ventures)
 * Authors: Alessio Treglia (@alessio), Martin Worner (@kmw)
 * All rights reserved.
 */
"use client";

import { useState } from "react";
import { EIP712_TYPES, type Eip712Key } from "@/data/secureToken";

export default function Eip712Explorer() {
  const [activeKey, setActiveKey] = useState<Eip712Key>("enroll");
  const current = EIP712_TYPES.find((t) => t.key === activeKey) ?? EIP712_TYPES[0];

  return (
    <div className="st-explorer" aria-label="EIP-712 typed data explorer">
      <div className="st-explorer-tabs" role="tablist" aria-label="EIP-712 message types">
        {EIP712_TYPES.map((item) => {
          const active = item.key === activeKey;
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={active}
              className={`st-explorer-tab${active ? " active" : ""}`}
              onClick={() => setActiveKey(item.key)}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <div className="st-explorer-body">
        <pre className="st-explorer-code">{current.code}</pre>
        <dl className="st-explorer-meta">
          <div>
            <dt>Constant</dt>
            <dd>{current.constant}</dd>
          </div>
          <div>
            <dt>Signed By</dt>
            <dd>{current.signer}</dd>
          </div>
          <div>
            <dt>Key Contract Checks</dt>
            <dd>{current.checks}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
