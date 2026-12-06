const steps = [
  { number: "01", title: "Imersão", text: "A gente vai até a sua empresa e acompanha o trabalho de perto, conversando com quem faz a operação andar. Sai de lá sabendo onde o tempo se perde." },
  { number: "02", title: "Sob medida", text: "O sistema nasce do jeito que vocês já trabalham, com a sua marca, e conversa com o que está em uso: WhatsApp, discadora, planilhas, assinatura de contratos." },
  { number: "03", title: "Acompanhamento", text: "Depois da entrega, uma pessoa da Hawks segue do seu lado. Quando a empresa muda, o sistema muda junto." },
];

const modules = ["CRM e funil de vendas", "Discadora e gravação", "Transcrição de ligações", "Contratos e assinatura", "WhatsApp e automações", "Metas e painéis na TV", "Comissões", "Portal para a equipe de campo"];

export function HubMethod() {
  return (
    <section id="hubs" className="hub-method section-dark" aria-labelledby="hubs-title">
      <div className="section-frame hub-method__problem">
        <p className="eyebrow"><span className="eyebrow-mark" />Hubs sob medida</p>
        <h2 id="hubs-title">Quase toda empresa tem uma planilha que <em>só uma pessoa entende.</em></h2>
        <p>Funciona bem até o dia em que essa pessoa tira férias. Enquanto isso, o cliente está no WhatsApp de um vendedor e o contrato, numa pasta que ninguém acha. O Hub junta tudo isso num sistema feito para a sua empresa.</p>
      </div>

      <ol className="section-frame hub-method__steps">
        {steps.map((step) => (
          <li key={step.number}>
            <span className="hub-method__number">{step.number}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>

      <div className="section-frame hub-method__media">
        <div className="hub-video">
          <video controls playsInline preload="none" poster="/assets/video/hawks-hubs-poster.webp" width={1280} height={720} aria-label="Vídeo: como a Hawks cria um Hub (52 segundos)">
            <source src="/assets/video/hawks-hubs.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="hub-method__modules">
          <h3>O que pode entrar no seu Hub</h3>
          <ul>{modules.map((item) => <li key={item}>{item}</li>)}</ul>
          <p>Cada Hub começa pelo que mais trava hoje. O resto entra quando fizer sentido.</p>
        </div>
      </div>
    </section>
  );
}
