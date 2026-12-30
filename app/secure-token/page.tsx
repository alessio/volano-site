/*
 * SecureToken Project Overview
 * Copyright (c) 2026 Volano Ventures (https://volano.ventures)
 * Authors: Alessio Treglia (@alessio), Martin Worner (@kmw)
 * All rights reserved.
 */

import type { Metadata } from "next";
import Link from "next/link";
import SecureTokenNav from "@/components/secure-token/SecureTokenNav";
import Eip712Explorer from "@/components/secure-token/Eip712Explorer";
import ProtocolWalkthrough from "@/components/secure-token/ProtocolWalkthrough";
import DiagramViewer from "@/components/secure-token/DiagramViewer";
import EnterpriseSection from "@/components/secure-token/EnterpriseSection";
import "./secure-token.css";

export const metadata: Metadata = {
  title: "SecureToken — Two-Factor Protection for ERC-20 Transfers | Volano Ventures",
  description:
    "TwoFactorToken locks every ERC-20 account by default and requires a separate, device-held key to sign every outgoing transfer on-chain.",
  alternates: {
    canonical: "https://volano.ventures/secure-token",
  },
  openGraph: {
    title: "SecureToken — Two-Factor Protection for ERC-20 Transfers",
    description:
      "Builder-first overview of TwoFactorToken: ERC-20 account states, EIP-712 typed authorizations, ERC-1271 authenticators, and interactive MetaMask + device walkthrough.",
    url: "https://volano.ventures/secure-token",
    type: "website",
  },
};

