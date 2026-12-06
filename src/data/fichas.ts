/**
 * Fichas técnicas completas, organizadas como nas páginas da DONGYIN (parceira da Tlhavika):
 * Descrição do produto · Condições de funcionamento · Características (com materiais) ·
 * Opcional por encomenda · Curva de desempenho.
 * Fontes: www.doyin.com (séries 3SD, 4SD, 4SP e QB) e o catálogo DONGYIN 2026 enviado pela Tlhavika.
 * As curvas estão em /public/img/curvas.
 */

export interface Ficha {
  /** Texto de apresentação. */
  descricao?: string
  /** Para que serve (lista). */
  aplicacoes?: string[]
  condicoes?: string[]
  caracteristicas?: string[]
  /** Componentes e materiais (tabela). */
  materiais?: { parte: string; material: string }[]
  /** Opcional, por encomenda. */
  opcional?: string[]
  /** Curvas de desempenho e tabelas (endereços de imagens). */
  curvas?: { src: string; alt?: string }[]
  /** Nota por baixo das curvas. */
  notaCurvas?: string
}

export const FICHA_KEYS = ['descricao', 'aplicacoes', 'condicoes', 'caracteristicas', 'materiais', 'opcional', 'curvas'] as const

const APLIC_FURO = [
  'Abastecimento de água de furos, poços e reservatórios',
  'Uso doméstico, civil e industrial',
  'Rega de jardins, machambas e agricultura',
  'Encher depósitos elevados e cisternas',
]

const NOTA_CURVA = 'H = altura manométrica total (m) · Q = caudal (L/min e m³/h) · Eta = rendimento (%). Curvas a 50 Hz, cerca de 2850 rotações por minuto, tolerância segundo a norma ISO 9906.'

const MAT_FURO_PLASTICO = [
  { parte: 'Corpo exterior da bomba', material: 'Aço inoxidável AISI 304' },
  { parte: 'Corpo de saída', material: 'Latão ASTM C85500 ou aço inox AISI 304' },
  { parte: 'Lanterna de aspiração', material: 'Latão ASTM C85500 ou aço inox AISI 304' },
  { parte: 'Difusor', material: 'Plástico PC (policarbonato)' },
  { parte: 'Impulsor', material: 'Plástico POM (poliacetal)' },
  { parte: 'Veio', material: 'Aço inoxidável AISI 304' },
  { parte: 'Acoplamento do veio', material: 'Aço inoxidável AISI 304' },
  { parte: 'Anel de desgaste', material: 'Aço inoxidável AISI 304' },
  { parte: 'Corpo exterior do motor', material: 'Aço inoxidável AISI 304' },
  { parte: 'Tampa superior do motor', material: 'Latão ASTM C85500, aço inox AISI 420 ou ferro fundido' },
  { parte: 'Suporte inferior', material: 'Aço inoxidável AISI 304' },
  { parte: 'Vedante mecânico', material: 'Especial para furos (grafite-cerâmica)' },
  { parte: 'Veio do motor', material: 'Aço inox AISI 304 / ASTM 5140' },
  { parte: 'Óleo do vedante', material: 'Óleo próprio para máquinas alimentares e farmacêuticas' },
]

