import { Logo } from "./Logo";
import { nav, WHATSAPP } from "../data/content";
import { Confirmar } from "./Confirmar";

export function Footer() {
  return (
    <footer className="foot">
      <Logo className="logo" />
      <nav aria-label="Rodapé">
        {nav.map((l) => <a key={l.href} className="ulink" href={l.href}>{l.label}</a>)}
        <a className="ulink" href={WHATSAPP} target="_blank" rel="noopener">WhatsApp</a>
        <Confirmar>Instagram</Confirmar>
      </nav>
      <span>© 2026 GM Hybrid Club · Forte e rápido.</span>
    </footer>
  );
}
