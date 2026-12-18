import { alunos as a, img } from "../data/content";
import { Confirmar } from "./Confirmar";
import { AntesDepois } from "./AntesDepois";

// Seção "Antes e depois": comparador interativo + dois depoimentos reais do site atual.
export function Alunos() {
  const [, ...rest] = a.depoimentos;
  return (
    <section className="alunos" id="alunos" aria-labelledby="alunos-h">
      <h2 id="alunos-h" className="display d-cond alunos__title" data-reveal>{a.title}</h2>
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