export default function SecureTokenPage() {
  return (
    <div className="st-page" id="top">
      <div className="st-notice-bar" role="note">
        <strong>Research prototype — unaudited, Sepolia testnet only.</strong> Not a finalized Ethereum standard. Do not hold real value.
      </div>

      <SecureTokenNav />

      <main>
        <section className="st-hero">
          <div className="st-container st-hero-grid">
            <div>
              <p className="st-eyebrow">TwoFactorToken &middot; ERC-20 Extension</p>
              <h1>Two-factor spending enforced by the token contract.</h1>
              <p className="st-hero-lede">
                TwoFactorToken locks every <code>ERC-20</code> account by default and requires a separate, device-held key to sign every outgoing transfer on-chain.
              </p>
              <div className="st-std-strip" aria-label="Standards status">
                <span className="st-std-pill st-std-pill-final">Finalized: ERC-20 &middot; EIP-712 &middot; ERC-1271</span>
                <span className="st-std-pill st-std-pill-draft">Prototype: TwoFactorToken v5 (Pre-ERC draft)</span>
                <span className="st-std-pill st-std-pill-draft">Tracked: EIP-7702 (#7)</span>
              </div>
              <div className="st-hero-actions">
                <a className="st-btn st-btn-primary" href="#walkthrough">Interactive Walkthrough</a>
                <a className="st-btn st-btn-secondary" href="#mechanism">Read the Mechanism</a>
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
                    <div className="st-hero-card-title">TwoFactorToken.sol</div>
                    <div className="st-hero-card-sub">Solidity 0.8.24 &middot; EIP-712</div>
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
                      Receives tokens freely. Plain <code>transfer</code> and <code>transferFrom</code> revert until enrolled.
                    </div>
                  </div>
                </div>
                <div className="st-hero-state-row">
                  <span className="st-state-dot enrolled" aria-hidden="true" />
                  <div>
                    <div className="st-hero-state-name">Enrolled</div>
                    <div className="st-hero-state-desc">
                      Moves funds only through <code>secureTransfer</code> with a device signature, nonce, and deadline.
                    </div>
                  </div>
                </div>
                <div className="st-hero-state-row">
                  <span className="st-state-dot recovering" aria-hidden="true" />
                  <div>
                    <div className="st-hero-state-name">Recovering</div>
                    <div className="st-hero-state-desc">
                      A guardian proposes a replacement device. Each wallet veto doubles the wait, capped at 8&times;.
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section className="st-section" id="problem">
          <div className="st-container">
            <div className="st-section-head">
              <p className="st-eyebrow">01 &middot; The Problem (Status Quo)</p>
              <h2>One compromised key drains an ERC-20 balance.</h2>
              <p>
                Standard <code>ERC-20</code> tokens trust a single private key for every spend. One phished approval or leaked seed phrase transfers the entire balance immediately.
              </p>
            </div>

            <div className="st-card-grid-2">
              <article className="st-card">
                <span className="st-card-num">Trust &amp; Approvals</span>
                <h3>Standing allowances create unbounded exposure</h3>
                <p>
                  Plain <code>transfer</code> lets a compromised wallet key drain funds directly, and <code>transferFrom</code> lets any approved spender do the same without a second check. TwoFactorToken disables both paths and requires a signed, single-use authorization per transfer.
                </p>
              </article>
              <article className="st-card">
                <span className="st-card-num">UX Friction</span>
                <h3>Hardware wallets protect funds, not daily workflows</h3>
                <p>
                  Cold storage keeps keys safe but slows routine browser transactions. Splitting authority lets a browser wallet submit transactions while a phone signs <code>EIP-712</code> digests offline without paying gas.
                </p>
              </article>
              <article className="st-card">
                <span className="st-card-num">Onboarding &amp; Fragmentation</span>
                <h3>Receiving requires no prior setup</h3>
                <p>
                  Fresh addresses stay <strong>Locked</strong> by default. Exchanges, payroll, and peers can send tokens before the recipient installs or enrolls an authenticator device.
                </p>
              </article>
              <article className="st-card">
                <span className="st-card-num">Recovery &amp; Gas</span>
                <h3>No custodian backdoor and zero device gas</h3>
                <p>
                  The authenticator never holds ETH or broadcasts transactions. A user-chosen guardian handles lost-device recovery behind an enforced time delay and bounded wallet vetoes.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="st-section st-section-alt" id="mechanism">
          <div className="st-container">
            <div className="st-section-head">
              <p className="st-eyebrow">02 &middot; How It Works (The ERC Mechanism)</p>
              <h2>State machine, roles, and EIP-712 interfaces.</h2>
              <p>
                <code>TwoFactorToken.sol</code> enforces every authorization rule on-chain. Browser consoles, QR codecs (<code>twofa:req:1:</code> / <code>twofa:sig:1:</code>), and mobile apps are transport layers only.
              </p>
            </div>

            <div className="st-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>State</th>
                    <th>Receive</th>
                    <th>Spend</th>
                    <th>Role Changes</th>
                    <th>Recovery</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><span className="st-pill st-pill-locked">Locked</span></td>
                    <td>Open</td>
                    <td>Reverts <code>Locked()</code></td>
                    <td><code>enroll</code> (wallet + device)</td>
                    <td>Unavailable until enrolled</td>
                  </tr>
                  <tr>
                    <td><span className="st-pill st-pill-enrolled">Enrolled</span></td>
                    <td>Open</td>
                    <td><code>secureTransfer</code> (device-signed)</td>
                    <td>Device-signed rotate or disable</td>
                    <td>Guardian calls <code>proposeRecovery</code></td>
                  </tr>
                  <tr>
                    <td><span className="st-pill st-pill-recovering">Recovering</span></td>
                    <td>Open</td>
                    <td>Current device stays active</td>
                    <td>Cancels pending recovery</td>
                    <td>Wait doubles per veto (max 8&times;)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="st-card-grid-4" style={{ marginBottom: "32px" }}>
              <article className="st-card">
                <span className="st-card-num">Required &middot; Owner</span>
                <h3>Wallet</h3>
                <p>Holds the token balance and submits <code>enroll</code>. Can veto a recovery proposal up to <strong>3 times</strong> per cycle.</p>
              </article>
              <article className="st-card">
                <span className="st-card-num">Required &middot; Signer</span>
                <h3>Authenticator Device</h3>
                <p>Separate key that signs <code>Enroll</code>, <code>SecureTransfer</code>, and role changes via <code>EIP-712</code>. Never pays gas.</p>
              </article>
              <article className="st-card">
                <span className="st-card-num">Optional &middot; Recovery</span>
                <h3>Guardian</h3>
                <p>Calls <code>proposeRecovery</code> if the device is lost. Cannot spend tokens or shorten the waiting period.</p>
              </article>
              <article className="st-card">
                <span className="st-card-num">Optional &middot; Override</span>
                <h3>Backup Key</h3>
                <p>High-security key with unlimited vetoes against malicious recovery proposals. Must be distinct from all other roles.</p>
              </article>
            </div>

            <Eip712Explorer />

            <div className="st-card-grid-2" style={{ marginTop: "32px" }}>
              <article className="st-card">
                <h3>Enforced On-Chain</h3>
                <ul className="st-security-list">
                  <li>
                    <span className="st-sec-mark ok" aria-hidden="true">&#10003;</span>
                    <span><strong>Distinct roles:</strong> no address can hold two roles at once (<code>InvalidAuthenticator</code> guards).</span>
                  </li>
                  <li>
                    <span className="st-sec-mark ok" aria-hidden="true">&#10003;</span>
                    <span><strong>Domain-bound signatures:</strong> <code>EIP-712</code> binds contract address, chain ID, action fields, per-account nonce, and deadline.</span>
                  </li>
                  <li>
                    <span className="st-sec-mark ok" aria-hidden="true">&#10003;</span>
                    <span><strong>Replay protection:</strong> nonces increment before state changes; OpenZeppelin <code>ECDSA</code> enforces low-s signatures.</span>
                  </li>
                  <li>
                    <span className="st-sec-mark ok" aria-hidden="true">&#10003;</span>
                    <span><strong>No plain spend bypass:</strong> <code>transfer</code> and <code>transferFrom</code> revert in every state.</span>
                  </li>
                  <li>
                    <span className="st-sec-mark ok" aria-hidden="true">&#10003;</span>
                    <span><strong>Contract authenticators:</strong> finalized <code>ERC-1271</code> support allows policy contracts without altering single-key EOAs.</span>
                  </li>
                </ul>
              </article>

              <article className="st-card">
                <h3>Known Limits &amp; Open Work</h3>
                <ul className="st-security-list">
                  <li>
                    <span className="st-sec-mark warn" aria-hidden="true">!</span>
                    <span><strong>Pre-enrollment window (#13):</strong> a compromised wallet can enroll an attacker&rsquo;s device before the owner enrolls.</span>
                  </li>
                  <li>
                    <span className="st-sec-mark warn" aria-hidden="true">!</span>
                    <span><strong>Device lost before enrollment:</strong> accounts remain <code>Locked</code> permanently. There is no issuer rescue key.</span>
                  </li>
                  <li>
                    <span className="st-sec-mark warn" aria-hidden="true">!</span>
                    <span><strong>Single factor after enrollment (P-008):</strong> one device key authorizes spending and role changes in v5.</span>
                  </li>
                  <li>
                    <span className="st-sec-mark warn" aria-hidden="true">!</span>
                    <span><strong>EIP-7702 delegated EOAs (#7):</strong> recording authenticator kind at set-time is tracked for delegated accounts.</span>
                  </li>
                  <li>
                    <span className="st-sec-mark warn" aria-hidden="true">!</span>
                    <span><strong>Unaudited prototype (#15):</strong> an independent audit is required before any mainnet deployment.</span>
                  </li>
                </ul>
              </article>
            </div>

            <div className="st-boundary-callout">
              <strong>Trust boundary:</strong> The contract enforces every authorization rule. The MetaMask browser console and QR transport codec (<code>twofa:req:1:</code> / <code>twofa:sig:1:</code>) are convenience layers only — a compromised browser page cannot forge a device signature or move tokens without the authenticator key.
            </div>
          </div>
        </section>

        <section className="st-section" id="impact">
          <div className="st-container">
            <div className="st-section-head">
              <p className="st-eyebrow">03 &middot; Why It Matters (Ecosystem Impact)</p>
              <h2>Concrete protection without breaking wallet compatibility.</h2>
              <p>
                TwoFactorToken builds on finalized standards (<code>ERC-20</code>, <code>EIP-712</code>, <code>ERC-1271</code>) so wallets, signers, and protocols integrate cleanly without inventing custom cryptography.
              </p>
            </div>

            <div className="st-card-grid-3">
              <article className="st-card">
                <span className="st-card-num">Builders &amp; Token Issuers</span>
                <h3>Drop-in policy boundary</h3>
                <p>
                  Enforce second-factor rules at the token contract instead of relying on front-end checks. Pair the same token with <code>MultiVerifier.sol</code> via <code>ERC-1271</code> for tiered treasury approvals.
                </p>
              </article>
              <article className="st-card">
                <span className="st-card-num">Wallets &amp; Authenticators</span>
                <h3>Gasless, readable signing</h3>
                <p>
                  Browser wallets keep submitting transactions while mobile or hardware signers render human-readable <code>EIP-712</code> fields. Signers never need ETH or RPC access to authorize a transfer.
                </p>
              </article>
              <article className="st-card">
                <span className="st-card-num">End-Users &amp; Treasuries</span>
                <h3>Safer defaults, recoverable keys</h3>
                <p>
                  Receive funds safely before setup. Survive a stolen browser seed without losing funds, and recover a lost phone through a time-delayed guardian rather than a custodian.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="st-section st-section-alt" id="walkthrough">
          <div className="st-container">
            <div className="st-section-head">
              <p className="st-eyebrow">04 &middot; User Protocol Walkthrough</p>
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
              <p className="st-eyebrow">05 &middot; Reference Diagrams</p>
              <h2>Architecture and state-machine visuals</h2>
              <p>
                Generated directly from the repository&rsquo;s SVG sources under <code>diagrams/</code>.
              </p>
            </div>
            <DiagramViewer />
          </div>
        </section>

        <EnterpriseSection />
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
              Research prototype, unaudited, Sepolia testnet only. Not a finalized Ethereum standard.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
