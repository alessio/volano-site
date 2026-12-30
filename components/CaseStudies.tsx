import Link from "next/link";
import Reveal from "./Reveal";
import { caseStudies } from "@/data/content";

export default function CaseStudies() {
  return (
    <section id="cases" className="relative flex min-h-screen flex-col justify-center px-5 py-28 md:px-16">
      <div className="mx-auto w-full max-w-[1240px]">
        <Reveal>
          <p className="eyebrow">Case studies</p>
        </Reveal>
        <Reveal>
          <h2 className="section-title">
            Three windows, <em>one</em> standard.
          </h2>
        </Reveal>

        <div className="grid gap-5">
          {caseStudies.map((study) => (
            <Reveal key={study.index}>
              <article className="case-card glass grid gap-6 p-7 transition duration-500 hover:-translate-y-1 hover:border-accent/45 hover:bg-[rgba(16,16,18,0.7)] md:grid-cols-[90px_1.2fr_1fr] md:gap-8 md:p-12">
                <div className="font-display text-5xl italic leading-none text-accent">{study.index}</div>

                <div>
                  <span className="tag">{study.tag}</span>
                  <h3 className="mb-4 text-[clamp(1.4rem,2.4vw,2rem)] font-medium tracking-tight">
                    {study.title}
                  </h3>
                  <p className="text-[0.98rem] text-ink-dim">{study.summary}</p>
                  {study.href ? (
                    <Link
                      href={study.href}
                      className="mt-5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-accent transition hover:text-ink"
                    >
                      Explore protocol <span aria-hidden="true">&rarr;</span>
                    </Link>
                  ) : null}
                </div>

                <dl className="flex flex-col justify-center gap-4 border-t border-line pt-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                  {study.details.map((d) => (
                    <div key={d.label}>
                      <dt className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ink-faint">
                        {d.label}
                      </dt>
                      <dd className="mt-1 text-[0.98rem] text-ink">{d.value}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
