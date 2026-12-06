// Telas reais dos sistemas entregues pela Hawks, com dados fictícios de demonstração.
// Nunca usar prints com dados de clientes reais.
export type Shot = { src: string; alt: string; width: number; height: number; device: "desktop" | "mobile" };

export const shots = {
  ynVisao: { src: "/assets/work/yn-visao-geral.webp", alt: "Visão geral do Hub da Ygor Nogueira Imóveis com faturamento, comissões, ranking e alertas das obras (dados fictícios)", width: 1600, height: 1000, device: "desktop" },
  ynAtendimentos: { src: "/assets/work/yn-atendimentos.webp", alt: "Quadro de atendimentos do Hub da Ygor Nogueira Imóveis, com etapas, responsáveis e imóveis (dados fictícios)", width: 1600, height: 1000, device: "desktop" },
  ynMobile: { src: "/assets/work/yn-mobile.webp", alt: "Hub da Ygor Nogueira Imóveis no celular (dados fictícios)", width: 600, height: 1298, device: "mobile" },
  capitalTv: { src: "/assets/work/01-tv-ranking.webp", alt: "Painel de desempenho da 01 Capital na TV da equipe, com ligações atendidas e conversões por assessor (dados de teste)", width: 1600, height: 900, device: "desktop" },
  capitalMobile: { src: "/assets/work/01-gestor-mobile.webp", alt: "Hub da 01 Capital no celular do gestor (dados fictícios)", width: 600, height: 1298, device: "mobile" },
  topsulPortal: { src: "/assets/work/topsul-portal.webp", alt: "Portal do colaborador do TopSul Radar no celular, com a semana de registros da rota (dados de demonstração)", width: 600, height: 1249, device: "mobile" },
} satisfies Record<string, Shot>;

export type HubScreen = { id: string; label: string; client: string; desktop: Shot; mobile: Shot };

// Telas que giram no topo da página.
export const heroScreens: HubScreen[] = [
  { id: "comercial", label: "Comercial", client: "Ygor Nogueira Imóveis", desktop: shots.ynAtendimentos, mobile: shots.ynMobile },
  { id: "equipe", label: "Metas da equipe", client: "01 Capital", desktop: shots.capitalTv, mobile: shots.capitalMobile },
  { id: "gestao", label: "Gestão", client: "Ygor Nogueira Imóveis", desktop: shots.ynVisao, mobile: shots.topsulPortal },
];

export type ClientCase = {
  id: string; name: string; segment: string; logo?: string; logoWidth: number; logoHeight: number;
  summary: string; modules: string[]; shots: Shot[];
};

export const clientCases: ClientCase[] = [
  {
    id: "01capital", name: "01 Capital", segment: "Assessoria de investimentos", logo: "/assets/clients/01-capital.svg", logoWidth: 1600, logoHeight: 403,
    summary: "Ligações, funil e metas da equipe comercial num Hub com a marca da 01, com painel na TV do escritório.",
    modules: ["Discadora", "Funil", "Metas", "Comissões", "Painel na TV"],
    shots: [shots.capitalTv, shots.capitalMobile],
  },
  {
    id: "yn", name: "Ygor Nogueira Imóveis", segment: "Imobiliária e construtora", logo: "/assets/clients/yn.png", logoWidth: 200, logoHeight: 150,
    summary: "Leads, atendimentos, comissões e obras da imobiliária e da construtora no mesmo sistema.",
    modules: ["Leads", "Atendimentos", "Comissões", "Obras", "Site de imóveis"],
    shots: [shots.ynVisao, shots.ynAtendimentos, shots.ynMobile],
  },
  {
    id: "topsul", name: "TopSul", segment: "Transporte escolar", logoWidth: 0, logoHeight: 0,
    summary: "O Radar organiza rotas, turnos e o fechamento do mês. Motoristas e monitores registram o dia pelo celular.",
    modules: ["Rotas", "Turnos", "Fechamento de KM", "Portal do colaborador"],
    shots: [shots.topsulPortal],
  },
  {
    id: "puchalski", name: "Puchalski Eletrônicos", segment: "Varejo de eletrônicos", logo: "/assets/clients/puchalski.png", logoWidth: 570, logoHeight: 145,
    summary: "Atendimento, painel das unidades e cobrança por boleto ligados ao CRM da loja.",
    modules: ["CRM", "Painel das unidades", "Boletos"],
    shots: [],
  },
  {
    id: "confraria", name: "Confraria do Doce", segment: "Confeitaria", logo: "/assets/clients/confraria.png", logoWidth: 200, logoHeight: 100,
    summary: "Rotinas, checklists e registros com foto da produção no Visto.",
    modules: ["Visto", "Checklists", "Evidências"],
    shots: [],
  },
];

export const WHATSAPP_URL = "https://wa.me/5551995614866?text=" + encodeURIComponent("Olá! Vim pelo site da Hawks e quero agendar uma conversa.");
export const PHONE_LABEL = "(51) 99561-4866";
