import { articles, articlePath, products, productPath } from './editorial';
import { businessIdentity } from './businessIdentity';
import { services, servicePath } from './services';

export const origin = 'https://hawksbi.com.br';
export const homeDescription = 'A Hawks BI cria Hubs: sistemas sob medida com CRM, atendimento, metas e automações, com a marca da sua empresa. Base em Gravataí, RS, e atendimento presencial.';
export const normalizePath = (path: string) => path === '/' ? '/' : `${path.replace(/\/+$/, '')}/`;
export const pagePaths = ['/', ...services.map((service) => servicePath(service.slug)), '/produtos/', ...products.map((product) => productPath(product.id)), '/blog/', ...articles.map((article) => articlePath(article.slug))];
const organizationId = `${origin}/#organization`;
const websiteId = `${origin}/#website`;
const area = { '@type': 'City', name: 'Gravataí', containedInPlace: { '@type': 'State', name: 'Rio Grande do Sul' } };
const organization = {
  '@type': ['Organization', 'LocalBusiness'], '@id': organizationId, name: 'Hawks BI', url: `${origin}/`,
  legalName: businessIdentity.legalName, taxID: businessIdentity.taxId,
  logo: `${origin}/assets/brand/orange-hawks-bi-transparent.png`,
  image: `${origin}/assets/brand/hawks-hubs-social.jpg`,
  email: 'comercial@hawksbi.com.br', telephone: '+5551995614866',
  description: 'A Hawks BI cria Hubs: sistemas sob medida com CRM, atendimento, metas e automações, com a marca de cada empresa. Também desenvolve os produtos Visto, Agendo, Conexo e Ato Local. Base em Gravataí, RS, com atendimento presencial.',
  knowsAbout: ['Software sob medida', 'Sistemas sob medida', 'CRM', 'Automação de processos', 'Integração de sistemas', 'Painéis de gestão'],
  address: {
    '@type': 'PostalAddress', streetAddress: 'Rua Bernardo Joaquim Ferreira, 1780, Parque dos Anjos',
    addressLocality: 'Gravataí', addressRegion: 'RS', postalCode: '94190-000', addressCountry: 'BR',
  },
  openingHoursSpecification: [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day) => `https://schema.org/${day}`),
    opens: '09:00:00', closes: '20:00:00',
  }],
  areaServed: area,
  contactPoint: {
    '@type': 'ContactPoint', email: 'comercial@hawksbi.com.br', telephone: '+5551995614866',
    contactType: 'sales', availableLanguage: 'pt-BR',
  },
};
const website = { '@type': 'WebSite', '@id': websiteId, name: 'Hawks BI', url: `${origin}/`, inLanguage: 'pt-BR', publisher: { '@id': organizationId } };
const serviceEntity = (service: (typeof services)[number]) => ({
  '@type': 'Service', '@id': `${origin}${servicePath(service.slug)}#service`,
  name: service.name, description: service.description, serviceType: service.name,
  url: `${origin}${servicePath(service.slug)}`, provider: { '@id': organizationId }, areaServed: area,
});
const softwareEntity = (product: (typeof products)[number]) => ({
  '@type': 'WebApplication', '@id': `${origin}${productPath(product.id)}#software`,
  name: product.name, description: product.description, url: product.href,
  image: `${origin}${product.logo}`, applicationCategory: 'BusinessApplication',
  applicationSubCategory: product.category, inLanguage: 'pt-BR',
  creativeWorkStatus: product.status, abstract: product.note,
  featureList: product.features.map((feature) => `${feature.title}: ${feature.text}`),
  creator: { '@id': organizationId }, publisher: { '@id': organizationId },
  mainEntityOfPage: { '@id': `${origin}${productPath(product.id)}#webpage` },
  // Semantic description only: Google app rich results also need a real price and review.
  // Neither is published, so don't imply a free offer or invent a rating.
});

