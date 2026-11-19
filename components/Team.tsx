import Reveal from "./Reveal";
import { team } from "@/data/content";

export default function Team() {
  return (
    <section id="team" className="relative flex min-h-screen flex-col justify-center px-5 py-28 md:px-16">
      <div className="mx-auto w-full max-w-[1240px]">
        <Reveal>
          <p className="eyebrow">The team</p>
        </Reveal>
        <Reveal>
          <h2 className="section-title">
            Veterans of <em>the</em> industry.
          </h2>
        </Reveal>
        <Reveal>
          <p className="mb-12 max-w-2xl text-[1.05rem] text-ink-dim">
            Our people have spent careers building, auditing and running financial markets, payments and
            security systems. They have seen what breaks, and they design with that in mind.
          </p>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          {team.map((member) => (
            <Reveal key={member.name}>
              <article className="glass flex h-full flex-col gap-3 p-6 md:p-8">
                <img
                  src={member.photo}
                  alt={member.name}
                  width={800}
                  height={1047}
                  loading="lazy"
                  className="mb-3 aspect-[3/4] w-full rounded-2xl object-cover object-top"
                />
                <span className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-accent">
                  {member.role}
                </span>
                <h3 className="text-xl font-medium">{member.name}</h3>
                <p className="text-[0.95rem] leading-relaxed text-ink-dim">{member.bio}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
