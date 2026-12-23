import { Logo } from "./Logo";
import { nav, WHATSAPP, INSTAGRAM } from "../data/content";

export function Footer() {
  return (
    <footer className="foot">
      <Logo className="logo" />
      <nav aria-label="Rodapé">
        {nav.map((l) => <a key={l.href} className="ulink" href={l.href}>{l.label}</a>)}
        <a className="ulink" href={WHATSAPP} target="_blank" rel="noopener">WhatsApp</a>
        {INSTAGRAM.map((i) => <a key={i.url} className="ulink" href={i.url} target="_blank" rel="noopener" aria-label={`Instagram ${i.handle}`}>{i.handle}</a>)}
      </nav>
      <span>© 2026 GM Hybrid Club · Forte e rápido.</span>
    </footer>
  );
}
