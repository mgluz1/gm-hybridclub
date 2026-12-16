// GM HYBRID CLUB — Fase 2: cor (P&B / laranja), barra do protótipo e logo inline.
(function () {
  const root = document.documentElement;
  const params = new URLSearchParams(location.search);
  const saved = params.get("cor") || localStorage.getItem("gm-cor") || "pb";
  root.dataset.cor = saved === "laranja" ? "laranja" : "pb";

  window.GM = window.GM || {};
  GM.reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Logo inline (SVG oficial do cliente), para herdar cor e permitir desenho do traço.
  GM.logoReady = fetch("../../public/brand/gm-hybridclub-logo.svg")
    .then((r) => r.text())
    .then((svg) => {
      document.querySelectorAll("[data-logo]").forEach((el) => {
        el.innerHTML = svg;
        const s = el.querySelector("svg");
        s.setAttribute("aria-hidden", "true");
        s.removeAttribute("role");
        s.querySelector("path").removeAttribute("fill");
      });
    });

  // Barra do protótipo
  const page = document.body.dataset.direcao;
  const bar = document.createElement("nav");
  bar.className = "proto";
  bar.setAttribute("aria-label", "Comparar direções (protótipo)");
  const q = () => (root.dataset.cor === "laranja" ? "?cor=laranja" : "");
  bar.innerHTML = `
    <span>Direção</span>
    ${["a", "b", "c"].map((d) => `<a href="${d}.html" data-d="${d}" ${page === d ? 'aria-current="page"' : ""}>${d.toUpperCase()}</a>`).join("")}
    <i></i><span>Cor</span>
    <button type="button" data-cor="pb">P&amp;B</button>
    <button type="button" data-cor="laranja">Laranja</button>`;
  if (!params.has("limpo")) document.body.appendChild(bar);
  const sync = () => {
    bar.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cor === root.dataset.cor)));
    bar.querySelectorAll("a").forEach((a) => (a.href = `${a.dataset.d}.html${q()}`));
    document.dispatchEvent(new CustomEvent("gm:cor"));
  };
  bar.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    root.dataset.cor = b.dataset.cor;
    localStorage.setItem("gm-cor", b.dataset.cor);
    sync();
  });
  sync();
})();
