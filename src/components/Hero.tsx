import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, reduced } from "../lib/gsap";
import { Logo } from "./Logo";
import { hero, img, srcset, WHATSAPP } from "../data/content";

// Assinatura: "O Split". A tela é cortada na diagonal (força | velocidade);
// no scroll as metades se abrem como portas e revelam o híbrido + a logo desenhando.
export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const path = q(".fused__logo path")[0] as unknown as SVGPathElement | undefined;
    const len = path ? path.getTotalLength() : 0;
    if (path) gsap.set(path, { strokeDasharray: len, strokeDashoffset: len, fillOpacity: 0 });
    if (reduced()) { if (path) gsap.set(path, { strokeDashoffset: 0, fillOpacity: 1 }); return; }

    // entrada (~1,6 s, sem bloquear o scroll)
    gsap.timeline({ defaults: { ease: "expo.out" } })
      .from(q(".pane--l"), { xPercent: -8, duration: 1.4 }, 0)
      .from(q(".pane--r"), { xPercent: 8, duration: 1.4 }, 0)
      .from(q(".word--forte"), { yPercent: 40, duration: 1.1 }, 0.1)
      .from(q(".word--rapido"), { xPercent: 18, skewX: -12, duration: 1.1 }, 0.2)
      .from(q(".fig"), { yPercent: 6, duration: 1.2, stagger: 0.08 }, 0.15)
      .from(q(".hero-copy > :not(h1)"), { y: 18, duration: 0.8, stagger: 0.06 }, 0.3);

    const mm = gsap.matchMedia();
    mm.add({ desk: "(min-width: 821px)", mob: "(max-width: 820px)" }, (ctx) => {
      const desk = !!ctx.conditions?.desk;
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root.current, start: "top top", end: "+=200%", pin: q(".stage")[0], scrub: 0.6 },
      })
        .to(q(".progress i"), { scaleY: 1, duration: 1 }, 0)
        .to(q(".hero-copy"), { opacity: 0, y: -24, duration: 0.14 }, 0)
        .to(q(".word--forte"), desk ? { x: "-7vw", duration: 0.28 } : { y: "-6svh", duration: 0.28 }, 0)
        .to(q(".word--rapido"), desk ? { x: "7vw", duration: 0.28 } : { y: "6svh", duration: 0.28 }, 0)
        .to(q(".fig"), { scale: 1.05, transformOrigin: "50% 100%", duration: 0.28 }, 0)
        .to(q(".word"), { opacity: 0, duration: 0.08 }, 0.26)
        // portas
        .to(q(".pane--l"), desk ? { x: "-62vw", duration: 0.36, ease: "power2.in" } : { y: "-62svh", duration: 0.36, ease: "power2.in" }, 0.28)
        .to(q(".pane--r"), desk ? { x: "62vw", duration: 0.36, ease: "power2.in" } : { y: "52svh", duration: 0.36, ease: "power2.in" }, 0.28)
        .to(q(".seam"), { opacity: 0, duration: 0.08 }, 0.28)
        // o híbrido
        .fromTo(q(".fused__word"), { fontStretch: "50%", opacity: 0 }, { fontStretch: "100%", opacity: 1, duration: 0.36, ease: "power1.out" }, 0.52)
        .fromTo(q(".fused__figs"), { scale: 0.86, opacity: 0, transformOrigin: "50% 100%" }, { scale: 1, opacity: 1, duration: 0.3, ease: "power2.out" }, 0.5)
        .to(path ?? {}, { strokeDashoffset: 0, duration: 0.2 }, 0.72)
        .to(path ?? {}, { fillOpacity: 1, duration: 0.08 }, 0.9)
        .fromTo(q(".fused__tag"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.1 }, 0.9);
    });
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => window.removeEventListener("load", refresh);
  }, { scope: root });

  return (
    <section className="split" id="topo" ref={root} aria-label="Forte e rápido">
      <div className="stage">
        <div className="fused" aria-hidden="true">
          <div className="fused__word">Hybrid</div>
          <div className="fused__figs">
            <img src={img.forcaRecorte} srcSet={srcset(img.forcaRecorte)} sizes="(max-width: 820px) 38vh, 52vh" alt="" width={1023} height={1536} loading="lazy" />
            <img src={img.corridaRecorte} srcSet={srcset(img.corridaRecorte)} sizes="(max-width: 820px) 38vh, 52vh" alt="" width={1021} height={1536} loading="lazy" />
          </div>
          <Logo className="fused__logo" />
          <div className="fused__tag mono">Um atleta. Duas velocidades.</div>
        </div>

        <div className="pane pane--l">
          <span className="word word--forte" aria-hidden="true">Forte</span>
          <img className="fig fig--forca" src={img.forcaRecorte} srcSet={srcset(img.forcaRecorte)} sizes="(max-width: 820px) 38vh, 60vh" width={1023} height={1536} fetchPriority="high"
            alt="Treinador do GM Hybrid Club fazendo pose de duplo bíceps ao ar livre" />
        </div>
        <div className="pane pane--r">
          <div className="streaks" aria-hidden="true" />
          <span className="word word--rapido" data-txt="Rápido." aria-hidden="true">Rápido.</span>
          <img className="fig fig--corrida" src={img.corridaRecorte} srcSet={srcset(img.corridaRecorte)} sizes="(max-width: 820px) 32vh, 56vh" width={1021} height={1536} alt="Treinador correndo de perfil" />
        </div>
        <svg className="seam" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <line x1="57" y1="0" x2="43" y2="100" vectorEffect="non-scaling-stroke" />
        </svg>

        <div className="hero-copy">
          <h1 className="sr-only">{hero.title} Consultoria online de musculação e corrida.</h1>
          <span className="mono">{hero.kicker}</span>
          <p>{hero.sub}</p>
          <div className="btns">
            <a className="btn btn--primary" href={WHATSAPP} target="_blank" rel="noopener">Falar no WhatsApp <span className="arr">→</span></a>
            <a className="btn btn--ghost" href="#metodo">Ver o método</a>
          </div>
        </div>
        <div className="progress" aria-hidden="true"><i /></div>
      </div>
    </section>
  );
}