export function getPageMeta(path: string) {
  const route = normalizePath(path);
  const product = products.find((item) => productPath(item.id) === route);
  const article = articles.find((item) => articlePath(item.slug) === route);
  const service = services.find((item) => servicePath(item.slug) === route);
  const exists = pagePaths.includes(route);
  const title = route === '/' ? 'Hawks BI | Sistemas sob medida e automação em Gravataí' : service ? service.title : product ? `${product.name} | ${product.category} — Hawks BI` : article ? article.metaTitle ?? `${article.title} | Hawks BI` : route === '/produtos/' ? 'Produtos Hawks BI | Software e informação local' : route === '/blog/' ? 'Blog Hawks BI | Novidades do Visto e do Agendo' : 'Página não encontrada | Hawks BI';
  const description = route === '/' ? homeDescription : service ? service.description : product ? product.description : article ? article.metaDescription ?? article.summary : route === '/produtos/' ? 'Conheça o Visto, o Agendo, o Conexo e o Ato Local by Hawks BI. Encontre os sites dos produtos e veja como cada um funciona.' : route === '/blog/' ? 'Acompanhe a evolução dos produtos Hawks BI: novidades do Visto e do Agendo, melhorias na operação, agendamento e atendimento, com o status de cada atualização.' : 'Encontre os produtos, serviços e novidades da Hawks BI a partir da página inicial.';
  const url = `${origin}${route}`;
  const page: Record<string, unknown> = { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, inLanguage: 'pt-BR', isPartOf: { '@id': websiteId }, about: { '@id': organizationId } };
  const graph: Record<string, unknown>[] = [organization, website, page];
  if (route === '/') {
    const entities = [...services.map(serviceEntity),
      { '@type': 'Service', '@id': `${origin}/#hubs`, name: 'Hubs sob medida', serviceType: 'Desenvolvimento de sistema sob medida', description: 'Sistema próprio para a empresa, criado depois de uma imersão presencial: CRM, atendimento, discadora, contratos, metas e automações com a marca do cliente, com acompanhamento contínuo.', provider: { '@id': organizationId }, areaServed: area, url: `${origin}/#hubs` },
      { '@type': 'Service', '@id': `${origin}/#dados`, name: 'Painéis de gestão e dados da operação', description: 'Metas, comissões e registros da operação reunidos em painéis para a gestão e para a equipe.', provider: { '@id': organizationId }, url: `${origin}/#dados` },
    ];
    graph.push(...entities);
    page.mainEntity = entities.map((entity) => ({ '@id': entity['@id'] }));
  }
  if (exists && route !== '/') {
    const trail = [{ name: 'Início', item: `${origin}/` }];
    if (service) trail.push({ name: 'Serviços', item: `${origin}/#servicos` }, { name: service.name, item: url });
    else if (product) trail.push({ name: 'Produtos', item: `${origin}/produtos/` }, { name: product.name, item: url });
    else if (article) trail.push({ name: 'Blog', item: `${origin}/blog/` }, { name: article.title, item: url });
    else trail.push({ name: route === '/blog/' ? 'Blog' : 'Produtos', item: url });
    page.breadcrumb = { '@id': `${url}#breadcrumbs` };
    graph.push({ '@type': 'BreadcrumbList', '@id': `${url}#breadcrumbs`, itemListElement: trail.map((item, index) => ({ '@type': 'ListItem', position: index + 1, ...item })) });
  }
  if (service) {
    const entity = serviceEntity(service);
    graph.push(entity);
    page.mainEntity = { '@id': entity['@id'] };
  }
  if (product) {
    const entity = softwareEntity(product);
    graph.push(entity);
    page.mainEntity = { '@id': entity['@id'] };
    page.about = { '@id': entity['@id'] };
  }
  if (route === '/produtos/') {
    page['@type'] = 'CollectionPage';
    const listId = `${url}#products`;
    page.mainEntity = { '@id': listId };
    graph.push({
      '@type': 'ItemList', '@id': listId, name: 'Produtos Hawks BI', numberOfItems: products.length,
      itemListElement: products.map((item, index) => ({
        '@type': 'ListItem', position: index + 1,
        item: {
          '@type': 'WebPage', '@id': `${origin}${productPath(item.id)}#webpage`,
          name: item.name, url: `${origin}${productPath(item.id)}`,
        },
      })),
    });
  }
  if (article) {
    page.mainEntity = { '@id': `${url}#article` };
    graph.push({ '@type': 'BlogPosting', '@id': `${url}#article`, headline: article.title, description, datePublished: article.date, dateModified: article.date, author: { '@type': 'Organization', name: 'Hawks BI', url: `${origin}/` }, publisher: { '@id': organizationId }, mainEntityOfPage: { '@id': `${url}#webpage` }, inLanguage: 'pt-BR', articleSection: products.find((item) => item.id === article.product)!.name });
  }
  return { title, description, url, exists, type: article ? 'article' : 'website', graph: { '@context': 'https://schema.org', '@graph': graph } };
}
export function updateDocumentMeta(path: string) {
  const meta = getPageMeta(path);
  document.title = meta.title;
  const values: Record<string, string> = { description: meta.description, robots: meta.exists ? 'index, follow, max-image-preview:large' : 'noindex, follow', 'og:title': meta.title, 'og:description': meta.description, 'og:url': meta.url, 'og:type': meta.type, 'twitter:title': meta.title, 'twitter:description': meta.description };
  for (const [name, content] of Object.entries(values)) document.querySelector(`meta[name="${name}"], meta[property="${name}"]`)?.setAttribute('content', content);
  const canonical = document.querySelector('link[rel="canonical"]');
  if (meta.exists) canonical?.setAttribute('href', meta.url); else canonical?.remove();
  const schema = document.querySelector('script[type="application/ld+json"]');
  if (schema) schema.textContent = JSON.stringify(meta.graph);
}
