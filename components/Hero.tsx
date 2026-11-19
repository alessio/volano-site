export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-end px-5 pb-24 pt-32 md:px-16 md:pb-28"
    >
      <div className="mx-auto w-full max-w-[1240px]">
        <p className="eyebrow">Volano · Est. for the long game</p>
        <h1 className="font-display text-[clamp(4.2rem,14vw,13rem)] font-normal leading-[0.88] tracking-[-0.035em]">
          A shop window
          <span className="mt-[0.4em] block font-sans text-[0.5em] font-light tracking-[-0.03em] text-ink-dim">
            for innovation.
          </span>
        </h1>
        <div className="mt-12 grid items-end gap-8 md:grid-cols-[1fr_auto]">
          <p className="max-w-xl text-[clamp(1.05rem,1.6vw,1.25rem)] text-ink-dim">
            Volano puts ambitious ideas on display: financial infrastructure, market design and digital
            security, built to be seen, tested and used.
          </p>
          <a href="#cases" className="btn-primary">
            Browse the case studies <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
      <span className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-ink-faint">
        Scroll
      </span>
    </section>
  );
}
