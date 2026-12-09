export type FabricId = 'poliester' | 'algodao';
export type ModelId = 'm1' | 'm2';
export type GarmentSize = 'P' | 'M' | 'G' | 'GG' | 'XGG';

export interface ColorItem {
  id: string;
  code: string;
  name: string;
  hex: string;
  textColor: 'light' | 'dark';
  isDark: boolean;
  isExtraCollection?: boolean;
}

export const COLOR_STUDIO_PHOTOS: Record<string, string> = {};

/**
 * 22 cores oficiais da cartela padrão + 2 cores extras presentes no acervo de Algodão
 * (Vinho e Verde Oliva), todas mapeadas por inspeção visual real das fotografias.
 */
export const CATALOG_COLORS: ColorItem[] = [
  { id: '01', code: '01', name: 'Branco', hex: '#FFFFFF', textColor: 'dark', isDark: false },
  { id: '02', code: '02', name: 'Preto', hex: '#18181B', textColor: 'light', isDark: true },
  { id: '03', code: '03', name: 'Vermelho', hex: '#DC2626', textColor: 'light', isDark: true },
  { id: '04', code: '04', name: 'Cinza', hex: '#6B7280', textColor: 'light', isDark: true },
  { id: '05', code: '05', name: 'Rosa Pink', hex: '#DB2777', textColor: 'light', isDark: true },
  { id: '06', code: '06', name: 'Rosa Bebê', hex: '#FBCFE8', textColor: 'dark', isDark: false },
  { id: '08', code: '08', name: 'Amarelo Canário', hex: '#FACC15', textColor: 'dark', isDark: false },
  { id: '09', code: '09', name: 'Amarelo Bebê', hex: '#FEF08A', textColor: 'dark', isDark: false },
  { id: '10', code: '10', name: 'Bege', hex: '#B8A690', textColor: 'dark', isDark: false },
  { id: '11', code: '11', name: 'Lilás', hex: '#C084FC', textColor: 'light', isDark: true },
  { id: '12', code: '12', name: 'Laranja', hex: '#EA580C', textColor: 'light', isDark: true },
  { id: '13', code: '13', name: 'Marrom', hex: '#5C3826', textColor: 'light', isDark: true },
  { id: '14', code: '14', name: 'Areia', hex: '#EAE5D5', textColor: 'dark', isDark: false },
  { id: '15', code: '15', name: 'Azul Marinho', hex: '#0F172A', textColor: 'light', isDark: true },
  { id: '16', code: '16', name: 'Azul Royal', hex: '#1D4ED8', textColor: 'light', isDark: true },
  { id: '17', code: '17', name: 'Azul Celeste', hex: '#93C5FD', textColor: 'dark', isDark: false },
  { id: '18', code: '18', name: 'Azul Turquesa', hex: '#38BDF8', textColor: 'dark', isDark: false },
  { id: '19', code: '19', name: 'Verde Bandeira', hex: '#15803D', textColor: 'light', isDark: true },
  { id: '20', code: '20', name: 'Verde Limão', hex: '#84CC16', textColor: 'dark', isDark: false },
  { id: '21', code: '21', name: 'Verde Água', hex: '#86EFAC', textColor: 'dark', isDark: false },
  { id: '23', code: '23', name: 'Cinza Mescla', hex: '#9CA3AF', textColor: 'dark', isDark: false },
  { id: '24', code: '24', name: 'Uva', hex: '#6B21A8', textColor: 'light', isDark: true },
  {
    id: 'E1',
    code: 'E1',
    name: 'Vinho',
    hex: '#6B1D2F',
    textColor: 'light',
    isDark: true,
    isExtraCollection: true,
  },
  {
    id: 'E2',
    code: 'E2',
    name: 'Verde Oliva',
    hex: '#4B5320',
    textColor: 'light',
    isDark: true,
    isExtraCollection: true,
  },
];

/**
 * Mapeamento exato das fotografias reais disponíveis em /public/images/cores/poliester/
 * (21 fotografias frente e costas verificadas visualmente uma a uma).
 * Falta no acervo de poliéster: 03 (Vermelho).
 */
