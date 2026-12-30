/*
 * SecureToken Project Overview
 * Copyright (c) 2026 Volano Ventures (https://volano.ventures)
 * Authors: Alessio Treglia (@alessio), Martin Worner (@kmw)
 * All rights reserved.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import SecureTokenNav from "@/components/secure-token/SecureTokenNav";
import Eip712Explorer from "@/components/secure-token/Eip712Explorer";
import ProtocolWalkthrough from "@/components/secure-token/ProtocolWalkthrough";
import DiagramViewer from "@/components/secure-token/DiagramViewer";
import "./secure-token.css";

const stSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-st-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SecureToken — Two-Factor Protection for ERC-20 Transfers | Volano Ventures",
  description:
    "SecureToken (TwoFactorToken) is a research ERC-20 protocol with Locked-by-default accounts, device-signed enrollment and transfers, and delayed guardian recovery.",
  alternates: {
    canonical: "https://volano.ventures/secure-token",
  },
  openGraph: {
    title: "SecureToken — Two-Factor Protection for ERC-20 Transfers",
    description:
      "Protocol overview, security model, and interactive MetaMask + handheld device walkthrough for TwoFactorToken.",
    url: "https://volano.ventures/secure-token",
    type: "website",
  },
};

export default function SecureTokenPage() {
  return (
    <div className={`st-page ${stSans.variable}`} id="top">
      <div className="st-notice-bar" role="note">
        <strong>Research code — unaudited, testnet only.</strong> Do not hold or transfer real value with this contract.
      </div>

      <SecureTokenNav />

      <main>
        <section className="st-hero">
          <div className="st-container st-hero-grid">
            <div>
              <p className="st-eyebrow">TwoFactorToken · ERC-20 Extension</p>
              <h1>Two-factor protection for ERC-20 transfers.</h1>
              <p className="st-hero-lede">
                Every account starts <strong>Locked</strong>: anyone can send you tokens, yet nothing can leave until your wallet submits an enrollment transaction signed by a separate, device-held authenticator key.
              </p>
              <div className="st-hero-actions">
                <a className="st-btn st-btn-primary" href="#walkthrough">Interactive Walkthrough</a>
                <a className="st-btn st-btn-secondary" href="#design">Protocol Design</a>
              </div>
              <div className="st-hero-metrics" aria-label="Protocol parameters">
                <div>
                  <span className="st-metric-val">0</span>
                  <span className="st-metric-lbl">Plain transfers allowed</span>
                </div>
                <div>
                  <span className="st-metric-val">5</span>
                  <span className="st-metric-lbl">EIP-712 typed actions</span>
                </div>
                <div>
                  <span className="st-metric-val">&ge; 2d</span>
                  <span className="st-metric-lbl">Min recovery delay</span>
                </div>
                <div>
                  <span className="st-metric-val">3</span>
                  <span className="st-metric-lbl">Max wallet vetoes</span>
                </div>
              </div>
            </div>

            <aside className="st-hero-card" aria-label="Account lifecycle summary">
              <div className="st-hero-card-top">
                <div className="st-hero-card-logo">
                  <img src="/secure-token/securetoken-logo.svg" alt="" />
                  <div>
                    <div className="st-hero-card-title">TwoFactorToken v5</div>
                    <div className="st-hero-card-sub">Solidity 0.8.24 · EIP-712</div>
                  </div>
                </div>
                <span className="st-state-badge-dark">Sepolia Testnet</span>
              </div>
              <div className="st-hero-states">
                <div className="st-hero-state-row">
                  <span className="st-state-dot locked" aria-hidden="true" />
                  <div>
                    <div className="st-hero-state-name">Locked (default)</div>
                    <div className="st-hero-state-desc">
                      Open to receive tokens. Plain <code>transfer</code> and <code>transferFrom</code> revert until enrolled.
                    </div>
                  </div>
                </div>
                <div className="st-hero-state-row">
                  <span className="st-state-dot enrolled" aria-hidden="true" />
                  <div>
                    <div className="st-hero-state-name">Enrolled</div>
                    <div className="st-hero-state-desc">
                      Spends only via device-signed <code>secureTransfer</code> with per-account nonces and deadlines.
                    </div>
                  </div>
                </div>
                <div className="st-hero-state-row">
                  <span className="st-state-dot recovering" aria-hidden="true" />
                  <div>
                    <div className="st-hero-state-name">Recovering</div>
                    <div className="st-hero-state-desc">
                      Guardian proposes a replacement device. Waiting period doubles after each wallet veto, up to 8&times;.
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section className="st-section" id="motivations">
          <div className="st-container">
            <div className="st-section-head">
              <p className="st-eyebrow">01 · Motivations &amp; Objectives</p>
              <h2>Why standard ERC-20 needs a second key</h2>
              <p>
                A standard ERC-20 balance is protected by a single private key. One phished approval, leaked browser seed, or compromised laptop drains an account immediately and irreversibly.
              </p>
            </div>

            <div className="st-problem-banner">
              <div>
                <h3>The Single-Key Problem</h3>
                <p>
                  Plain <code>transfer</code>, <code>transferFrom</code>, and standing token allowances turn every wallet compromise into total loss. Users face a harsh trade-off between everyday browser wallets and cold hardware setups.
                </p>
              </div>
              <div>
                <h3>The TwoFactorToken Objective</h3>
                <p>
                  Enforce strong spending rules directly inside the token contract — pairing a standard browser wallet (like MetaMask) with a separate handheld authenticator key and a non-custodial recovery path.
                </p>
              </div>
            </div>

            <div className="st-card-grid-4">
              <article className="st-card">
                <span className="st-card-num">Objective 01</span>
                <h3>Disable plain spending</h3>
                <p>Both <code>transfer</code> and <code>transferFrom</code> revert for every account, eliminating accidental or drained plain ERC-20 approvals.</p>
              </article>
              <article className="st-card">
                <span className="st-card-num">Objective 02</span>
                <h3>Separate authority</h3>
                <p>Your wallet submits transactions and holds your address; a separate device key signs typed EIP-712 authorizations without ever paying gas.</p>
              </article>
              <article className="st-card">
                <span className="st-card-num">Objective 03</span>
                <h3>Keep receiving frictionless</h3>
                <p>Fresh addresses remain Locked by default so payroll, exchanges, and peers can send tokens before the owner sets up their authenticator.</p>
              </article>
              <article className="st-card">
                <span className="st-card-num">Objective 04</span>
                <h3>Recover without custodians</h3>
                <p>A user-chosen guardian can propose a replacement device behind a doubling time delay and bounded wallet vetoes — no issuer backdoor.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="st-section st-section-alt" id="design">
          <div className="st-container">
            <div className="st-section-head">
              <p className="st-eyebrow">02 · Protocol Design</p>
              <h2>States, roles, and EIP-712 typed data</h2>
              <p>
                All rules are enforced on-chain by <code>TwoFactorToken.sol</code>. Off-chain consoles and QR codes are pure transport layers that never replace contract validation.
              </p>
            </div>

            <div className="st-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Account State</th>
                    <th>Receive Tokens</th>
                    <th>Spend Tokens</th>
                    <th>Role Changes</th>
                    <th>Guardian Recovery</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><span className="st-pill st-pill-locked">Locked</span></td>
                    <td>Yes (open)</td>
                    <td>No — reverts <code>Locked()</code></td>
                    <td><code>enroll</code> (wallet + device)</td>
                    <td>Unavailable until enrolled</td>
                  </tr>
                  <tr>
                    <td><span className="st-pill st-pill-enrolled">Enrolled</span></td>
                    <td>Yes (open)</td>
                    <td><code>secureTransfer</code> (device-signed)</td>
                    <td>Device-signed rotation / disable</td>
                    <td>Guardian can call <code>proposeRecovery</code></td>
                  </tr>
                  <tr>
                    <td><span className="st-pill st-pill-recovering">Recovering</span></td>
                    <td>Yes (open)</td>
                    <td>Current device stays authoritative</td>
                    <td>Cancels pending recovery</td>
                    <td>Wait doubles on wallet veto (cap 8&times;)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="st-card-grid-4" style={{ marginBottom: "32px" }}>
              <article className="st-card">
                <span className="st-card-num">Role · Required</span>
                <h3>Wallet (Account Owner)</h3>
                <p>Holds the token balance, submits <code>enroll</code>, can relay calls, and holds up to <strong>3 vetoes</strong> per recovery cycle.</p>
              </article>
              <article className="st-card">
                <span className="st-card-num">Role · Required</span>
                <h3>Authenticator Device</h3>
                <p>Separate signing key that approves <code>Enroll</code>, <code>SecureTransfer</code>, and role changes over EIP-712. Never pays gas.</p>
              </article>
              <article className="st-card">
                <span className="st-card-num">Role · Optional</span>
                <h3>Guardian</h3>
                <p>Proposes a replacement device via <code>proposeRecovery</code> if the authenticator is lost. Cannot spend tokens or bypass the delay.</p>
              </article>
              <article className="st-card">
                <span className="st-card-num">Role · Optional</span>
                <h3>Backup Key</h3>
                <p>High-security key that can veto a malicious recovery proposal <strong>without limit</strong>. Must be distinct from all other roles.</p>
              </article>
            </div>

            <Eip712Explorer />
          </div>
        </section>

        <section className="st-section" id="security">
          <div className="st-container">
            <div className="st-section-head">
              <p className="st-eyebrow">03 · Security Model &amp; Limits</p>
              <h2>What the contract guarantees — and what it does not</h2>
              <p>
                Explicit threat boundaries keep security reviews honest. Passing unit, invariant, and mutation suites validates the design as written, not production readiness.
              </p>
            </div>

            <div className="st-card-grid-2">
              <article className="st-card">
                <h3>Enforced On-Chain</h3>
                <ul className="st-security-list">
                  <li>
                    <span className="st-sec-mark ok" aria-hidden="true">&#10003;</span>
                    <span><strong>Role separation:</strong> no address may hold two roles simultaneously (<code>InvalidAuthenticator</code> / collision guards).</span>
                  </li>
                  <li>
                    <span className="st-sec-mark ok" aria-hidden="true">&#10003;</span>
                    <span><strong>Domain-bound EIP-712 signatures:</strong> every payload binds contract address, chain ID, action fields, per-account nonce, and inclusive deadline.</span>
                  </li>
                  <li>
                    <span className="st-sec-mark ok" aria-hidden="true">&#10003;</span>
                    <span><strong>Replay &amp; malleability defense:</strong> nonces increment strictly before state movement, and OpenZeppelin ECDSA enforces low-s signatures.</span>
                  </li>
                  <li>
                    <span className="st-sec-mark ok" aria-hidden="true">&#10003;</span>
                    <span><strong>No plain spending bypass:</strong> <code>transfer</code> and <code>transferFrom</code> always revert for both Locked and Enrolled accounts.</span>
                  </li>
                  <li>
                    <span className="st-sec-mark ok" aria-hidden="true">&#10003;</span>
                    <span><strong>Exponential recovery backoff:</strong> wait scales as <code>recoveryDelay &times; 2^vetoCount</code> (capped at 8&times;), with a 3-veto limit on the wallet key.</span>
                  </li>
                </ul>
              </article>

              <article className="st-card">
                <h3>Known Limits &amp; Open Research</h3>
                <ul className="st-security-list">
                  <li>
                    <span className="st-sec-mark warn" aria-hidden="true">!</span>
                    <span><strong>Pre-enrollment theft window (#13):</strong> an attacker holding the wallet key before enrollment can enroll their own device and guardian. Enroll promptly after receiving funds.</span>
                  </li>
                  <li>
                    <span className="st-sec-mark warn" aria-hidden="true">!</span>
                    <span><strong>Device lost before enrollment:</strong> accounts remain Locked permanently because recovery requires an enrolled state; there is no issuer rescue backdoor.</span>
                  </li>
                  <li>
                    <span className="st-sec-mark warn" aria-hidden="true">!</span>
                    <span><strong>Single-factor after enrollment (P-008):</strong> once enrolled, the device key alone authorizes spending and role changes — future v6 work explores dual-approval limits.</span>
                  </li>
                  <li>
                    <span className="st-sec-mark warn" aria-hidden="true">!</span>
                    <span><strong>Contract authenticators &amp; EIP-7702 (#7):</strong> ERC-1271 authenticators are supported, and recording the authenticator kind at set-time is tracked for delegated EOAs.</span>
                  </li>
                  <li>
                    <span className="st-sec-mark warn" aria-hidden="true">!</span>
                    <span><strong>Unaudited prototype (#15):</strong> an independent third-party security audit is required before any mainnet or real-value deployment.</span>
                  </li>
                </ul>
              </article>
            </div>

            <div className="st-boundary-callout">
              <strong>Trust boundary:</strong> The contract enforces every authorization rule. The MetaMask browser console and QR transport codec (<code>twofa:req:1:</code> / <code>twofa:sig:1:</code>) are convenience layers only — a compromised browser page cannot forge a device signature or move tokens without the authenticator key.
            </div>
          </div>
        </section>

        <section className="st-section st-section-alt" id="walkthrough">
          <div className="st-container">
            <div className="st-section-head">
              <p className="st-eyebrow">04 · User Protocol Walkthrough</p>
              <h2>Interactive MetaMask &amp; handheld device flows</h2>
              <p>
                Select any stage below and click the action buttons inside the MetaMask window or the handheld authenticator mockup to walk through the complete lifecycle.
              </p>
            </div>
            <ProtocolWalkthrough />
          </div>
        </section>

        <section className="st-section" id="diagrams">
          <div className="st-container">
            <div className="st-section-head">
              <p className="st-eyebrow">05 · Reference Diagrams</p>
              <h2>Architecture and state-machine visuals</h2>
              <p>
                Generated directly from the repository’s SVG sources under <code>diagrams/</code>.
              </p>
            </div>
            <DiagramViewer />
          </div>
        </section>
      </main>

      <footer className="st-footer">
        <div className="st-container">
          <div className="st-footer-top">
            <div className="st-footer-brand">
              <a className="st-brand" href="#top">
                <img src="/secure-token/securetoken-logo.svg" alt="SecureToken logo" />
                <span>SecureToken</span>
              </a>
              <p>
                Research implementation of ERC-20 transfers protected by a separate device-held signing key, EIP-712 authorizations, and delayed guardian recovery.
              </p>
            </div>
            <div className="st-footer-links">
              <div className="st-footer-col">
                <h4>Volano</h4>
                <ul>
                  <li><Link href="/">Volano Ventures</Link></li>
                  <li><Link href="/#cases">Case Studies</Link></li>
                  <li><Link href="/#team">Team</Link></li>
                </ul>
              </div>
              <div className="st-footer-col">
                <h4>Documentation</h4>
                <ul>
                  <li><a href="https://github.com/alessio/SecureToken/blob/main/docs/secure-erc20-README.md" target="_blank" rel="noopener noreferrer">Design &amp; Tests</a></li>
                  <li><a href="https://github.com/alessio/SecureToken/blob/main/docs/metamask_integration_design.md" target="_blank" rel="noopener noreferrer">MetaMask Integration</a></li>
                  <li><a href="https://github.com/alessio/SecureToken/blob/main/docs/mobile_authenticator_design.md" target="_blank" rel="noopener noreferrer">Mobile Authenticator</a></li>
                </ul>
              </div>
              <div className="st-footer-col">
                <h4>Repository</h4>
                <ul>
                  <li><a href="https://github.com/alessio/SecureToken/blob/main/contracts/src/TwoFactorToken.sol" target="_blank" rel="noopener noreferrer">TwoFactorToken.sol</a></li>
                  <li><a href="https://github.com/alessio/SecureToken/releases/tag/v0.1.0-testnet" target="_blank" rel="noopener noreferrer">v0.1.0-testnet</a></li>
                  <li><a href="https://github.com/alessio/SecureToken/issues" target="_blank" rel="noopener noreferrer">GitHub Issues</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="st-footer-bottom">
            <div>
              Copyright &copy; 2026 <a href="https://volano.ventures" target="_blank" rel="noopener noreferrer">Volano Ventures</a>.
              Authors: Alessio Treglia (<a href="https://github.com/alessio" target="_blank" rel="noopener noreferrer">@alessio</a>)
              and Martin Worner (<a href="https://github.com/kmw" target="_blank" rel="noopener noreferrer">@kmw</a>).
              All rights reserved.
            </div>
            <div>
              Research code, unaudited, testnet only. Do not deploy with real value without an independent security audit.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
