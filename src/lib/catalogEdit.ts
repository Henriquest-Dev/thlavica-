import type { CategoryId } from '../data/site'
import type { CatalogOverride, CustomProduct } from '../data/admin'
import { updateStored, uid } from './store'
import { cleanOptions } from './variants'
import { cleanKit } from './kits'
import { useCatalog, type CatalogProduct } from './catalog'
import { cleanFicha, fichaFor, fichaOf, type Ficha } from '../data/fichas'

/**
 * Edição do catálogo no painel.
 * Interface: `useCatalogEditor()` devolve a lista completa e cinco ações.
 * Quem chama não sabe se um produto é de origem (guarda-se só a diferença,
 * em `catalog.overrides`) ou criado no painel (`catalog.custom`).
 */

export interface ProductDraft {
  id: string
  isNew: boolean
  custom: boolean
  name: string
  brand: string
  model: string
  category: CategoryId
  summary: string
  featured: boolean
  hidden: boolean
  /** Preço em MZN, como o utilizador o escreve (vazio = sem preço). */
  price: string
  /** Desconto em % (0 = sem desconto) e último dia dele. */
  discount: number
  discountUntil: string
  specs: { label: string; value: string }[]
  /** Um item por linha. */
  includes: string
  /** Fotografias extra (até 4). */
  gallery: string[]
  /** Escolhas do cliente (cor…): um grupo por linha. */
  options: { name: string; values: string[] }[]
  /** 'm' = vendido ao metro. */
  unit: '' | 'm'
  /** Kit: produtos incluídos e quantidades (vazio = produto normal). */
  kit: { id: string; qtd: number }[]
  imgData?: string
  /** Recorte de origem (só leitura, para pré-visualizar). */
  img: string
  /** Ficha técnica completa, como texto (uma linha por item). */
  ficha: FichaDraft
}

export interface FichaDraft {
  descricao: string
  aplicacoes: string
  condicoes: string
  caracteristicas: string
  /** "Componente: material", uma por linha. */
  materiais: string
  opcional: string
  curvas: { src: string; alt?: string }[]
  notaCurvas: string
}

export const MAX_CURVAS = 6

const lines = (t: string) => t.split('\n').map((x) => x.trim()).filter(Boolean)

export function fichaToDraft(f?: Ficha): FichaDraft {
  return {
    descricao: f?.descricao ?? '',
    aplicacoes: (f?.aplicacoes ?? []).join('\n'),
    condicoes: (f?.condicoes ?? []).join('\n'),
    caracteristicas: (f?.caracteristicas ?? []).join('\n'),
    materiais: (f?.materiais ?? []).map((m) => `${m.parte}: ${m.material}`).join('\n'),
    opcional: (f?.opcional ?? []).join('\n'),
    curvas: (f?.curvas ?? []).map((c) => ({ ...c })),
    notaCurvas: f?.notaCurvas ?? '',
  }
}

export function fichaFromDraft(d: FichaDraft): Ficha | undefined {
  return cleanFicha({
    descricao: d.descricao,
    aplicacoes: lines(d.aplicacoes),
    condicoes: lines(d.condicoes),
    caracteristicas: lines(d.caracteristicas),
    materiais: lines(d.materiais).map((l) => {
      const i = l.indexOf(':')
      return i > 0 ? { parte: l.slice(0, i).trim(), material: l.slice(i + 1).trim() } : { parte: l, material: '' }
    }),
    opcional: lines(d.opcional),
    curvas: d.curvas.slice(0, MAX_CURVAS),
    notaCurvas: d.notaCurvas,
  })
}

export const MAX_GALLERY = 8

const NO_CUSTOM: CustomProduct[] = []
const NO_OVER: Record<string, CatalogOverride> = {}

export const blankDraft = (): ProductDraft => ({
  id: 'c-' + uid(),
  isNew: true,
  custom: true,
  name: '',
  brand: '',
  model: '',
  category: 'paineis',
  summary: '',
  featured: false,
  hidden: false,
  price: '',
  discount: 0,
  discountUntil: '',
  specs: [{ label: 'Potência', value: '' }],
  includes: '',
  gallery: [],
  options: [],
  kit: [],
  unit: '',
  img: '',
  ficha: fichaToDraft(),
})

export const draftFromProduct = (p: CatalogProduct): ProductDraft => ({
  id: p.id,
  isNew: false,
  custom: Boolean(p.custom),
  name: p.name,
  brand: p.brand ?? '',
  model: p.model ?? '',
  category: p.category,
  summary: p.summary,
  featured: Boolean(p.featured),
  hidden: Boolean(p.hidden),
  price: p.price ? String(p.price) : '',
  discount: p.discount ?? 0,
  discountUntil: p.discountUntil ?? '',
  specs: p.specs.length ? p.specs.map((s) => ({ ...s })) : [{ label: '', value: '' }],
  includes: (p.includes ?? []).join('\n'),
  gallery: [...(p.gallery ?? [])],
  options: (p.options ?? []).map((g) => ({ name: g.name, values: [...g.values] })),
  kit: (p.kit ?? []).map((k) => ({ ...k })),
  unit: p.unit === 'm' ? 'm' : '',
  imgData: p.imgData,
  img: p.img,
  ficha: fichaToDraft(fichaFor(p)),
})