const FICHA_3SD = (n: 2 | 3): Ficha => ({
  descricao: `Electrobomba submersível de 3 polegadas da série DONGYIN 3SD${n}, para furos estreitos a partir de 3" (80 mm). Vem completa: bomba, motor monofásico, control box e cabo, pronta a instalar.`,
  aplicacoes: APLIC_FURO,
  condicoes: ['Temperatura da água até +35 °C', 'Areia na água: no máximo 0,25 %', 'Diâmetro mínimo do furo: 3" (80 mm)', 'Instalação na vertical, sempre mergulhada na água'],
  caracteristicas: [
    'Motor rebobinável (pode ser reparado)',
    'Monofásico 220–240 V / 50 Hz (trifásico 380–415 V / 50 Hz por encomenda)',
    'Arranque com control box de arranque ou control box digital automática',
    'Bomba com corpo resistente à pressão',
    'Curvas de desempenho com tolerância segundo a norma ISO 9906',
  ],
  materiais: MAT_FURO_PLASTICO,
  opcional: ['Tampa superior em latão ou aço inox 304', 'Corpo de saída e aspiração em aço inox 304', 'Outras tensões ou frequência de 60 Hz', 'Motor monofásico com condensador incorporado'],
  curvas: [
    { src: `img/curvas/3sd${n}-curva.webp`, alt: `Curva de desempenho da série 3SD${n}` },
    { src: `img/curvas/3sd${n}-tabela.webp`, alt: `Tabela de desempenho da série 3SD${n} (50 Hz)` },
  ],
  notaCurvas: `${NOTA_CURVA} Nas tabelas, “3S□M” é a versão monofásica.`,
})

const FICHA_4SD = (n: number): Ficha => ({
  descricao: `Parte hidráulica (corpo da bomba, sem motor) da série DONGYIN 4SD${n}, para furos a partir de 4" (100 mm). Monta-se num motor submersível de 4" com a mesma potência e com ligação NEMA. Os impulsores e difusores são em plástico técnico, leves e resistentes ao desgaste.`,
  aplicacoes: APLIC_FURO,
  condicoes: ['Temperatura da água até +35 °C', 'Areia na água: no máximo 0,25 %', 'Diâmetro mínimo do furo: 4" (100 mm)', 'Instalação na vertical, a pelo menos 5 m do fundo do furo'],
  caracteristicas: [
    'Encaixe normalizado NEMA de 4": serve nos motores de 4" DONGYIN e de outras marcas',
    'Funciona com motor monofásico 220–240 V / 50 Hz ou trifásico 380–415 V / 50 Hz',
    'Arranque com control box de arranque ou control box digital automática',
    'Bomba com corpo resistente à pressão',
    'Curvas de desempenho com tolerância segundo a norma ISO 9906',
  ],
  materiais: MAT_FURO_PLASTICO,
  opcional: ['Tampa superior em latão ou aço inox 304', 'Corpo de saída e aspiração em aço inox 304', 'Outras tensões ou frequência de 60 Hz', 'Motor monofásico com condensador incorporado'],
  curvas:
    n === 2
      ? [
          { src: 'img/curvas/4sd2-curva.webp', alt: 'Curva de desempenho da série 4SD2' },
          { src: 'img/curvas/4sd2-tabela.webp', alt: 'Tabela de desempenho da série 4SD2 (50 Hz)' },
        ]
      : [{ src: `img/curvas/4sd${n}.webp`, alt: `Curva e tabela de desempenho da série 4SD${n}` }],
  notaCurvas: `${NOTA_CURVA} Nas tabelas, “4S□” vale para as séries 4SD, 4SE, 4SS e 4SA; “M” é a versão monofásica.`,
})

