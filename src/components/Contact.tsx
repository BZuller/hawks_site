import { CONTACT_EMAIL, ContactArrow, useContact } from "./ContactDialog";
import { PHONE_LABEL, WHATSAPP_URL } from "../lib/work";

export function Contact() {
  const openContact = useContact();
  return <section id="contato" className="contact-invitation" aria-labelledby="contact-title">
    <div className="section-frame">
      <div className="contact-invitation__main">
        <h2 id="contact-title">Vamos conversar sobre a <em>sua operação.</em></h2>
        <div className="contact-invitation__action">
          <p>Meia hora para entender onde o trabalho trava hoje. Se fizer sentido, a gente marca a imersão. Quem responde é a própria equipe da Hawks.</p>
          <button type="button" onClick={() => openContact("Hub sob medida")} className="contact-launch" aria-haspopup="dialog">Agende uma conversa<ContactArrow /></button>
          <a className="contact-whatsapp" href={WHATSAPP_URL} target="_blank" rel="noopener">Prefere o WhatsApp? Chame no {PHONE_LABEL}</a>
        </div>
      </div>
      <div className="contact-invitation__facts">
        <div><span>Fale com a Hawks</span><button type="button" onClick={() => openContact()} aria-haspopup="dialog">{CONTACT_EMAIL}</button><a href="tel:+5551995614866">{PHONE_LABEL}</a></div>
        <div><span>Encontre a gente</span><address>Rua Bernardo Joaquim Ferreira, 1780<br />Parque dos Anjos · Gravataí, RS<br /><small>CEP 94190-000</small></address></div>
        <div><span>Atendimento presencial e online</span><p>Segunda a sexta<br />09h às 20h</p></div>
      </div>
    </div>
  </section>;
}
