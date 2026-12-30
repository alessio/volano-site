/*
 * SecureToken Project Overview
 * Copyright (c) 2026 Volano Ventures (https://volano.ventures)
 * Authors: Alessio Treglia (@alessio), Martin Worner (@kmw)
 * All rights reserved.
 */

export type Eip712Key = "enroll" | "transfer" | "setAuth" | "setGuardian" | "setBackup";

export type Eip712Def = {
  key: Eip712Key;
  label: string;
  code: string;
  constant: string;
  signer: string;
  checks: string;
};

export const EIP712_TYPES: Eip712Def[] = [
  {
    key: "enroll",
    label: "Enroll",
    code: "Enroll(\n  address account,\n  address authenticator,\n  address guardian,\n  address backup,\n  uint256 nonce,\n  uint256 deadline\n)",
    constant: "ENROLL_TYPEHASH",
    signer: "New authenticator device key",
    checks: "msg.sender == account, NotAlreadyEnrolled, distinct roles, inclusive deadline, nonce",
  },
  {
    key: "transfer",
    label: "SecureTransfer",
    code: "SecureTransfer(\n  address from,\n  address to,\n  uint256 amount,\n  uint256 nonce,\n  uint256 deadline\n)",
    constant: "TRANSFER_TYPEHASH",
    signer: "Enrolled authenticator device key",
    checks: "Account Enrolled, block.timestamp <= deadline, nonce match, low-s ECDSA / ERC-1271",
  },
  {
    key: "setAuth",
    label: "SetAuthenticator",
    code: "SetAuthenticator(\n  address account,\n  address newAuthenticator,\n  uint256 nonce,\n  uint256 deadline\n)",
    constant: "SET_AUTH_TYPEHASH",
    signer: "Current authenticator device key",
    checks: "0 disables 2FA (returns Locked); clears pending recovery & resets vetoCount",
  },
  {
    key: "setGuardian",
    label: "SetGuardian",
    code: "SetGuardian(\n  address account,\n  address newGuardian,\n  uint256 nonce,\n  uint256 deadline\n)",
    constant: "SET_GUARDIAN_TYPEHASH",
    signer: "Current authenticator device key",
    checks: "No role collision; clears any pending recovery",
  },
  {
    key: "setBackup",
    label: "SetBackup",
    code: "SetBackup(\n  address account,\n  address newBackup,\n  uint256 nonce,\n  uint256 deadline\n)",
    constant: "SET_BACKUP_TYPEHASH",
    signer: "Current authenticator device key",
    checks: "No role collision; clears any pending recovery",
  },
];

export type StatusTone = "neutral" | "success" | "error" | "warn";

export type WalkthroughStep = {
  label: string;
  title: string;
  desc: string;
  pillText: string;
  pillClass: "st-pill-locked" | "st-pill-enrolled" | "st-pill-recovering";
  mmUrl: string;
  mmTag: string;
  mmTitle: string;
  mmSubtitle: string;
  mmFields: [string, string][];
  mmInitialStatus: string;
  mmInitialTone: StatusTone;
  mmCancelLabel: string;
  mmConfirmLabel: string;
  mmConfirmMsg: string;
  mmConfirmTone: StatusTone;
  mmCancelMsg: string;
  mmCancelTone: StatusTone;
  qrPrefix: string;
  qrCaption: string;
  qrPattern: number;
  phoneBadge: string;
  phoneBadgeClass: "st-pill-locked" | "st-pill-enrolled" | "st-pill-recovering";
  phoneType: string;
  phoneTitle: string;
  phoneDesc: string;
  phoneFields: [string, string][];
  phonePrimaryLabel: string;
  phoneSecondaryLabel: string;
  phonePrimaryMsg: string;
  phoneSecondaryMsg: string;
  call: string;
  event: string;
  guard: string;
};

