import { useState } from "react";
import { clientCases, type ClientCase } from "../lib/work";

function CaseCard({ client }: { client: ClientCase }) {
  const [open, setOpen] = useState(false);
  const panelId = `cliente-${client.id}-telas`;
  const cover = client.shots[0];
  return (
    <article id={`cliente-${client.id}`} className={`case-card${open ? " is-open" : ""}${cover ? " has-shots" : ""}`}>
      {cover && (
        <button type="button" className="case-card__cover" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((value) => !value)}>
          <img src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} loading="lazy" decoding="async" className={cover.device === "mobile" ? "is-mobile" : ""} />
          <span className="case-card__cover-label">{open ? "Fechar telas" : client.shots.length > 1 ? `Ver ${client.shots.length} telas` : "Ver tela"}</span>
        </button>
      )}
      <div className="case-card__body">
        <h3 className="case-card__identity">
          {client.logo ? <img src={client.logo} alt={client.name} width={client.logoWidth} height={client.logoHeight} loading="lazy" /> : <span className="case-card__wordmark">{client.name}</span>}
        </h3>
        <p className="case-card__segment">{client.segment}</p>
        <p>{client.summary}</p>
        <ul aria-label={`O que entrou no sistema da ${client.name}`}>{client.modules.map((item) => <li key={item}>{item}</li>)}</ul>
        {cover && open && <button type="button" className="case-card__close" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(false)}>Fechar telas</button>}
      </div>
      {cover && open && (
        <div id={panelId} className="case-card__gallery" role="group" aria-label={`Telas do sistema da ${client.name}`}>
          {client.shots.map((shot) => (
            <a key={shot.src} href={shot.src} target="_blank" rel="noopener" className={shot.device === "mobile" ? "is-mobile" : ""}>
              <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" />
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

export function Cases() {
  return (
    <section id="clientes" className="cases-section section-light" aria-labelledby="cases-title">
      <div className="section-frame cases-heading">
        <p className="eyebrow eyebrow-dark"><span className="eyebrow-mark" />Clientes</p>
        <h2 id="cases-title">Sistemas que já estão <em>no dia a dia.</em></h2>
        <p>Cada empresa tem um jeito de trabalhar. Por isso nenhum Hub é igual ao outro. Toque numa tela para ver mais.</p>
      </div>
      <div className="section-frame cases-grid">
        {clientCases.map((client) => <CaseCard key={client.id} client={client} />)}
      </div>
    </section>
  );
}
