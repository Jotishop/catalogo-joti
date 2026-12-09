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
}

export const COLOR_STUDIO_PHOTOS: Record<string, string> = {};

export const CATALOG_COLORS: ColorItem[] = [
  { id: '01', code: '01', name: 'Branco', hex: '#FFFFFF', textColor: 'dark', isDark: false },
  { id: '02', code: '02', name: 'Preto', hex: '#18181B', textColor: 'light', isDark: true },
  { id: '03', code: '03', name: 'Vermelho', hex: '#DC2626', textColor: 'light', isDark: true },
  { id: '04', code: '04', name: 'Cinza', hex: '#CBD5E1', textColor: 'dark', isDark: false },
  { id: '05', code: '05', name: 'Rosa Pink', hex: '#DB2777', textColor: 'light', isDark: true },
  { id: '06', code: '06', name: 'Rosa Bebê', hex: '#FBCFE8', textColor: 'dark', isDark: false },
  { id: '08', code: '08', name: 'Amarelo Canário', hex: '#FACC15', textColor: 'dark', isDark: false },
  { id: '09', code: '09', name: 'Amarelo Bebê', hex: '#FEF08A', textColor: 'dark', isDark: false },
  { id: '10', code: '10', name: 'Bege', hex: '#D6C7A9', textColor: 'dark', isDark: false },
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
  { id: '24', code: '24', name: 'Uva', hex: '#7E22CE', textColor: 'light', isDark: true },
];

export function slugifyColorName(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');
}

export function getColorImagePath(fabric: FabricId, color: ColorItem): string {
  return `/images/cores/${fabric}/${color.code}-${slugifyColorName(color.name)}.webp`;
}

export interface PrintModelSpec {
  id: ModelId;
  codeLabel: string;
  name: string;
  shortName: string;
  frontSpec: string;
  backSpec: string;
  summary: string;
  recommendedFor: string;
  frontImagePath: string;
  backImagePath: string;
}

export const PRINT_MODELS: PrintModelSpec[] = [
  {
    id: 'm1',
    codeLabel: 'Modelo 1',
    name: 'Modelo 1 — Só Peito',
    shortName: 'Só Peito (10 × 10 cm)',
    frontSpec: 'Logo no peito esquerdo com referência de 10 × 10 cm.',
    backSpec: 'Costas totalmente lisas, sem aplicação traseira.',
    summary:
      'Apresentação frontal discreta e alinhada, mantendo as costas completamente lisas.',
    recommendedFor: 'Portaria, recepção, liderança, supervisão e atendimento.',
    frontImagePath: '/images/modelos/modelo-1/frente.webp',
    backImagePath: '/images/modelos/modelo-1/costas-lisa.webp',
  },
  {
    id: 'm2',
    codeLabel: 'Modelo 2',
    name: 'Modelo 2 — Peito e Costas',
    shortName: 'Peito (10 × 10 cm) + Costas (25 × 17 cm)',
    frontSpec: 'Logo no peito esquerdo com referência de 10 × 10 cm.',
    backSpec: 'Estampa centralizada nas costas com referência de 25 × 17 cm.',
    summary:
      'Identificação frontal no peito combinada com marca ampla nas costas para visibilidade à distância.',
    recommendedFor: 'Limpeza, facilities, logística, transportadoras e indústrias.',
    frontImagePath: '/images/modelos/modelo-2/frente.webp',
    backImagePath: '/images/modelos/modelo-2/costas.webp',
  },
];

export interface FabricSpec {
  id: FabricId;
  name: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  recommendedSegments: string;
  imagePath: string;
}

export const FABRICS: FabricSpec[] = [
  {
    id: 'poliester',
    name: 'Poliéster',
    subtitle: 'Praticidade operacional e secagem rápida',
    summary:
      'Malha leve indicada para rotinas com lavagens frequentes, movimentação constante e necessidade de secagem ágil entre turnos.',
    highlights: [
      'Secagem rápida após a lavagem diária.',
      'Menor propensão a amassar no uso contínuo.',
      'Boa estabilidade dimensional após lavagens.',
    ],
    recommendedSegments: 'Limpeza, facilities, logística, pátio e chão de fábrica.',
    imagePath: '/images/tecidos/poliester.webp',
  },
  {
    id: 'algodao',
    name: 'Algodão',
    subtitle: 'Fibra natural e conforto térmico',
    summary:
      'Malha macia e respirável indicada para jornadas prolongadas em ambientes internos, atendimento e funções de contato com o público.',
    highlights: [
      'Toque macio de fibra natural na pele.',
      'Conforto térmico em uso contínuo ao longo do expediente.',
      'Caimento alinhado para apresentação corporativa.',
    ],
    recommendedSegments: 'Portaria, recepção, liderança operacional e equipes administrativas.',
    imagePath: '/images/tecidos/algodao.webp',
  },
];

