import { alunos as a, img } from "../data/content";
import { Confirmar } from "./Confirmar";

// Depoimentos reais do site atual. Um em destaque (o que fala dos dois mundos), dois menores.
export function Alunos() {
  const [main, ...rest] = a.depoimentos;
  return (
    <section className="alunos" id="alunos" aria-labelledby="alunos-h">
      <div className="sec-head">
        <h2 id="alunos-h" className="display d-cond" data-reveal>{a.title}</h2>
        <p>{a.intro}</p>
      </div>
      <figure style={{ margin: 0 }}>
        <blockquote style={{ margin: 0 }}><p className="quote-main">{main.texto}</p></blockquote>
        <figcaption className="quote-by mono">{main.nome} · {main.papel}</figcaption>
      </figure>
      <div className="evo">
        <div className="evo__head">
          <p className="mono">{a.evolucao.titulo}</p>
          <Confirmar>{a.evolucao.pendente}</Confirmar>
        </div>
        <div className="evo__pair">
          <figure className="evo__fig">
            <img src={img.alunoAntes} alt="Aluno no início do acompanhamento, de frente" loading="lazy" width={600} height={800} />
            <figcaption className="mono">Antes</figcaption>
          </figure>
          <span className="evo__arrow" aria-hidden="true">→</span>
          <figure className="evo__fig evo__fig--depois">
            <img src={img.alunoDepois} alt="O mesmo aluno depois do acompanhamento, mais definido" loading="lazy" width={600} height={800} />
            <figcaption className="mono">Depois</figcaption>
          </figure>
        </div>
      </div>
      <div className="quotes-sm">
        {rest.map((d) => (
          <blockquote key={d.nome}><p>“{d.texto}”</p><footer className="mono">{d.nome} · {d.papel}</footer></blockquote>
        ))}
      </div>
    </section>
  );
}