/** Campos limpos (aparados, sem especificações vazias) prontos a gravar. */
export function draftFields(d: ProductDraft) {
  const includes = d.includes.split('\n').map((x) => x.trim()).filter(Boolean)
  return {
    name: d.name.trim(),
    brand: d.brand.trim() || undefined,
    model: d.model.trim() || undefined,
    category: d.category,
    summary: d.summary.trim(),
    specs: d.specs.filter((s) => s.label.trim() && s.value.trim()).map((s) => ({ label: s.label.trim(), value: s.value.trim() })),
    includes: includes.length ? includes : undefined,
    gallery: d.gallery.filter(Boolean).slice(0, MAX_GALLERY).length ? d.gallery.filter(Boolean).slice(0, MAX_GALLERY) : undefined,
    options: cleanOptions(d.options).length ? cleanOptions(d.options) : undefined,
    kit: cleanKit(d.kit, d.id).length ? cleanKit(d.kit, d.id) : undefined,
    unit: d.unit === 'm' ? ('m' as const) : undefined,
    featured: d.featured,
    hidden: d.hidden,
    imgData: d.imgData,
    // só se guarda a ficha se for diferente da ficha de origem da série
    ficha: sameFicha(fichaFromDraft(d.ficha), fichaOf({ id: d.id })) ? undefined : fichaFromDraft(d.ficha),
    ...priceFields(d),
  }
}

const sameFicha = (a?: Ficha, b?: Ficha) => JSON.stringify(cleanFicha(a) ?? null) === JSON.stringify(cleanFicha(b) ?? null)

/** Preço e desconto limpos: aceita "15 500,50" ou "15500.5"; sem preço válido não grava nada. */
export function parsePrice(text: string): number | undefined {
  const t = text.replace(/\s/g, '').replace(/MZN|MT/gi, '')
  const n = Number(t.includes(',') ? t.replace(/\./g, '').replace(',', '.') : t)
  return Number.isFinite(n) && n > 0 ? Math.round(n * 100) / 100 : undefined
}

function priceFields(d: Pick<ProductDraft, 'price' | 'discount' | 'discountUntil'>) {
  const discount = Math.round(d.discount) >= 1 ? Math.min(90, Math.round(d.discount)) : undefined
  return {
    price: parsePrice(d.price),
    discount,
    discountUntil: discount && d.discountUntil ? d.discountUntil : undefined,
  }
}

export function useCatalogEditor() {
  const all = useCatalog(true)

  const setCustom = (fn: (l: CustomProduct[]) => CustomProduct[]) => updateStored('catalog.custom', NO_CUSTOM, fn)
  const setOver = (fn: (o: Record<string, CatalogOverride>) => Record<string, CatalogOverride>) => updateStored('catalog.overrides', NO_OVER, fn)

  return {
    all,
    /** Grava um rascunho; devolve false se a memória do navegador estiver cheia. */
    save(d: ProductDraft): boolean {
      const f = draftFields(d)
      if (d.custom) {
        const prod: CustomProduct = { ...f, id: d.id, img: d.img, source: 0, custom: true }
        return setCustom((l) => (l.some((x) => x.id === d.id) ? l.map((x) => (x.id === d.id ? prod : x)) : [prod, ...l]))
      }
      // num produto de origem só se guarda a diferença; "vazio" tem de ser escrito (um campo em falta repunha o valor de origem)
      const edit = { ...f, price: f.price ?? 0, discount: f.discount ?? 0, discountUntil: f.discountUntil ?? '', includes: f.includes ?? [], gallery: f.gallery ?? [], options: f.options ?? [], kit: f.kit ?? [], ficha: f.ficha ?? {}, unit: f.unit ?? ('' as const), brand: f.brand ?? '', model: f.model ?? '' }
      return setOver((o) => ({ ...o, [d.id]: edit }))
    },
    /** Muda só o preço (edição rápida na lista). Texto vazio tira o preço. */
    setPrice(p: CatalogProduct, text: string): boolean {
      const price = parsePrice(text)
      if (p.custom) return setCustom((l) => l.map((x) => (x.id === p.id ? { ...x, price } : x)))
      return setOver((o) => ({ ...o, [p.id]: { ...o[p.id], price: price ?? 0 } }))
    },
    /** Põe o produto noutra categoria. */
    setCategory(p: CatalogProduct, category: CategoryId): boolean {
      if (p.custom) return setCustom((l) => l.map((x) => (x.id === p.id ? { ...x, category } : x)))
      return setOver((o) => ({ ...o, [p.id]: { ...o[p.id], category } }))
    },
    toggleHidden(p: CatalogProduct) {
      if (p.custom) setCustom((l) => l.map((x) => (x.id === p.id ? { ...x, hidden: !x.hidden } : x)))
      else setOver((o) => ({ ...o, [p.id]: { ...o[p.id], hidden: !p.hidden } }))
    },
    /** Só produtos criados no painel se eliminam. */
    remove(p: CatalogProduct) {
      if (p.custom) setCustom((l) => l.filter((x) => x.id !== p.id))
    },
    /** Repõe um produto de origem tal como estava. */
    reset(p: CatalogProduct) {
      setOver((o) => {
        const { [p.id]: _drop, ...rest } = o
        void _drop
        return rest
      })
    },
    /** Cria uma cópia oculta, para editar sem mexer no original. */
    duplicate(p: CatalogProduct) {
      const copy: CustomProduct = { ...p, id: 'c-' + uid(), name: `${p.name} (cópia)`, custom: true, hidden: true, source: 0 }
      delete (copy as Partial<CatalogProduct>).edited
      setCustom((l) => [copy, ...l])
    },
  }
}
