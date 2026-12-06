import { useState } from "react";
import { products, productPath, type Product } from "../lib/editorial";
import { ContactArrow } from "./ContactDialog";

function ProductCard({ product }: { product: Product }) {
  const [open, setOpen] = useState(false);
  const panelId = `produto-${product.id}-detalhes`;
  return (
    <article className={`product-entry product-entry--${product.id}${open ? " is-open" : ""}`}>
      <div className="product-entry__identity">
        <div className="product-entry__brand" role="img" aria-label={product.name}>
          {product.symbol && <img src={product.symbol} alt="" width="38" height="44" loading="lazy" />}
          <img src={product.logo} alt="" width={product.id === "agendo" ? 172 : 120} height="44" loading="lazy" />
        </div>
        <span className={`product-entry__status ${product.status === "Em operação" ? "is-live" : ""}`}>{product.status}</span>
      </div>
      <div className="product-entry__content">
        <h3>{product.cardTitle}</h3>
        <p>{product.cardDescription}</p>
        <ul aria-label={`Recursos do ${product.name}`}>{product.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
      </div>
      <button type="button" className="product-entry__toggle" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((value) => !value)}>
        {open ? "Mostrar menos" : "Como funciona"}
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d={open ? "M5 12h14" : "M12 5v14M5 12h14"} /></svg>
      </button>
      <div id={panelId} className="product-entry__details-panel" hidden={!open}>
        <dl>
          {product.features.map((feature) => <div key={feature.title}><dt>{feature.title}</dt><dd>{feature.text}</dd></div>)}
        </dl>
        <p className="product-entry__audience">{product.audience}</p>
      </div>
      <div className="product-entry__actions">
        <a href={product.href} className="product-entry__visit">{product.action}<ContactArrow /></a>
        <a href={productPath(product.id)} className="product-entry__details">Página do {product.name.replace(" by Hawks BI", "")}</a>
      </div>
    </article>
  );
}

export function Products() {
  return (
    <section id="produtos" className="product-collection section-light" aria-labelledby="products-title">
      <div className="section-frame">
        <header className="product-collection__heading">
          <h2 id="products-title">Produtos <em>prontos para usar.</em></h2>
          <p>Alguns problemas aparecem em tantas empresas que viraram produto. Cada um tem nome e cara próprios, e a Hawks assina todos.</p>
        </header>
        <div className="product-collection__grid">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </div>
    </section>
  );
}