export const WALKTHROUGH_STEPS: WalkthroughStep[] = [
  {
    label: "Locked",
    title: "1. Locked by Default (Receive Open, Spend Blocked)",
    desc: "Alice receives 100 TFT before enrolling any device. Receiving works like any ERC-20, but attempting a plain transfer reverts on-chain with Locked().",
    pillText: "State: Locked",
    pillClass: "st-pill-locked",
    mmUrl: "https://volano.ventures/secure-token#locked",
    mmTag: "Plain ERC-20 Attempt",
    mmTitle: "transfer(10 TFT → Clare)",
    mmSubtitle: "Alice has 100 TFT, no authenticator enrolled yet.",
    mmFields: [
      ["Account", "0xA11c…e902 (Alice)"],
      ["Balance", "100.00 TFT"],
      ["Authenticator", "0x0000…0000 (none)"],
      ["Method", "transfer(address,uint256)"],
    ],
    mmInitialStatus: "Ready to simulate plain transfer on Locked account.",
    mmInitialTone: "neutral",
    mmCancelLabel: "Reset",
    mmConfirmLabel: "Try transfer()",
    mmConfirmMsg: "Reverted on-chain: Locked() — plain transfers are disabled.",
    mmConfirmTone: "error",
    mmCancelMsg: "Reset to initial Locked state. Enroll a device to unlock spending.",
    mmCancelTone: "neutral",
    qrPrefix: "No QR yet",
    qrCaption: "Enroll first to pair device",
    qrPattern: 0,
    phoneBadge: "Unpaired",
    phoneBadgeClass: "st-pill-locked",
    phoneType: "Device Key Ready",
    phoneTitle: "Pair with Wallet",
    phoneDesc: "Your handheld authenticator holds a separate secp256k1 key. Share its public address to begin enrollment.",
    phoneFields: [
      ["Device Key", "0xD3v1…4f8a"],
      ["Network", "Sepolia (11155111)"],
      ["Gas Paid", "0 ETH (never pays gas)"],
    ],
    phonePrimaryLabel: "Show Pairing Address",
    phoneSecondaryLabel: "Back",
    phonePrimaryMsg: "Pairing address ready: 0xD3v1…4f8a. Proceed to Step 2 to enroll.",
    phoneSecondaryMsg: "Device stays offline and holds no ETH.",
    call: "transfer(clare, 10e18)",
    event: "(none — reverted)",
    guard: "error Locked()",
  },
  {
    label: "Pair & Enroll",
    title: "2. Pair & Enroll (Both Factors Approve One Message)",
    desc: "MetaMask displays the enrollment transaction while the handheld device scans twofa:req:1:, shows all roles in plain text, and returns a twofa:sig:1: EIP-712 signature.",
    pillText: "State: Locked → Enrolled",
    pillClass: "st-pill-enrolled",
    mmUrl: "https://volano.ventures/secure-token#enroll",
    mmTag: "Two-Factor Enrollment",
    mmTitle: "enroll(device, guardian, backup)",
    mmSubtitle: "Alice’s wallet submits enroll() with the device’s EIP-712 signature.",
    mmFields: [
      ["Account", "0xA11c…e902 (Alice)"],
      ["Authenticator", "0xD3v1…4f8a (Phone)"],
      ["Guardian", "0xG4rd…7c11 (Optional)"],
      ["Backup", "0xB4ck…91a0 (Optional)"],
      ["Device Sig", "twofa:sig:1:0x8f3a…e21c"],
    ],
    mmInitialStatus: "Waiting for handheld device signature (Approve on phone or Confirm here).",
    mmInitialTone: "warn",
    mmCancelLabel: "Reject",
    mmConfirmLabel: "Confirm enroll()",
    mmConfirmMsg: "Confirmed on Sepolia. Alice is now Enrolled (event Enrolled emitted).",
    mmConfirmTone: "success",
    mmCancelMsg: "Rejected in MetaMask. Account remains Locked; nothing sent.",
    mmCancelTone: "error",
    qrPrefix: "twofa:req:1: ↔ twofa:sig:1:",
    qrCaption: "Scan request → return signature",
    qrPattern: 1,
    phoneBadge: "Sign Request",
    phoneBadgeClass: "st-pill-recovering",
    phoneType: "EIP-712 · Enroll",
    phoneTitle: "Approve Account Enrollment",
    phoneDesc: "Confirm that you are pairing this device with Alice’s wallet and recovery roles.",
    phoneFields: [
      ["Account", "0xA11c…e902"],
      ["New Device", "0xD3v1…4f8a"],
      ["Guardian", "0xG4rd…7c11"],
      ["Nonce / Exp", "0 · +15 min"],
    ],
    phonePrimaryLabel: "Approve & Sign QR",
    phoneSecondaryLabel: "Decline",
    phonePrimaryMsg: "Signed! twofa:sig:1:0x8f3a…e21c ready for MetaMask submission.",
    phoneSecondaryMsg: "Declined on handheld device. No signature generated.",
    call: "enroll(device, guardian, backup, 0, deadline, sig)",
    event: "Enrolled(alice, device, guardian, backup)",
    guard: "AlreadyEnrolled · BadSignature · InvalidAuthenticator",
  },
  {
    label: "Secure Transfer",
    title: "3. Device-Signed Secure Transfer",
    desc: "To send 40 TFT to Clare, the phone signs a SecureTransfer digest binding recipient, amount, nonce, and deadline. MetaMask (or any relayer) submits it on-chain.",
    pillText: "State: Enrolled",
    pillClass: "st-pill-enrolled",
    mmUrl: "https://volano.ventures/secure-token#transfer",
    mmTag: "Protected Spend",
    mmTitle: "secureTransfer(40 TFT → Clare)",
    mmSubtitle: "Authorized by enrolled device key 0xD3v1…4f8a. Nonce increments before transfer.",
    mmFields: [
      ["From", "0xA11c…e902 (Alice)"],
      ["To", "0xC1a2…b441 (Clare)"],
      ["Amount", "40.00 TFT"],
      ["Nonce", "1 (consumed atomically)"],
      ["Deadline", "Inclusive (block.timestamp ≤ exp)"],
    ],
    mmInitialStatus: "Device signature pending. Approve on phone, then submit.",
    mmInitialTone: "neutral",
    mmCancelLabel: "Reject",
    mmConfirmLabel: "Submit Tx",
    mmConfirmMsg: "Success! 40 TFT sent to Clare. Alice nonce is now 2.",
    mmConfirmTone: "success",
    mmCancelMsg: "Cancelled. Nonce remains 1; tokens did not move.",
    mmCancelTone: "error",
    qrPrefix: "twofa:req:1: → twofa:sig:1:",
    qrCaption: "Human-readable approval",
    qrPattern: 2,
    phoneBadge: "Action Required",
    phoneBadgeClass: "st-pill-enrolled",
    phoneType: "EIP-712 · SecureTransfer",
    phoneTitle: "Send 40.00 TFT?",
    phoneDesc: "Check recipient and amount carefully before signing.",
    phoneFields: [
      ["Recipient", "0xC1a2…b441 (Clare)"],
      ["Amount", "40.00 TFT"],
      ["Contract", "TwoFactorToken"],
      ["Nonce / Exp", "1 · +10 min"],
    ],
    phonePrimaryLabel: "Sign Transfer",
    phoneSecondaryLabel: "Reject",
    phonePrimaryMsg: "Signature created (low-s ECDSA). Scan into MetaMask to broadcast.",
    phoneSecondaryMsg: "Transfer rejected on handheld device.",
    call: "secureTransfer(alice, clare, 40e18, 1, deadline, sig)",
    event: "SecureTransfer(alice, clare, 40e18)",
    guard: "Expired · BadNonce · BadSignature",
  },
  {
    label: "Recovery & Veto",
    title: "4. Guardian Recovery, Doubling Delay & Wallet Veto",
    desc: "If the phone is lost, the guardian calls proposeRecovery. During the wait, Alice’s wallet can veto up to 3 times (doubling the wait: 1× → 2× → 4× → 8×). Once elapsed, executeRecovery installs the new device.",
    pillText: "State: Recovering",
    pillClass: "st-pill-recovering",
    mmUrl: "https://volano.ventures/secure-token#recovery",
    mmTag: "Recovery Window Active",
    mmTitle: "cancelRecovery / executeRecovery",
    mmSubtitle: "Guardian proposed replacement device 0xN3wD…88fe. Wallet veto budget: 1 of 3 used.",
    mmFields: [
      ["New Device", "0xN3wD…88fe"],
      ["Wait Period", "4 days (2× base 2-day delay)"],
      ["Wallet Vetoes", "1 / 3 used (backup unlimited)"],
      ["Status", "Pending execution after delay"],
    ],
    mmInitialStatus: "Click Confirm to execute after delay, or Veto to cancel & double wait.",
    mmInitialTone: "warn",
    mmCancelLabel: "Veto (cancel)",
    mmConfirmLabel: "Execute Recovery",
    mmConfirmMsg: "Executed! Alice’s authenticator is now 0xN3wD…88fe. vetoCount reset to 0.",
    mmConfirmTone: "success",
    mmCancelMsg: "Vetoed by wallet! Pending recovery deleted; next wait is 8 days (4×).",
    mmCancelTone: "warn",
    qrPrefix: "No old-device QR needed",
    qrCaption: "Guardian → timelock → new device",
    qrPattern: 3,
    phoneBadge: "New Device",
    phoneBadgeClass: "st-pill-recovering",
    phoneType: "Recovery Notice",
    phoneTitle: "Pending Replacement",
    phoneDesc: "The old device remains authoritative until the timelock expires and executeRecovery succeeds.",
    phoneFields: [
      ["Old Device", "0xD3v1…4f8a (lost)"],
      ["Proposed", "0xN3wD…88fe (new)"],
      ["Delay Rule", "delay × 2^vetoCount"],
      ["Cap", "8× base delay"],
    ],
    phonePrimaryLabel: "Check Status",
    phoneSecondaryLabel: "Simulate Wait",
    phonePrimaryMsg: "Recovery pending. Alert owners within the delay window (P-011).",
    phoneSecondaryMsg: "Timelock elapsed on-chain. Ready for executeRecovery(alice).",
    call: "proposeRecovery / cancelRecovery / executeRecovery",
    event: "RecoveryProposed · RecoveryCancelled · RecoveryExecuted",
    guard: "NotGuardian · VetoLimitReached · RecoveryNotReady",
  },
  {
    label: "Rotate / Disable",
    title: "5. Device-Signed Key Rotation & Disable",
    desc: "An enrolled device can sign SetAuthenticator to rotate to a new hardware key (clearing any pending recovery and resetting vetoCount) or pass address(0) to return the account to Locked.",
    pillText: "State: Enrolled → Locked / Rotated",
    pillClass: "st-pill-enrolled",
    mmUrl: "https://volano.ventures/secure-token#roles",
    mmTag: "Role Management",
    mmTitle: "setAuthenticator(newDevice)",
    mmSubtitle: "Requires a valid signature from the currently enrolled device key.",
    mmFields: [
      ["Account", "0xA11c…e902 (Alice)"],
      ["Current Key", "0xD3v1…4f8a"],
      ["Target Key", "0xN3wD…88fe (or 0x0 to lock)"],
      ["Side Effect", "Clears pending recovery & vetoCount"],
    ],
    mmInitialStatus: "Awaiting SetAuthenticator signature from current device.",
    mmInitialTone: "neutral",
    mmCancelLabel: "Disable (0x0)",
    mmConfirmLabel: "Confirm Rotation",
    mmConfirmMsg: "Rotated! New device 0xN3wD…88fe is active; old key immediately revoked.",
    mmConfirmTone: "success",
    mmCancelMsg: "2FA disabled via address(0). Account returned to Locked state.",
    mmCancelTone: "warn",
    qrPrefix: "twofa:req:1: → twofa:sig:1:",
    qrCaption: "Current device authorizes change",
    qrPattern: 4,
    phoneBadge: "Role Change",
    phoneBadgeClass: "st-pill-enrolled",
    phoneType: "EIP-712 · SetAuthenticator",
    phoneTitle: "Rotate Device Key?",
    phoneDesc: "Signing revokes this device immediately after the transaction mines.",
    phoneFields: [
      ["Account", "0xA11c…e902"],
      ["New Device", "0xN3wD…88fe"],
      ["Nonce", "2"],
      ["Recovery", "Auto-cleared if pending"],
    ],
    phonePrimaryLabel: "Authorize Rotation",
    phoneSecondaryLabel: "Cancel",
    phonePrimaryMsg: "Rotation signed! Return twofa:sig:1: to MetaMask to complete.",
    phoneSecondaryMsg: "Rotation cancelled. Current device remains active.",
    call: "setAuthenticator(alice, newAuth, 2, deadline, sig)",
    event: "AuthenticatorSet(alice, newAuth)",
    guard: "NotEnrolled · InvalidAuthenticator · BadSignature",
  },
];

