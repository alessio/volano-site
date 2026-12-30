export type CaseStudy = {
  index: string;
  tag: string;
  title: string;
  summary: string;
  href?: string;
  details: { label: string; value: string }[];
};

export type TeamMember = {
  photo: string;
  role: string;
  name: string;
  bio: string;
};

export const caseStudies: CaseStudy[] = [
  {
    index: "i.",
    tag: "Stablecoin · Energy",
    title: "VOLA, a stablecoin underpinned by long-term energy trends",
    summary:
      "VOLA is a stablecoin whose value is anchored to the long arc of energy markets rather than to short-term speculation. The design ties the token to the direction of energy supply and demand over time, aiming for a store of value that reflects real-world economic activity.",
    details: [
      { label: "Asset class", value: "Stablecoin" },
      { label: "Anchor", value: "Long-term energy trends" },
      { label: "Focus", value: "Stability through a real-economy reference" },
    ],
  },
  {
    index: "ii.",
    tag: "Blockchain · Market design",
    title: "Vastra, a periodic double-sided blind auction platform",
    summary:
      "Vastra is a blockchain built around periodic, double-sided blind auctions. Buyers and sellers submit orders without seeing one another, and trades clear in batches at a single price. It works as a dark pool, reducing front-running and information leakage, and represents an evolution of DeFi toward fairer market structure.",
    details: [
      { label: "Mechanism", value: "Periodic, double-sided blind auction" },
      { label: "Format", value: "Dark pool on a blockchain" },
      { label: "Focus", value: "Fair execution and reduced front-running" },
    ],
  },
  {
    index: "iii.",
    tag: "Token protocol · Security",
    title: "2FA tokens, a new token protocol design",
    summary:
      "2FA tokens add a second factor of security directly into token design. Authorisation requires a further proof beyond the token itself, so a stolen credential alone is not enough to move value. The protocol is designed for a period in which AI-assisted attacks are making credential theft faster and cheaper.",
    href: "/secure-token",
    details: [
      { label: "Problem", value: "Token theft amplified by AI-fuelled hacks" },
      { label: "Approach", value: "Second-factor proof built into the token" },
      { label: "Focus", value: "Security by design" },
    ],
  },
];

export const team: TeamMember[] = [
  {
    photo: "/team/alessio-treglia.jpg",
    role: "Engineering · Protocol and platform",
    name: "Alessio Treglia",
    bio: "Fifteen years building systems where money has to be right the first time. As Vice President of Global Markets Operations Technology at Bank of America Merrill Lynch in London, he ran regulatory reporting and technology risk across institutional trading infrastructure. He then led engineering at Jur AG and Ignite Global (formerly Tendermint), contributing to the Cosmos SDK and Tendermint Core. In 2025 he was appointed Co-Chief Technology Officer at Yellow Network.",
  },
  {
    photo: "/team/martin-worner.jpg",
    role: "Company · Governance and market",
    name: "Martin Worner",
    bio: "Began his career in the late 1980s at UBS and Morgan Stanley, during the move from paper to electronic markets. He founded thecitysecret and grew it to forty people, building front- and middle-office systems for Morgan Stanley, Merrill Lynch and Reuters. In Web3 he co-founded and launched Tgrade, a sovereign blockchain for compliance-focused applications, standing up its foundation, Stichting Ocean Blue, and writing the constitution, governance and AML and KYC frameworks with counsel.",
  },
];