export const POLYESTER_REAL_PHOTOS: Record<string, string> = {
  '01': '/images/cores/poliester/Apparel_catalog_photography_mode…_7eeddf91.jpg',
  '02': '/images/cores/poliester/Male_model_wearing_black_t-shirt_08d9bf1b.jpg',
  '04': '/images/cores/poliester/Male_model_wearing_t_shirt_0264a3c2.jpg',
  '05': '/images/cores/poliester/Apparel_catalog_photography_models_9fd6f672.jpg',
  '06': '/images/cores/poliester/Apparel_catalog_photography_of_t…_ed9e892a.jpg',
  '08': '/images/cores/poliester/Apparel_catalog_photography_of_t…_80a44b54.jpg',
  '09': '/images/cores/poliester/Man_wearing_yellow_t-shirt_7504fad4.jpg',
  '10': '/images/cores/poliester/Apparel_catalog_photography_models_c5700951.jpg',
  '11': '/images/cores/poliester/Male_model_wearing_lilac_t-shirt_a4fc8731.jpg',
  '12': '/images/cores/poliester/Men_modeling_orange_t-shirts_aaa86c4b.jpg',
  '13': '/images/cores/poliester/Male_model_apparel_catalog_photo…_d049b518.jpg',
  '14': '/images/cores/poliester/Apparel_catalog_photography_of_men_6fa93fe4.jpg',
  '15': '/images/cores/poliester/Male_model_wearing_navy_t-shirt_f71ff60d.jpg',
  '16': '/images/cores/poliester/Male_model_wearing_royal_blue_a5bdc3ab.jpg',
  '17': '/images/cores/poliester/Model_wearing_blue_t_shirt_eaca0c6c.jpg',
  '18': '/images/cores/poliester/Male_models_wearing_blue_t-shirts_2c15d602.jpg',
  '19': '/images/cores/poliester/Apparel_catalog_photography_of_t…_69987676.jpg',
  '20': '/images/cores/poliester/Male_model_wearing_lime_t-shirt_6672521c.jpg',
  '21': '/images/cores/poliester/Male_model_displaying_t-shirt_d09ee427.jpg',
  '23': '/images/cores/poliester/Apparel_catalog_photography_of_t…_570e622b.jpg',
  '24': '/images/cores/poliester/Apparel_catalog_photography_of_men_8b7d8337.jpg',
};

/**
 * Mapeamento exato das fotografias reais disponíveis em /public/images/cores/algodao/
 * (13 fotografias frente e costas verificadas visualmente uma a uma).
 * Nota de auditoria: o arquivo "Male_model_wearing_red_t-shirt_cbafca5f.jpg" exibe camiseta PRETA (02).
 * O vermelho real em algodão é "unnamed.webp_fc0b7572.jpg" (03).
 */
export const COTTON_REAL_PHOTOS: Record<string, string> = {
  '01': '/images/cores/algodao/unnamed.webp_45d5b899.jpg',
  '02': '/images/cores/algodao/Male_model_wearing_red_t-shirt_cbafca5f.jpg',
  '03': '/images/cores/algodao/unnamed.webp_fc0b7572.jpg',
  '05': '/images/cores/algodao/unnamed.webp_0b5327dc.jpg',
  '10': '/images/cores/algodao/unnamed.webp_ea12c28a.jpg',
  '13': '/images/cores/algodao/unnamed.webp_4c15fc48.jpg',
  '14': '/images/cores/algodao/unnamed.webp_f40b65d7.jpg',
  '15': '/images/cores/algodao/unnamed.webp_653a347b.jpg',
  '16': '/images/cores/algodao/unnamed.webp_f519d5a3.jpg',
  '19': '/images/cores/algodao/unnamed.webp_9a68aa5b.jpg',
  '24': '/images/cores/algodao/unnamed.webp_8c1d0f8b.jpg',
  E1: '/images/cores/algodao/unnamed.webp_9d944dae.jpg',
  E2: '/images/cores/algodao/unnamed.webp_8bc31bd7.jpg',
};