const FICHA_4SP15: Ficha = {
  descricao:
    'Parte hidráulica (sem motor) da série DONGYIN 4SP15, toda em aço inoxidável, para grandes caudais (até 18 m³/h) em furos a partir de 4" (100 mm). Própria para rega, abastecimento de bairros, quintas e indústria. Monta-se num motor de 4" trifásico com ligação NEMA.',
  aplicacoes: APLIC_FURO,
  condicoes: ['Temperatura da água até +50 °C', 'Areia na água: no máximo 0,25 %', 'Diâmetro mínimo do furo: 4" (100 mm)', 'Instalação na vertical, a pelo menos 5 m do fundo do furo'],
  caracteristicas: [
    'Impulsores e difusores em aço inoxidável AISI 304',
    'Encaixe normalizado NEMA de 4"',
    'Funciona com motor trifásico 380–415 V / 50 Hz (ou monofásico 220–240 V nas versões mais pequenas)',
    'Arranque com control box de arranque ou control box digital automática',
    'Curvas de desempenho com tolerância segundo a norma ISO 9906',
  ],
  materiais: [
    { parte: 'Corpo de saída', material: 'Aço inoxidável AISI 304' },
    { parte: 'Lanterna de aspiração', material: 'Aço inoxidável AISI 304' },
    { parte: 'Difusor', material: 'Aço inoxidável AISI 304' },
    { parte: 'Impulsor', material: 'Aço inoxidável AISI 304' },
    { parte: 'Veio', material: 'Aço inoxidável AISI 304' },
    { parte: 'Acoplamento do veio', material: 'Aço inoxidável AISI 304' },
    { parte: 'Anel de desgaste', material: 'Borracha' },
    { parte: 'Corpo exterior do motor', material: 'Aço inoxidável AISI 304' },
    { parte: 'Tampa superior do motor', material: 'Latão ASTM C85500, aço inox AISI 420 ou ferro fundido' },
    { parte: 'Suporte inferior', material: 'Aço inoxidável AISI 304' },
    { parte: 'Vedante mecânico', material: 'Especial para furos (grafite-cerâmica)' },
    { parte: 'Óleo do vedante', material: 'Óleo próprio para máquinas alimentares e farmacêuticas' },
  ],
  opcional: ['Tampa superior em latão ou aço inox 304', 'Outras tensões ou frequência de 60 Hz', 'Motor monofásico com condensador incorporado'],
  curvas: [
    { src: 'img/curvas/4sp15-curva.webp', alt: 'Curva de desempenho da série 4SP15' },
    { src: 'img/curvas/4sp15-tabela.webp', alt: 'Tabela de desempenho da série 4SP15 (50 Hz)' },
  ],
  notaCurvas: `${NOTA_CURVA} “4SPM” é a versão monofásica.`,
}

const FICHA_MOTOR: Ficha = {
  descricao:
    'Motor submersível DONGYIN de 4 polegadas, para montar com uma parte hidráulica de 4" (séries 4SD ou 4SP) da mesma potência. Fica no fundo do furo, por baixo da bomba, e é arrefecido pela própria água.',
  aplicacoes: ['Montar uma bomba de furo completa com uma parte hidráulica de 4"', 'Substituir o motor de uma bomba de 4" avariada'],
  condicoes: ['Temperatura da água até +35 °C', 'Diâmetro mínimo do furo: 4" (100 mm)', 'Instalação na vertical, sempre mergulhado na água', 'Monofásico (220 V): liga através de control box com condensador; trifásico (380 V): liga a quadro de arranque com proteção'],
  caracteristicas: ['Encaixe normalizado NEMA de 4"', 'Proteção IP68 (feito para trabalhar debaixo de água)', 'Corpo exterior em aço inoxidável', 'Motor rebobinável (pode ser reparado)'],
  opcional: ['Outras tensões ou frequência de 60 Hz', 'Motor monofásico com condensador incorporado'],
}

const FICHA_QB: Ficha = {
  descricao:
    'Bomba periférica de superfície com controlador automático de pressão: liga e desliga sozinha quando se abre e fecha a torneira. Dá pressão à água da casa a partir de um depósito ou da rede.',
  aplicacoes: ['Aumentar a pressão da água nas torneiras e chuveiros', 'Encher depósitos e tirar água de cisternas', 'Rega de jardins', 'Encher piscinas'],
  condicoes: ['Temperatura da água até +40 °C', 'Areia na água: no máximo 0,25 %', 'Altura máxima de aspiração: 8 m', 'Só para água limpa'],
  caracteristicas: ['Motor rebobinável', 'Monofásico 220–240 V / 50 Hz', 'Impulsor em latão', 'Controlador automático de pressão incluído (o “KIT”)', 'Curvas de desempenho com tolerância segundo a norma ISO 9906'],
  opcional: ['Outras tensões ou frequência de 60 Hz'],
  curvas: [
    { src: 'img/curvas/qb-curva.webp', alt: 'Curva de desempenho da série periférica QB' },
    { src: 'img/curvas/qb-tabela.webp', alt: 'Tabela de desempenho da série periférica QB (50 Hz)' },
  ],
  notaCurvas: `${NOTA_CURVA} Curva de referência da série periférica DONGYIN QB: a PKM60 corresponde à QB60 e a PKM80 à QB80.`,
}

