import { img, sobre as s, INSTAGRAM } from "../data/content";

export function Sobre() {
  return (
    <section className="sobre" id="sobre" aria-labelledby="sobre-h">
      <figure className="polaroid"><img src={img.treinadorPose} alt="Gustavo Mota Lima, treinador do GM Hybrid Club, em pose de peitoral lateral" loading="lazy" width={530} height={707} /><span className="mono">GM · Bastidores</span></figure>
      <div>
        <h2 id="sobre-h" className="display d-cond" data-reveal>{s.title}</h2>
        <p className="sobre__nome mono">{s.nome}</p>
        <p className="lead">{s.texto}</p>
        <div className="sobre__historia">{s.historia.map((t) => <p key={t}>{t}</p>)}</div>
        <ul className="redes" aria-label="Instagram">
          {INSTAGRAM.map((i) => <li key={i.url}><a className="btn btn--ghost" href={i.url} target="_blank" rel="noopener" aria-label={`Instagram ${i.handle}`}>{i.handle} ↗</a></li>)}
        </ul>
      </div>
    </section>
  );
}