export function getRealPhotoForColor(fabric: FabricId, colorCode: string): string | null {
  const map = fabric === 'poliester' ? POLYESTER_REAL_PHOTOS : COTTON_REAL_PHOTOS;
  return map[colorCode] ?? null;
}

export function slugifyColorName(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');
}

export function getColorImagePath(fabric: FabricId, color: ColorItem): string {
  return (
    getRealPhotoForColor(fabric, color.code) ??
    `/images/cores/${fabric}/${color.code}-${slugifyColorName(color.name)}.webp`
  );
}

export const COMMERCIAL_RULES = {
  minimumOrderQty: 5,
  pricingNotice:
    'Orçamentos elaborados diretamente pela equipe comercial via WhatsApp de acordo com tecido, modelo, quantidade e tamanho (P ao XGG).',
  artworkNote:
    'A personalização é definida e validada por layout digital antes de iniciar a produção.',
};

export interface PrintModelSpec {
  id: ModelId;
  codeLabel: string;
  name: string;
  shortName: string;
  frontSpec: string;
  backSpec: string;
  summary: string;
  recommendedFor: string;
  referencePhotoAlgodao: string;
  referencePhotoPoliester: string;
}

export const PRINT_MODELS: PrintModelSpec[] = [
  {
    id: 'm1',
    codeLabel: 'Modelo 1',
    name: 'Modelo 1 — Peito Esquerdo',
    shortName: 'Peito 10 × 10 cm (Costas Lisas)',
    frontSpec: 'Aplicação no peito esquerdo com referência de 10 × 10 cm.',
    backSpec: 'Costas totalmente lisas, sem estampa traseira.',
    summary:
      'Visual corporativo sóbrio e discreto para identificação frontal direta, mantendo as costas totalmente limpas.',
    recommendedFor: 'Portaria, recepção, liderança, atendimento e equipes administrativas.',
    referencePhotoAlgodao: COTTON_REAL_PHOTOS['15'],
    referencePhotoPoliester: POLYESTER_REAL_PHOTOS['15'],
  },
  {
    id: 'm2',
    codeLabel: 'Modelo 2',
    name: 'Modelo 2 — Peito e Costas',
    shortName: 'Peito 10 × 10 cm + Costas 25 × 17 cm',
    frontSpec: 'Aplicação no peito esquerdo com referência de 10 × 10 cm.',
    backSpec: 'Estampa centralizada nas costas com referência de 25 × 17 cm.',
    summary:
      'Identificação completa frente e costas para rápida visualização da equipe em pátios, plantas e atendimento externo.',
    recommendedFor: 'Limpeza, facilities, segurança operacional, logística e indústrias.',
    referencePhotoAlgodao: COTTON_REAL_PHOTOS['02'],
    referencePhotoPoliester: POLYESTER_REAL_PHOTOS['16'],
  },
];

export interface FabricSpec {
  id: FabricId;
  name: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  recommendedSegments: string;
  finishingNotes: string;
  photoCount: number;
  featuredPhoto: string;
  sampleColors: { code: string; name: string; photo: string }[];
}

