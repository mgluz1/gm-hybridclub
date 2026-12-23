import { useRef, useState } from "react";
import { gsap, useGSAP, reduced } from "../lib/gsap";

type Modo = "antes" | "comparar" | "depois";
const MODOS: { id: Modo; label: string; pos: number }[] = [
  { id: "antes", label: "Antes", pos: 100 },
  { id: "comparar", label: "Comparar", pos: 50 },
  { id: "depois", label: "Depois", pos: 0 },
];

// Comparador antes/depois: "depois" embaixo, "antes" por cima recortado pela divisória.
// Arraste por eventos de ponteiro (mouse e toque), atalhos nos três botões,
// e um <input type="range"> invisível cuida de teclado e leitor de tela.
export function AntesDepois({ antes, depois }: { antes: string; depois: string }) {
  const box = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const pos = useRef(50);
  const anim = useRef<gsap.core.Animation | null>(null);
  const dragging = useRef(false);
  const touched = useRef(false);
  const [modo, setModo] = useState<Modo>("comparar");

  const set = (v: number) => {
    pos.current = v;
    box.current?.style.setProperty("--pos", `${v}%`);
    box.current?.style.setProperty("--p", String(v)); // sem unidade: controla a opacidade dos rótulos
    setModo(v >= 97 ? "antes" : v <= 3 ? "depois" : "comparar");
    if (range.current) {
      range.current.value = String(Math.round(v));
      range.current.setAttribute("aria-valuetext", `${Math.round(v)}% antes, ${100 - Math.round(v)}% depois`);
    }
  };

  // qualquer interação encerra a animação em curso e cancela a dica automática
  const stop = () => { touched.current = true; anim.current?.kill(); };

  const irPara = (v: number) => {
    stop();
    if (reduced()) return set(v);
    const o = { v: pos.current };
    anim.current = gsap.to(o, { v, duration: 0.8, ease: "power3.inOut", onUpdate: () => set(o.v) });
  };

  const fromPointer = (clientX: number) => {
    const r = box.current!.getBoundingClientRect();
    set(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };

  // Dica de uso: na primeira vez que aparece, a divisória vai e volta sozinha. Para se a pessoa mexer.
  useGSAP(() => {
    if (reduced()) return;
    const o = { v: 50 };
    const tl = gsap.timeline({ paused: true, onUpdate: () => set(o.v) })
      .to(o, { v: 22, duration: 0.9, ease: "power2.inOut" })
      .to(o, { v: 78, duration: 1.2, ease: "power2.inOut" })
      .to(o, { v: 50, duration: 0.8, ease: "power2.out" });
    gsap.timeline({
      scrollTrigger: {
        trigger: box.current, start: "top 60%", once: true,
        onEnter: () => { if (!touched.current) { anim.current = tl; tl.play(); } },
      },
    });
  }, { scope: box });

  return (
    <>
      <div
        className="cmp" ref={box} style={{ ["--pos" as string]: "50%", ["--p" as string]: 50 }}
        onPointerDown={(e) => { stop(); dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); fromPointer(e.clientX); }}
        onPointerMove={(e) => dragging.current && fromPointer(e.clientX)}
        onPointerUp={() => { dragging.current = false; }}
        onPointerCancel={() => { dragging.current = false; }}
      >
        <img className="cmp__img" src={depois} alt="O mesmo aluno depois do acompanhamento, mais definido" loading="lazy" width={800} height={1000} />
        <img className="cmp__img cmp__img--antes" src={antes} alt="Aluno no início do acompanhamento" loading="lazy" width={800} height={1000} />
        <span className="cmp__word cmp__word--antes" aria-hidden="true">Antes</span>
        <span className="cmp__word cmp__word--depois" aria-hidden="true">Depois</span>
        <span className="cmp__line" aria-hidden="true" />
        <span className="cmp__knob" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" /></svg>
        </span>
        <input
          ref={range}
          className="cmp__range"
          type="range" min={0} max={100} defaultValue={50}
          aria-label="Comparar antes e depois: arraste ou use as setas"
          onInput={(e) => { stop(); set(Number(e.currentTarget.value)); }}
        />
      </div>
      <div className="cmp__modes" role="group" aria-label="Ver antes, comparar ou ver depois">
        {MODOS.map((m) => (
          <button key={m.id} type="button" aria-pressed={modo === m.id} onClick={() => irPara(m.pos)}>{m.label}</button>
        ))}
      </div>
    </>
  );
}
