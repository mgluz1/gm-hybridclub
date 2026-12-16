import { useEffect, useState } from "react";
import { AnimatePresence, LazyMotion, domAnimation, m } from "motion/react";
import { Logo } from "./Logo";
import { nav, WHATSAPP } from "../data/content";

export function Nav() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header className="nav">
        <a className="nav__logo" href="#topo" aria-label="GM Hybrid Club, início"><Logo /></a>
        <nav className="nav__links" aria-label="Seções">
          {nav.map((l) => <a key={l.href} className="ulink" href={l.href}>{l.label}</a>)}
        </nav>
        <a className="btn btn--small btn--ghost nav__cta" href={WHATSAPP} target="_blank" rel="noopener">Começar</a>
        <button className="btn btn--small btn--ghost nav__menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(true)}>Menu</button>
      </header>
      <LazyMotion features={domAnimation} strict>
      <AnimatePresence>
        {open && (
          <m.div id="menu" className="menu" role="dialog" aria-modal="true" aria-label="Menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
            <button className="btn btn--small btn--ghost menu__close" onClick={() => setOpen(false)} autoFocus>Fechar</button>
            <nav aria-label="Seções">
              {nav.map((l, i) => (
                <m.a key={l.href} className="big" href={l.href} onClick={() => setOpen(false)}
                  initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 + i * 0.05, type: "spring", stiffness: 260, damping: 26 }}>
                  {l.label}
                </m.a>
              ))}
            </nav>
            <a className="btn btn--primary" style={{ marginTop: 40 }} href={WHATSAPP} target="_blank" rel="noopener">Falar no WhatsApp <span className="arr">→</span></a>
          </m.div>
        )}
      </AnimatePresence>
      </LazyMotion>
    </>
  );
}
