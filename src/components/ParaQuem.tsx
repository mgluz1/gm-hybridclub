import { img, paraQuem as p, srcset } from "../data/content";
import { Confirmar } from "./Confirmar";

export function ParaQuem() {
  return (
    <section className="para on-light" id="para-quem" aria-labelledby="para-h">
      <div>
        <h2 id="para-h" className="display d-cond" data-reveal>{p.title}</h2>
        {p.confirmar && <p style={{ marginTop: 20 }}><Confirmar>Confirmar perfis</Confirmar></p>}
      </div>
      <ul className="perfis">
        {p.perfis.map((x) => (
          <li className="perfil" key={x.n}><span className="mono">Perfil {x.n}</span><p>{x.text}</p></li>
        ))}
      </ul>
      <img className="fig-para" src={img.corridaRecorte} srcSet={srcset(img.corridaRecorte)} sizes="36vh" alt="" aria-hidden="true" loading="lazy" width={1021} height={1536} />
    </section>
  );
}
