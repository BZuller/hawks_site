import { businessIdentity } from "../lib/businessIdentity";
import { products, productPath } from "../lib/editorial";
import { PHONE_LABEL, WHATSAPP_URL } from "../lib/work";
import { BrandLogo } from "./BrandLogo";
export function Footer() {
  return <footer className="site-footer"><div className="section-frame footer-layout">
    <a className="footer-brand" href="/#top" aria-label="HAWKS BI — início"><BrandLogo light /></a>
    <nav className="footer-services" aria-label="Hubs, serviços, produtos e novidades"><a href="/#hubs">Hubs sob medida</a><a href="/servicos/software-sob-medida/">Software</a><a href="/servicos/automacao-de-processos/">Automações</a>{products.map((product) => <a key={product.id} href={productPath(product.id)}>{product.name.replace(" by Hawks BI", "")}</a>)}<a href="/blog/">Blog</a></nav>
    <address className="footer-address">Rua Bernardo Joaquim Ferreira, 1780 · Parque dos Anjos · Gravataí, RS · CEP 94190-000<br /><a href="tel:+5551995614866">{PHONE_LABEL}</a> · <a href={WHATSAPP_URL} target="_blank" rel="noopener">WhatsApp</a> · comercial@hawksbi.com.br</address>
    <span className="footer-base">Gravataí · RS · Brasil · © {new Date().getFullYear()}</span>
    <p className="footer-legal">{businessIdentity.legalName} · CNPJ {businessIdentity.taxId}</p>
  </div></footer>;
}
