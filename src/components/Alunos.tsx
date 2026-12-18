import { alunos as a, img } from "../data/content";
import { Confirmar } from "./Confirmar";
import { AntesDepois } from "./AntesDepois";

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
        <figcaption className="quote-by mono">{main.papel}</figcaption>
      </figure>
      <div className="evo">
        <div className="evo__head">
          <p className="mono">{a.evolucao.titulo}</p>
          <Confirmar>{a.evolucao.pendente}</Confirmar>
        </div>
        <p className="evo__hint">Arraste a linha para comparar.</p>
        <AntesDepois antes={img.alunoAntes} depois={img.alunoDepois} />
      </div>
      <div className="quotes-sm">
        {rest.map((d) => (
          <blockquote key={d.texto}><p>“{d.texto}”</p><footer className="mono">{d.papel}</footer></blockquote>
        ))}
      </div>
    </section>
  );
}
