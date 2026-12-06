import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { clientCases, heroScreens, WHATSAPP_URL } from "../lib/work";
import { usePrefersReducedMotion } from "../lib/useReducedMotion";
import { ContactArrow, useContact } from "./ContactDialog";

const ROTATION_MS = 6500;

export function Hero() {
  const openContact = useContact();
  const reducedMotion = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const tabsRef = useRef<HTMLDivElement>(null);
  const screen = heroScreens[active];

  useEffect(() => {
    if (reducedMotion || paused) return;
    const timer = window.setTimeout(() => setActive((index) => (index + 1) % heroScreens.length), ROTATION_MS);
    return () => window.clearTimeout(timer);
  }, [active, paused, reducedMotion]);

  const choose = (index: number) => { setActive(index); setPaused(true); };
  const navigate = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = heroScreens.length - 1;
    const next = event.key === "ArrowRight" ? (index === last ? 0 : index + 1) : event.key === "ArrowLeft" ? (index === 0 ? last : index - 1) : event.key === "Home" ? 0 : event.key === "End" ? last : -1;
    if (next < 0) return;
    event.preventDefault();
    choose(next);
    tabsRef.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[next]?.focus();
  };

  return (
    <section id="top" className="hero-section hub-hero" aria-labelledby="hero-title">
      <div className="section-frame hub-hero__layout">
        <div className="hub-hero__copy">
          <p className="eyebrow"><span className="eyebrow-mark" />Hubs sob medida · Gravataí, RS</p>
          <h1 id="hero-title">A sua empresa, <em>num sistema só seu.</em></h1>
          <p className="hero-lede">A gente passa uns dias na sua operação, entende como o trabalho acontece de verdade e monta um sistema em volta disso. Atendimento, vendas, metas e automações juntos, com a sua marca.</p>
          <div className="hero-actions">
            <button type="button" className="button button-primary" aria-haspopup="dialog" onClick={() => openContact("Hub sob medida")}>
              <span>Agende uma conversa</span><span className="arrow-capsule" aria-hidden="true"><ContactArrow /></span>
            </button>
            <a href={WHATSAPP_URL} className="text-link hub-hero__whatsapp" target="_blank" rel="noopener">Chamar no WhatsApp <span aria-hidden="true">↗</span></a>
          </div>
        </div>

        <div className="hub-stage" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)}>
          <div className="hub-stage__screens">
            <div className="hub-stage__window" aria-live="polite">
              <div className="hub-stage__chrome" aria-hidden="true"><i /><i /><i /><span>{screen.client}</span></div>
              <div className="hub-stage__viewport">
                {heroScreens.map((item, index) => (
                  <img key={item.id} src={item.desktop.src} alt={index === active ? item.desktop.alt : ""} aria-hidden={index !== active} width={item.desktop.width} height={item.desktop.height}
                    className={index === active ? "is-active" : ""} loading={index === 0 ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : "auto"} decoding="async" />
                ))}
              </div>
            </div>
            <div className="hub-stage__phone" aria-hidden="true">
              {heroScreens.map((item, index) => (
                <img key={item.id} src={item.mobile.src} alt="" width={item.mobile.width} height={item.mobile.height} className={index === active ? "is-active" : ""} loading="lazy" decoding="async" />
              ))}
            </div>
          </div>
          <div ref={tabsRef} className="hub-stage__tabs" role="tablist" aria-label="Telas de Hubs entregues pela Hawks">
            {heroScreens.map((item, index) => (
              <button key={item.id} type="button" role="tab" aria-selected={index === active} tabIndex={index === active ? 0 : -1}
                className={index === active ? "is-active" : ""} onClick={() => choose(index)} onKeyDown={(event) => navigate(event, index)}>
                <span>0{index + 1}</span>{item.label}
                {index === active && !paused && !reducedMotion && <i className="hub-stage__progress" style={{ animationDuration: `${ROTATION_MS}ms` }} aria-hidden="true" />}
              </button>
            ))}
          </div>
          <p className="hub-stage__note">Telas reais dos Hubs, com dados de demonstração.</p>
        </div>
      </div>

      <div className="section-frame client-strip" aria-labelledby="client-strip-title">
        <p id="client-strip-title">Empresas que já trabalham com a Hawks</p>
        <ul>
          {clientCases.map((client) => (
            <li key={client.id}>
              <a href={`#cliente-${client.id}`} aria-label={client.name}>
                {client.logo ? <img src={client.logo} alt="" width={client.logoWidth} height={client.logoHeight} loading="lazy" /> : <span className="client-strip__wordmark">{client.name}</span>}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