export interface PriceTier {
  min: number;
  max: number | null;
  label: string;
  unitPrice: number;
  isPopular?: boolean;
}

/**
 * Fonte única de preços preservada do catálogo atual sem alteração ou invenção de valores.
 * Condições complementares (diferenciação por modelo/tecido, eventual adicional XGG e lotes >= 500)
 * permanecem sujeitas à confirmação comercial no atendimento até validação formal.
 */
export const OFFICIAL_PRICING_TIERS: PriceTier[] = [
  { min: 5, max: 9, label: '5 a 9 peças', unitPrice: 49.00 },
  { min: 10, max: 19, label: '10 a 19 peças', unitPrice: 45.90 },
  { min: 20, max: 29, label: '20 a 29 peças', unitPrice: 42.90 },
  { min: 30, max: 49, label: '30 a 49 peças', unitPrice: 39.90 },
  { min: 50, max: 99, label: '50 a 99 peças', unitPrice: 37.90 },
  { min: 100, max: 199, label: '100 a 199 peças', unitPrice: 35.90, isPopular: true },
  { min: 200, max: 499, label: '200 a 499 peças', unitPrice: 33.90 },
];

export const PRICING_POLICY = {
  minimumReferenceQty: OFFICIAL_PRICING_TIERS[0].min,
  maxStandardTierQty: OFFICIAL_PRICING_TIERS[OFFICIAL_PRICING_TIERS.length - 1].max ?? 499,
  xggPendingNote:
    'Tamanho XGG pode possuir adicional específico a confirmar no orçamento comercial.',
  commercialValidationNote:
    'Valores de referência do catálogo atual (5 a 499 peças). Condições finais por modelo, tecido, lotes acima de 499 peças, frete e faturamento são confirmados no atendimento comercial.',
};

export function findPricingTier(quantity: number): PriceTier | null {
  if (quantity < PRICING_POLICY.minimumReferenceQty) return null;
  const exactMatch = OFFICIAL_PRICING_TIERS.find(
    (tier) => quantity >= tier.min && (tier.max === null || quantity <= tier.max)
  );
  if (exactMatch) return exactMatch;
  // Para volumes acima de 499 peças, usa a última faixa como referência mantendo aviso comercial de consulta especial
  return OFFICIAL_PRICING_TIERS[OFFICIAL_PRICING_TIERS.length - 1];
}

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

export interface SegmentItem {
  number: string;
  id: string;
  title: string;
  painAndContext: string;
  application: string;
  recommendedSetup: string;
  imagePath: string;
}

export const PRIORITY_SEGMENTS: SegmentItem[] = [
  {
    number: '01',
    id: 'limpeza',
    title: 'Limpeza e facilities',
    painAndContext:
      'Equipes terceirizadas e de conservação precisam de uniformes que suportem lavagens contínuas e facilitem a reposição rápida quando novos colaboradores são alocados em contratos.',
    application: 'Equipes de limpeza predial, conservação, zeladoria e facilities corporativos.',
    recommendedSetup: 'Indicação comum: Poliéster · Modelo 2 (Peito + Costas)',
    imagePath: '/images/segmentos/limpeza-facilities.webp',
  },
  {
    number: '02',
    id: 'seguranca',
    title: 'Segurança e portaria',
    painAndContext:
      'Postos de controle de acesso, portarias e vigilância exigem apresentação alinhada, visual padronizado por turno e rápida identificação do colaborador.',
    application: 'Porteiros, controladores de acesso, vigilantes e supervisão de postos.',
    recommendedSetup: 'Indicação comum: Algodão ou Poliéster · Modelo 1 ou Modelo 2',
    imagePath: '/images/segmentos/seguranca-portaria.webp',
  },
  {
    number: '03',
    id: 'logistica',
    title: 'Logística e transportadoras',
    painAndContext:
      'Em docas, armazéns e centros de distribuição, a identificação clara da equipe pelas costas e pelo peito agiliza a rotina operacional e transmite organização ao cliente final.',
    application: 'Motoristas, ajudantes, conferentes, operadores de estoque e expedição.',
    recommendedSetup: 'Indicação comum: Poliéster · Modelo 2 (Peito + Costas 25 × 17 cm)',
    imagePath: '/images/segmentos/logistica-transportes.webp',
  },
  {
    number: '04',
    id: 'industrias',
    title: 'Indústrias',
    painAndContext:
      'Setores fabris, manutenção e equipes administrativas vinculadas à planta precisam de grade completa do P ao XGG e padronização de cores consistente entre pedidos.',
    application: 'Produção, manutenção industrial, qualidade, almoxarifado e apoio operacional.',
    recommendedSetup: 'Indicação comum: Poliéster ou Algodão · Modelo 1 ou Modelo 2',
    imagePath: '/images/segmentos/industrias.webp',
  },
];

