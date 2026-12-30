export default function Footer() {
  return (
    <footer className="relative border-t border-line bg-night/60 px-5 py-12 backdrop-blur md:px-16">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-6">
        <div className="font-display text-[clamp(2.4rem,6vw,4.5rem)] italic leading-none">Volano.</div>
        <small className="font-mono text-[0.72rem] tracking-[0.06em] text-ink-faint">
          © {new Date().getFullYear()} Volano. A shop window for innovation.
        </small>
      </div>
    </footer>
  );
}
