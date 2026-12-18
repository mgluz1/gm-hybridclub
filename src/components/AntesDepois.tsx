import { useRef } from "react";
import { gsap, useGSAP, reduced } from "../lib/gsap";

// Comparador antes/depois: "depois" embaixo, "antes" por cima recortado pela divisória.
// Arraste por eventos de ponteiro (mouse e toque); o <input type="range"> invisível cuida de teclado e leitor de tela.
export function AntesDepois({ antes, depois }: { antes: string; depois: string }) {
  const box = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const touched = useRef(false);
  const dragging = useRef(false);

  const fromPointer = (clientX: number) => {
    const r = box.current!.getBoundingClientRect();
    set(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };

  const set = (v: number) => {
    box.current?.style.setProperty("--pos", `${v}%`);
    if (range.current) {
      range.current.value = String(Math.round(v));
      range.current.setAttribute("aria-valuetext", `${Math.round(v)}% antes, ${100 - Math.round(v)}% depois`);
    }
  };

  // Dica de uso: na primeira vez que aparece, a divisória vai e volta sozinha. Para se a pessoa mexer.
  useGSAP(() => {
    if (reduced()) return;
    const o = { v: 50 };
    const tl = gsap.timeline({ paused: true, onUpdate: () => !touched.current && set(o.v) })
      .to(o, { v: 22, duration: 0.9, ease: "power2.inOut" })
      .to(o, { v: 78, duration: 1.2, ease: "power2.inOut" })
      .to(o, { v: 50, duration: 0.8, ease: "power2.out" });
    gsap.timeline({ scrollTrigger: { trigger: box.current, start: "top 70%", once: true, onEnter: () => tl.play() } });
  }, { scope: box });

  return (
    <div
      className="cmp" ref={box} style={{ ["--pos" as string]: "50%" }}
      onPointerDown={(e) => { touched.current = true; dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); fromPointer(e.clientX); }}
      onPointerMove={(e) => dragging.current && fromPointer(e.clientX)}
      onPointerUp={() => { dragging.current = false; }}
      onPointerCancel={() => { dragging.current = false; }}
    >
      <img className="cmp__img" src={depois} alt="O mesmo aluno depois do acompanhamento, mais definido" loading="lazy" width={600} height={800} />
      <img className="cmp__img cmp__img--antes" src={antes} alt="Aluno no início do acompanhamento" loading="lazy" width={600} height={800} />
      <span className="cmp__tag mono">Antes</span>
      <span className="cmp__tag cmp__tag--depois mono">Depois</span>
      <span className="cmp__line" aria-hidden="true"><span className="cmp__knob">‹ ›</span></span>
      <input
        ref={range}
        className="cmp__range"
        type="range" min={0} max={100} defaultValue={50}
        aria-label="Comparar antes e depois: arraste ou use as setas"
        onInput={(e) => { touched.current = true; set(Number(e.currentTarget.value)); }}
      />
    </div>
  );
}