export const FAQS = [
  {
    q: 'Qual é o pedido mínimo para uniformes empresariais?',
    a: 'A tabela vigente no catálogo trabalha com referência a partir de 5 peças (faixa inicial de 5 a 9 unidades), permitindo mesclar tamanhos do P ao XGG. A confirmação final da quantidade mínima para combinações específicas é validada diretamente com nossa equipe comercial no orçamento.',
  },
  {
    q: 'Qual a diferença entre o Modelo 1 e o Modelo 2?',
    a: 'O Modelo 1 (Só Peito) aplica a logo no peito esquerdo na referência de 10 × 10 cm e mantém as costas totalmente lisas. O Modelo 2 (Peito e Costas) aplica a logo no peito esquerdo (10 × 10 cm) e adiciona estampa centralizada nas costas na referência de 25 × 17 cm.',
  },
  {
    q: 'Como escolher entre Poliéster e Algodão para minha equipe?',
    a: 'O Poliéster é indicado para rotinas operacionais com trocas e lavagens frequentes, pois seca rápido e amassa pouco (muito usado em limpeza, logística e pátio). O Algodão oferece toque natural e conforto térmico para portaria, recepção, liderança e equipes internas.',
  },
  {
    q: 'Como funciona a reposição quando minha empresa contrata novos funcionários?',
    a: 'Organizamos as informações de referência do pedido (modelo, tecido, cor e posicionamento da estampa) para facilitar novas solicitações da sua empresa sem precisar redefinir o padrão visual do zero.',
  },
  {
    q: 'Qual é o prazo médio de produção?',
    a: 'O prazo médio informado é de 5 dias de produção, sempre sujeito à confirmação conforme o volume do pedido, aprovação da arte e disponibilidade na fila no momento do fechamento.',
  },
  {
    q: 'A JOTI atende apenas Itajaí/SC ou envia para outras cidades?',
    a: 'Nossa base fica no bairro São Vicente, em Itajaí/SC, e realizamos atendimento e envio para empresas em todo o Brasil.',
  },
  {
    q: 'Os tamanhos seguem qual grade e podem variar na confecção?',
    a: 'Trabalhamos com grade adulta P, M, G, GG e XGG. Como toda confecção têxtil em malha, as peças podem apresentar variação técnica natural de até ±1,5 cm a 2,0 cm em relação às dimensões nominais da tabela.',
  },
  {
    q: 'O tamanho XGG possui algum valor adicional?',
    a: 'Eventuais adicionais para tamanho especial (como XGG) são confirmados diretamente pela equipe comercial no momento do fechamento do orçamento.',
  },
  {
    q: 'Posso misturar cores diferentes da cartela no mesmo pedido?',
    a: 'As 22 cores do catálogo estão disponíveis para composição do uniforme. A possibilidade de mesclar mais de uma cor dentro do mesmo lote mínimo é confirmada pela equipe comercial conforme o volume de cada cor.',
  },
  {
    q: 'Qual técnica de estamparia é utilizada nas camisetas?',
    a: 'A técnica de personalização mais adequada é orientada e confirmada no atendimento comercial de acordo com a arte da sua empresa, o tecido escolhido e as características do pedido.',
  },
  {
    q: 'Quais são as formas de pagamento, faturamento e emissão de Nota Fiscal?',
    a: 'As condições de pagamento, faturamento empresarial e emissão de documentos fiscais são informadas e confirmadas diretamente pela equipe comercial durante a proposta.',
  },
  {
    q: 'Como devo enviar a logo e como funciona o frete?',
    a: 'Você pode enviar a logo pelo WhatsApp em arquivo vetorizado (PDF, AI, CDR ou EPS) ou imagem em alta resolução (PNG sem fundo). O frete é calculado e informado no orçamento de acordo com o CEP de destino e o volume do pedido.',
  },
];