export type DiagramDef = {
  id: string;
  label: string;
  src: string;
  alt: string;
  desc: string;
};

export const DIAGRAMS: DiagramDef[] = [
  {
    id: "architecture",
    label: "Architecture",
    src: "/secure-token/diagrams/architecture.svg",
    alt: "TwoFactorToken architecture diagram",
    desc: "Contract functions, role boundaries, and the actors that submit or sign each call.",
  },
  {
    id: "lifecycle",
    label: "Account Lifecycle",
    src: "/secure-token/diagrams/account_lifecycle.svg",
    alt: "TwoFactorToken account lifecycle state diagram",
    desc: "Transitions between Locked, Enrolled, and Recovering states.",
  },
  {
    id: "enrollment",
    label: "Enrollment Flow",
    src: "/secure-token/diagrams/enrollment_flow.svg",
    alt: "TwoFactorToken enrollment flow diagram",
    desc: "How a wallet activates an account, what the device signs, and what enrollment does not block.",
  },
  {
    id: "transfer",
    label: "Transfer Flow",
    src: "/secure-token/diagrams/transfer_flow.svg",
    alt: "TwoFactorToken secureTransfer flow diagram",
    desc: "Device-signed transfer path with state, deadline, nonce, and signature verification.",
  },
  {
    id: "recovery",
    label: "Recovery State Machine",
    src: "/secure-token/diagrams/recovery_state_machine.svg",
    alt: "TwoFactorToken recovery state machine diagram",
    desc: "Guardian proposal, doubling delay, wallet veto cap (3), and unlimited backup veto.",
  },
  {
    id: "end-to-end",
    label: "End-to-End Flow",
    src: "/secure-token/diagrams/end_to_end_flow.svg",
    alt: "TwoFactorToken end-to-end token flow diagram",
    desc: "One token moving from Bob to Alice to Clare with each account’s protection state.",
  },
];
