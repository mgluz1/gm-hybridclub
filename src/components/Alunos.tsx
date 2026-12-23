import { alunos as a, img, WHATSAPP } from "../data/content";
import { AntesDepois } from "./AntesDepois";

// Seção "Antes e depois": título em dois ritmos (condensado/itálico, como Forte/Rápido) e o comparador.
export function Alunos() {
  return (
    <section className="alunos" id="alunos" aria-labelledby="alunos-h">
      <div className="ad__head">
        <p className="mono ad__kicker">{a.kicker}</p>
        <h2 id="alunos-h" className="display ad__title" aria-label={a.title.join(" ")}>
          <span className="ad__w1" data-reveal>{a.title[0]}</span>{" "}
          <span className="ad__w2" data-reveal>{a.title[1]}</span>
        </h2>
        <p className="ad__hint">{a.dica}</p>
      </div>
      <AntesDepois antes={img.alunoAntes} depois={img.alunoDepois} />
      <a className="btn btn--primary ad__cta" href={WHATSAPP} target="_blank" rel="noopener">{a.cta} <span className="arr" aria-hidden="true">→</span></a>
    </section>
  );
}
