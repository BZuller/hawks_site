import { useRef } from "react";
import { revealSection, useGSAP } from "../lib/gsap";

const fronts = [
  {
    id: "atendimento", number: "01", label: "Atendimento", subtitle: "Do primeiro contato ao fechamento",
    description: "Leads, conversas, ligações e agenda num lugar só. Ninguém perde o cliente porque ele falou com a pessoa errada.",
    bullets: ["CRM e funil", "WhatsApp e discadora", "Agenda online"], products: "Agendo · Conexo", accent: "cream",
  },
  {
    id: "automacao", number: "02", label: "Automação", subtitle: "O trabalho repetido sai da mão da equipe",
    description: "O cadastro passa de um sistema para o outro sozinho e o contrato vai para assinatura sem ninguém precisar lembrar.",
    bullets: ["Integrações entre sistemas", "Contratos e cobranças", "Transcrição de ligações"], products: "Hubs sob medida", accent: "signal",
  },
  {
    id: "dados", number: "03", label: "Dados", subtitle: "A gestão vê o que está acontecendo",
    description: "Metas, comissões e registros da operação viram painéis que a equipe entende. Inclusive na TV do escritório.",
    bullets: ["Painéis e metas", "Checklists com foto", "Relatórios"], products: "Visto · Ato Local", accent: "orange",
  },
] as const;

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  useGSAP(() => revealSection(sectionRef.current), { scope: sectionRef });

  return (
    <section ref={sectionRef} id="servicos" className="services-section section-light" aria-labelledby="services-title">
      <div className="section-frame services-heading">
        <h2 id="services-title" data-reveal>Três frentes.<br /><em>Um sistema.</em></h2>
        <p data-reveal>Tudo o que a Hawks entrega cai numa dessas três frentes: nos Hubs, nos produtos e em projetos de software sob medida e automação de processos.</p>
      </div>
      <div className="service-rail section-frame">
        {fronts.map((front) => (
          <article key={front.id} id={front.id} className={`service-card service-card--${front.accent}`} data-reveal>
            <div className="service-card__topline"><span>{front.number} / 03</span><span className="service-card__signal" /></div>
            <div className="service-card__copy">
              <h3>{front.label}</h3>
              <p>{front.subtitle}</p>
              <span>{front.description}</span>
            </div>
            <ul>{front.bullets.map((bullet) => <li key={bullet}><i aria-hidden="true" />{bullet}</li>)}</ul>
            <p className="service-card__products">{front.products}</p>
          </article>
        ))}
      </div>
      <div className="service-paths section-frame">
        <p>Quer começar por uma parte só?</p>
        <nav aria-label="Serviços da Hawks">
          <a href="/servicos/software-sob-medida/">Software sob medida em Gravataí <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" /></svg></a>
          <a href="/servicos/automacao-de-processos/">Automação de processos em Gravataí <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" /></svg></a>
        </nav>
      </div>
    </section>
  );
}
