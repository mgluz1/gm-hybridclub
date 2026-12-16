import { gsap, ScrollTrigger, SplitText, useGSAP, reduced } from "../lib/gsap";

// Títulos de seção entram por linha dentro de máscara, uma vez, ao entrar na tela.
export function useHeadingReveal() {
  useGSAP(() => {
    if (reduced()) return;
    document.fonts.ready.then(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        SplitText.create(el, {
          type: "lines", mask: "lines", autoSplit: true,
          onSplit: (self) => gsap.from(self.lines, {
            yPercent: 110, duration: 0.9, ease: "expo.out", stagger: 0.07,
            scrollTrigger: { trigger: el, start: "top 82%", once: true },
          }),
        });
      });
      ScrollTrigger.refresh();
    });
  });
}