export const FABRICS: FabricSpec[] = [
  {
    id: 'algodao',
    name: 'Camiseta Empresarial de Algodão',
    subtitle: 'Fibra natural macia e conforto térmico para longas jornadas',
    summary:
      'Indicada para equipes que valorizam conforto ao longo de todo o expediente, boa respirabilidade e apresentação alinhada em contato com clientes.',
    highlights: [
      'Toque macio de fibra natural com excelente respirabilidade.',
      'Gola careca canelada com bom assentamento e acabamento limpo.',
      'Costura reforçada e barra reta com pesponto duplo.',
    ],
    recommendedSegments: 'Portaria, recepção, supervisão, atendimento e áreas industriais.',
    finishingNotes: 'Modelagem tradicional adulta (P ao XGG), frente e costas proporcionais.',
    photoCount: Object.keys(COTTON_REAL_PHOTOS).length,
    featuredPhoto: COTTON_REAL_PHOTOS['15'],
    sampleColors: [
      { code: '15', name: 'Azul Marinho', photo: COTTON_REAL_PHOTOS['15'] },
      { code: '02', name: 'Preto', photo: COTTON_REAL_PHOTOS['02'] },
      { code: '01', name: 'Branco', photo: COTTON_REAL_PHOTOS['01'] },
      { code: '16', name: 'Azul Royal', photo: COTTON_REAL_PHOTOS['16'] },
      { code: '03', name: 'Vermelho', photo: COTTON_REAL_PHOTOS['03'] },
      { code: '19', name: 'Verde Bandeira', photo: COTTON_REAL_PHOTOS['19'] },
    ],
  },
  {
    id: 'poliester',
    name: 'Camiseta Empresarial de Poliéster',
    subtitle: 'Leveza operacional, secagem rápida e estabilidade de cor',
    summary:
      'Indicada para rotinas de uso intenso, trocas diárias e lavagens frequentes, oferecendo praticidade de manutenção e secagem rápida.',
    highlights: [
      'Malha leve com secagem rápida entre um turno e outro.',
      'Menor propensão a amassar no dia a dia de trabalho.',
      'Amplo leque com 21 fotografias reais disponíveis no catálogo.',
    ],
    recommendedSegments: 'Limpeza, facilities, logística, transportadoras e chão de fábrica.',
    finishingNotes: 'Modelagem tradicional adulta (P ao XGG), pronta para uso operacional.',
    photoCount: Object.keys(POLYESTER_REAL_PHOTOS).length,
    featuredPhoto: POLYESTER_REAL_PHOTOS['16'],
    sampleColors: [
      { code: '16', name: 'Azul Royal', photo: POLYESTER_REAL_PHOTOS['16'] },
      { code: '15', name: 'Azul Marinho', photo: POLYESTER_REAL_PHOTOS['15'] },
      { code: '02', name: 'Preto', photo: POLYESTER_REAL_PHOTOS['02'] },
      { code: '23', name: 'Cinza Mescla', photo: POLYESTER_REAL_PHOTOS['23'] },
      { code: '12', name: 'Laranja', photo: POLYESTER_REAL_PHOTOS['12'] },
      { code: '19', name: 'Verde Bandeira', photo: POLYESTER_REAL_PHOTOS['19'] },
    ],
  },
];

export interface SizeMeasurement {
  size: GarmentSize;
  category: 'adulto';
  heightCm: number;
  widthCm: number;
}

export const SIZE_MEASUREMENTS: SizeMeasurement[] = [
  { size: 'P', category: 'adulto', heightCm: 67.0, widthCm: 51.0 },
  { size: 'M', category: 'adulto', heightCm: 68.0, widthCm: 53.0 },
  { size: 'G', category: 'adulto', heightCm: 71.5, widthCm: 56.0 },
  { size: 'GG', category: 'adulto', heightCm: 74.0, widthCm: 58.0 },
  { size: 'XGG', category: 'adulto', heightCm: 76.0, widthCm: 61.5 },
];

export const SIZE_GUIDE_IMAGE_PATH =
  '/images/medidas/Tabela_de_medidas_camiseta_adulta_5ad904da_2K.jpg';

export interface SegmentItem {
  number: string;
  id: string;
  title: string;
  painAndContext: string;
  application: string;
  recommendedSetup: string;
  realPhoto: string;
  colorLabel: string;
}

