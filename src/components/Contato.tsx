import { LazyMotion, domAnimation, m, useMotionValue, useSpring } from "motion/react";
import { contato as c, WHATSAPP } from "../data/content";

// Fechamento: botão magnético (mola) que puxa o cursor.
export function Contato() {
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 }), sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });
  const move = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25); y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  };
  return (
    <section className="close on-light" id="contato" aria-labelledby="close-h">
      <span className="mono">GM Hybrid Club</span>
      <h2 id="close-h" className="display" data-reveal>{c.title[0]} <em>{c.title[1]}</em></h2>
      <p>{c.text}</p>
      <LazyMotion features={domAnimation} strict><div>
        <m.a className="btn btn--primary" href={WHATSAPP} target="_blank" rel="noopener" style={{ x: sx, y: sy }}
          onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0); }}>
          Falar no WhatsApp <span className="arr">→</span>
        </m.a>
      </div></LazyMotion>
    </section>
  );
}
