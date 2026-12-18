import { alunos as a, img } from "../data/content";
import { Confirmar } from "./Confirmar";
import { AntesDepois } from "./AntesDepois";

// Seção "Antes e depois": só o comparador interativo.
export function Alunos() {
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
    </section>
  );
}
