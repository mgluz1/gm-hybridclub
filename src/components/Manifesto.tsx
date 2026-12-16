import { useRef } from "react";
import { gsap, useGSAP, reduced } from "../lib/gsap";
import { manifesto } from "../data/content";

// Seção calma: as palavras acendem conforme a leitura (scroll scrub). "força" e "velocidade" ganham o tratamento da marca.
export function Manifesto() {
  const root = useRef<HTMLElement>(null);
  const words = manifesto.text.split(" ");

  useGSAP(() => {
    if (reduced()) { root.current?.querySelectorAll(".w").forEach((w) => w.classList.add("lit")); return; }
    const ws = gsap.utils.toArray<HTMLElement>(".w", root.current);
    gsap.to({}, {
      scrollTrigger: {
        trigger: root.current, start: "top 70%", end: "bottom 60%", scrub: true,
        onUpdate: (st) => { const n = Math.round(st.progress * ws.length); ws.forEach((w, i) => w.classList.toggle("lit", i < n)); },
      },
    });
  }, { scope: root });

  return (
    <section className="manifesto" ref={root} aria-labelledby="manifesto-h">
      <h2 id="manifesto-h" className="mono accent">{manifesto.label}</h2>
      <p>
        {words.map((w, i) => {
          const forca = w.startsWith("*"), vel = w.startsWith("_");
          const clean = w.replace(/[*_]/g, "");
          return <span key={i}><span className={`w${forca ? " w--forca" : ""}${vel ? " w--vel" : ""}`}>{clean}</span>{" "}</span>;
        })}
      </p>
    </section>
  );
}
