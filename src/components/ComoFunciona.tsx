import { comoFunciona as c } from "../data/content";

export function ComoFunciona() {
  return (
    <section className="como" id="como-funciona" aria-labelledby="como-h">
      <div className="sec-head">
        <h2 id="como-h" className="display d-cond" data-reveal>{c.title}</h2>
        <div>
          <p>{c.intro}</p>
        </div>
      </div>
      <ol className="raias">
        {c.etapas.map((e) => (
          <li className="raia" key={e.n}>
            <span className="mono">Raia {e.n}</span>
            <h3>{e.title}</h3>
            <p>{e.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