const FICHA_SOLAR: Ficha = {
  descricao:
    'Bomba solar submersível DONGYIN: tira água do furo usando a energia dos painéis solares, sem gerador nem rede elétrica. Liga aos painéis através do controlador próprio, que ajusta a velocidade à luz do sol. As versões AD (híbridas) também funcionam com a rede ou um gerador.',
  aplicacoes: ['Abastecimento de casas e comunidades sem rede elétrica', 'Rega de machambas e hortas durante o dia', 'Bebedouros para gado', 'Encher depósitos elevados'],
  condicoes: ['Temperatura da água até +35 °C', 'Areia na água: no máximo 0,25 %', 'Instalação na vertical, sempre mergulhada na água', 'Painéis voltados a norte, sem sombras'],
  caracteristicas: [
    'Liga diretamente aos painéis solares (DC), através do controlador',
    'Versões AD: funcionam com painéis (DC) ou com a rede/gerador (AC)',
    'O controlador ajusta a velocidade da bomba à luz disponível',
  ],
}

/** Ficha de origem de um produto, pela série do modelo. */
export function fichaOf(p: { id: string }): Ficha | undefined {
  const id = p.id
  let m: RegExpMatchArray | null
  if ((m = id.match(/^dongyin-3sdm([23])-/))) return FICHA_3SD(Number(m[1]) as 2 | 3)
  if ((m = id.match(/^parte-hidraulica-4sd(\d+)-/))) return FICHA_4SD(Number(m[1]))
  if (id.startsWith('parte-hidraulica-4sp15')) return FICHA_4SP15
  if (id.startsWith('motor-')) return FICHA_MOTOR
  if (/^dongyin-pkm(60|80)/.test(id)) return FICHA_QB
  if (/^dongyin-[34]sds-/.test(id)) return FICHA_SOLAR
  return undefined
}

/** Só aceita o que está bem formado (as fichas editadas vêm do servidor). */
export function cleanFicha(v: unknown): Ficha | undefined {
  if (!v || typeof v !== 'object') return undefined
  const o = v as Record<string, unknown>
  const str = (x: unknown, max: number) => (typeof x === 'string' ? x.trim().slice(0, max) : '')
  const list = (x: unknown) => (Array.isArray(x) ? x.map((y) => str(y, 300)).filter(Boolean).slice(0, 30) : [])
  const f: Ficha = {}
  const d = str(o.descricao, 2000)
  if (d) f.descricao = d
  for (const k of ['aplicacoes', 'condicoes', 'caracteristicas', 'opcional'] as const) {
    const l = list(o[k])
    if (l.length) f[k] = l
  }
  if (Array.isArray(o.materiais)) {
    const mats = o.materiais
      .map((x) => ({ parte: str((x as Record<string, unknown>)?.parte, 80), material: str((x as Record<string, unknown>)?.material, 160) }))
      .filter((x) => x.parte && x.material)
      .slice(0, 30)
    if (mats.length) f.materiais = mats
  }
  if (Array.isArray(o.curvas)) {
    const cv = o.curvas
      .map((x) => ({ src: str((x as Record<string, unknown>)?.src, 600), alt: str((x as Record<string, unknown>)?.alt, 160) || undefined }))
      .filter((x) => x.src && !/^\s*javascript:/i.test(x.src))
      .slice(0, 6)
    if (cv.length) f.curvas = cv
  }
  const n = str(o.notaCurvas, 500)
  if (n) f.notaCurvas = n
  return Object.keys(f).length ? f : undefined
}

/** A ficha que o site mostra: a editada no painel, se existir; senão, a de origem da série. */
export const fichaFor = (p: { id: string; ficha?: unknown }): Ficha | undefined => cleanFicha(p.ficha) ?? fichaOf(p)
