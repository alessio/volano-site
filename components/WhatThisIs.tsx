import Reveal from "./Reveal";

const pillars = [
  {
    num: "01",
    title: "Show the build",
    text: "Designs, mechanics and trade-offs are published in plain language, not buried in slide decks.",
  },
  {
    num: "02",
    title: "Test in public",
    text: "Ideas move from concept to prototype in view of the people who would use them.",
  },
  {
    num: "03",
    title: "Build for durability",
    text: "We favour designs that still make sense in a decade, not just in the next funding round.",
  },
];

export default function WhatThisIs() {
  return (
    <section id="what" className="relative flex min-h-screen flex-col justify-center px-5 py-28 md:px-16">
      <div className="mx-auto w-full max-w-[1240px]">
        <Reveal>
          <p className="eyebrow">What this is</p>
        </Reveal>

        <div className="grid gap-12 md:grid-cols-[1.1fr_1fr] md:gap-20">
          <Reveal>
            <h2 className="font-display text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[1.15] tracking-[-0.015em]">
              Volano is a shop window for innovation. We display, test and{" "}
              <em className="not-italic text-accent">launch</em> new ideas in the open.
            </h2>
          </Reveal>
          <Reveal className="space-y-5 text-[1.05rem] text-ink-dim">
            <p>
              Every idea in the window is a working proposal with a clear purpose. We show how each one is
              built, what problem it solves and where it could go next, so that investors, builders and
              partners can judge it for themselves.
            </p>
            <p>
              Our focus sits where money, markets and security meet. Each case study is a different answer to
              the same question: how do we make digital systems more trustworthy, more transparent and more
              resilient?
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {pillars.map((pillar) => (
            <Reveal key={pillar.num}>
              <div className="glass h-full p-6">
                <span className="font-mono text-xs text-accent">{pillar.num}</span>
                <h3 className="mb-2 mt-3 text-lg font-medium">{pillar.title}</h3>
                <p className="text-sm text-ink-faint">{pillar.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
