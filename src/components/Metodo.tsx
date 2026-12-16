import { useRef } from "react";
import { gsap, useGSAP, reduced } from "../lib/gsap";
import { img, metodo, srcset } from "../data/content";

// Os três pilares passam na horizontal, como raias de pista (pin horizontal só no desktop).
export function Metodo() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (reduced()) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 821px)", () => {
      const track = root.current!.querySelector<HTMLElement>(".track")!;
      const dist = () => track.scrollWidth - window.innerWidth;
      const move = gsap.to(track, {
        x: () => -dist(), ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.5, invalidateOnRefresh: true },
      });
      gsap.to(".lanes b", { left: () => window.innerWidth - 64, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: () => "+=" + dist(), scrub: 0.5, invalidateOnRefresh: true } });
      gsap.utils.toArray<HTMLElement>(".panel--w", root.current).forEach((p) => {
        const frame = p.querySelector(".frame, .polaroid");
        if (frame) gsap.fromTo(frame, { clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0%)", ease: "expo.out", duration: 1,
          scrollTrigger: { trigger: p, containerAnimation: move, start: "left 75%", toggleActions: "play none none reverse" } });
        gsap.fromTo(p.querySelector(".num"), { xPercent: 30 }, { xPercent: -30, ease: "none",
          scrollTrigger: { trigger: p, containerAnimation: move, start: "left right", end: "right left", scrub: true } });
      });
    });
  }, { scope: root });

  return (
    <section className="mundos" id="metodo" ref={root} aria-labelledby="metodo-h">
      <div className="track">
        <div className="panel panel--intro">
          <h2 id="metodo-h" className="display d-cond">{metodo.title[0]} <em className="d-ital accent">{metodo.title[1]}</em></h2>
          <p>{metodo.intro}</p>
        </div>
        {metodo.pilares.map((p, i) => (
          <article className="panel panel--w" key={p.n}>
            <span className="num" aria-hidden="true">{p.n}</span>
            {i === 2 ? (
              <figure className="polaroid"><img src={img.espelho} alt={p.alt} loading="lazy" width={437} height={588} /><span className="mono">Bastidores</span></figure>
            ) : i === 1 ? null : (
              <div className="frame"><img src={img[p.img as "forcaFoto"]} srcSet={srcset(img[p.img as "forcaFoto"])} sizes="(max-width: 820px) 92vw, 44vw" alt={p.alt} loading="lazy" width={1023} height={1536} /></div>
            )}
            <div className="txt">
              <span className="mono">{p.n} / {p.tag}</span>
              <h3 className={`display ${p.style === "cond" ? "d-cond" : p.style === "ital" ? "d-ital" : "d-mid"}`}>{p.title}</h3>
              <p>{p.text}</p>
              {i === 2 && <ul className="inc">{metodo.inclui.map((x) => <li key={x}>{x}</li>)}</ul>}
            </div>
            {i === 1 && <div className="frame"><img src={img.corridaFoto} srcSet={srcset(img.corridaFoto)} sizes="(max-width: 820px) 92vw, 44vw" alt={p.alt} loading="lazy" width={1021} height={1536} /></div>}
          </article>
        ))}
      </div>
      <div className="lanes" aria-hidden="true"><span /><span /><span /><b /></div>
    </section>
  );
}