export const PRIORITY_SEGMENTS: SegmentItem[] = [
  {
    number: '01',
    id: 'limpeza',
    title: 'Limpeza e facilities',
    painAndContext:
      'Equipes de conservação e terceirização lidam com lavagens diárias e troca frequente de colaboradores entre contratos, exigindo reposição ágil e malha prática.',
    application: 'Limpeza predial, zeladoria, conservação e serviços terceirizados.',
    recommendedSetup: 'Sugestão frequente: Poliéster · Modelo 2 (Peito + Costas)',
    realPhoto: POLYESTER_REAL_PHOTOS['15'],
    colorLabel: 'Poliéster · Azul Marinho',
  },
  {
    number: '02',
    id: 'seguranca',
    title: 'Segurança e portaria',
    painAndContext:
      'Guaritas, portarias corporativas e controle de acesso demandam apresentação visual sóbria, caimento alinhado e padronização rigorosa entre turnos.',
    application: 'Porteiros, controladores de acesso, vigilância patrimonial e recepção.',
    recommendedSetup: 'Sugestão frequente: Algodão ou Poliéster · Modelo 1 (Só Peito)',
    realPhoto: COTTON_REAL_PHOTOS['02'],
    colorLabel: 'Algodão · Preto',
  },
  {
    number: '03',
    id: 'logistica',
    title: 'Logística e transportadoras',
    painAndContext:
      'Em docas, armazéns e entregas externas, a identificação pelas costas (25 × 17 cm) e pelo peito facilita reconhecer motoristas e operadores rapidamente.',
    application: 'Motoristas, ajudantes, conferentes, expedição e centros de distribuição.',
    recommendedSetup: 'Sugestão frequente: Poliéster · Modelo 2 (Peito + Costas)',
    realPhoto: POLYESTER_REAL_PHOTOS['16'],
    colorLabel: 'Poliéster · Azul Royal',
  },
  {
    number: '04',
    id: 'industrias',
    title: 'Indústrias',
    painAndContext:
      'Setores produtivos, manutenção e almoxarifado precisam de grade adulta completa (P ao XGG) e continuidade de cor ao integrar novos funcionários.',
    application: 'Produção fabril, manutenção técnica, qualidade e apoio operacional.',
    recommendedSetup: 'Sugestão frequente: Algodão ou Poliéster · Modelo 1 ou 2',
    realPhoto: POLYESTER_REAL_PHOTOS['23'],
    colorLabel: 'Poliéster · Cinza Mescla',
  },
];

export interface ShowcaseItem {
  id: string;
  fabric: FabricId;
  fabricLabel: string;
  colorCode: string;
  colorName: string;
  image: string;
  note: string;
}

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'sc-1',
    fabric: 'algodao',
    fabricLabel: 'Algodão',
    colorCode: '15',
    colorName: 'Azul Marinho',
    image: COTTON_REAL_PHOTOS['15'],
    note: 'Vista real frente e costas sem estampa (base para Modelo 1 ou 2).',
  },
  {
    id: 'sc-2',
    fabric: 'poliester',
    fabricLabel: 'Poliéster',
    colorCode: '16',
    colorName: 'Azul Royal',
    image: POLYESTER_REAL_PHOTOS['16'],
    note: 'Vista real frente e costas sem estampa (alta visibilidade operacional).',
  },
  {
    id: 'sc-3',
    fabric: 'algodao',
    fabricLabel: 'Algodão',
    colorCode: '02',
    colorName: 'Preto',
    image: COTTON_REAL_PHOTOS['02'],
    note: 'Vista real frente e costas em algodão preto corporativo.',
  },
  {
    id: 'sc-4',
    fabric: 'poliester',
    fabricLabel: 'Poliéster',
    colorCode: '04',
    colorName: 'Cinza Grafite',
    image: POLYESTER_REAL_PHOTOS['04'],
    note: 'Vista real frente e costas em poliéster cinza escuro mescla.',
  },
  {
    id: 'sc-5',
    fabric: 'algodao',
    fabricLabel: 'Algodão',
    colorCode: '19',
    colorName: 'Verde Bandeira',
    image: COTTON_REAL_PHOTOS['19'],
    note: 'Vista real frente e costas em algodão verde bandeira.',
  },
  {
    id: 'sc-6',
    fabric: 'poliester',
    fabricLabel: 'Poliéster',
    colorCode: '12',
    colorName: 'Laranja',
    image: POLYESTER_REAL_PHOTOS['12'],
    note: 'Vista real frente e costas para operações que exigem destaque visual.',
  },
];

