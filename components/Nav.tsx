import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "#what", label: "What this is" },
  { href: "#cases", label: "Case studies" },
  { href: "#team", label: "Team" },
];

export default function Nav() {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 flex items-center justify-between border-b border-line bg-night/70 px-5 pb-4 pt-[calc(1.1rem+env(safe-area-inset-top,0px))] backdrop-blur-xl transition-colors duration-300 md:px-12">
      <a href="#top" className="inline-flex items-center gap-2 text-lg font-bold tracking-tight text-ink">
        <span className="h-3.5 w-3.5 rounded-full bg-accent shadow-[0_0_24px_var(--color-accent-glow)]" aria-hidden="true" />
        Volano
      </a>
      <div className="flex items-center gap-5 md:gap-7">
        <ul className="hidden gap-7 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-mono text-xs uppercase tracking-[0.08em] text-ink-dim transition-colors hover:text-accent focus-visible:text-accent focus-visible:outline-none"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <ThemeToggle />
      </div>
    </nav>
  );
}