export const FINISHING_HIGHLIGHTS = [
  {
    num: '01',
    title: 'Gola careca com acabamento em ribana',
    desc: 'Gola redonda estruturada para manter o formato ao redor do pescoço mesmo após jornadas e lavagens contínuas.',
  },
  {
    num: '02',
    title: 'Costuras de manga e barra alinhadas',
    desc: 'Bainha reta inferior e acabamento regular nas mangas para garantir visual padronizado em toda a equipe.',
  },
  {
    num: '03',
    title: 'Vistas reais de frente e costas',
    desc: 'As fotografias exibem caimento frontal e traseiro reais da peça adulta antes da aplicação da marca da sua empresa.',
  },
  {
    num: '04',
    title: 'Grade adulta completa (P ao XGG)',
    desc: 'Cinco tamanhos padronizados com referência nominal de altura e largura para facilitar o levantamento de medidas na empresa.',
  },
];

export const FAQS = [
  {
    q: 'Qual é o pedido mínimo para uniformes empresariais?',
    a: 'O pedido mínimo é a partir de 5 peças, permitindo mesclar tamanhos da grade adulta (P ao XGG) dentro do mesmo pedido.',
  },
  {
    q: 'Qual a diferença entre o Modelo 1 e o Modelo 2?',
    a: 'O Modelo 1 aplica a estampa exclusivamente no peito esquerdo (referência de 10 × 10 cm) e mantém as costas totalmente lisas. O Modelo 2 aplica a logo no peito esquerdo (10 × 10 cm) e adiciona estampa centralizada nas costas (referência de 25 × 17 cm).',
  },
  {
    q: 'Qual a diferença prática entre Algodão e Poliéster?',
    a: 'O Algodão prioriza maciez da fibra natural e conforto térmico em ambientes internos, portaria, recepção e supervisão. O Poliéster prioriza praticidade operacional, secagem rápida e menor necessidade de passar em rotinas de limpeza, logística e fábrica.',
  },
  {
    q: 'Como solicitar orçamento sem calculador automático no site?',
    a: 'Todo o atendimento comercial é feito diretamente pelo WhatsApp (47) 9706-5134. Informe o tecido, o modelo de personalização, a cor desejada e a quantidade estimada que nossa equipe prepara a proposta completa para sua empresa.',
  },
  {
    q: 'Como funciona a reposição quando entram novos funcionários?',
    a: 'A JOTI.style mantém organizadas as especificações de modelo, tecido, cor e posicionamento da sua arte para facilitar pedidos futuros quando houver novas contratações ou troca de uniforme.',
  },
  {
    q: 'Qual é o prazo médio de produção?',
    a: 'O prazo médio informado é de 5 dias de produção, sempre sujeito à confirmação conforme o volume do pedido, aprovação do layout e disponibilidade na agenda.',
  },
  {
    q: 'A JOTI atende empresas fora de Itajaí/SC?',
    a: 'Sim. Nossa base fica no bairro São Vicente, em Itajaí/SC, e atendemos com envio para todo o Brasil.',
  },
  {
    q: 'Os tamanhos seguem qual grade e existe variação natural?',
    a: 'Atendemos na grade adulta P, M, G, GG e XGG. Como em toda confecção têxtil de malha, as peças podem apresentar variação técnica de até ±1,5 cm a 2,0 cm em relação às medidas nominais da tabela.',
  },
  {
    q: 'Posso misturar mais de uma cor ou incluir tamanho XGG?',
    a: 'Consulte diretamente nossa equipe comercial no WhatsApp para confirmar regras de mescla de cores no lote e eventuais condições específicas para tamanho XGG.',
  },
  {
    q: 'Quais são as opções de estamparia, pagamento e Nota Fiscal?',
    a: 'A técnica de personalização recomendada para a sua arte, bem como as condições de pagamento e faturamento empresarial, são informadas e confirmadas na proposta comercial.',
  },
  {
    q: 'Como devo enviar o logotipo da minha empresa?',
    a: 'Você pode enviar pelo WhatsApp em arquivo vetorizado (PDF, AI, CDR ou EPS) ou imagem em alta resolução (PNG sem fundo) para montarmos a visualização antes da produção.',
  },
  {
    q: 'Qual o horário de atendimento comercial?',
    a: 'Atendemos de segunda a sexta-feira, das 9h às 20h, pelo WhatsApp (47) 9706-5134 e pelo e-mail jotivendas@gmail.com.',
  },
];
