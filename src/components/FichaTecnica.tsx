import { useState, type ReactNode } from 'react'
import type { Ficha } from '../data/fichas'
import { asset } from '../lib/asset'
import { Ico } from './Ico'
import { ImageZoom } from './ImageZoom'

const fileSrc = (u: string) => (/^(https?:|data:|blob:)/.test(u) ? u : asset(u))

type Sec = { id: string; title: string; body: ReactNode }

/**
 * Ficha técnica em secções que abrem e fecham (como nas páginas da DONGYIN), com as cores da Tlhavika:
 * Descrição do produto · Condições de funcionamento · Características · Opcional por encomenda · Curva de desempenho.
 * Só aparecem as secções que têm conteúdo. A primeira começa aberta.
 */
export function FichaTecnica({
  ficha,
  specs,
  includes,
  name,
}: {
  ficha?: Ficha
  specs: { label: string; value: string }[]
  includes?: string[]
  name: string
}) {
  const [zoom, setZoom] = useState<number | null>(null)
  const f = ficha ?? {}
  const curvas = (f.curvas ?? []).map((c, i) => ({ src: fileSrc(c.src), alt: c.alt || `${name}: curva ${i + 1}` }))

  const list = (items?: string[]) =>
    items && items.length > 0 ? (
      <ul className="fct__list">
        {items.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    ) : null

  const secs: Sec[] = []

  const descBody = (
    <>
      {f.descricao && <p className="fct__lead">{f.descricao}</p>}
      {f.aplicacoes && f.aplicacoes.length > 0 && (
        <>
          <h3 className="fct__h">Para que serve</h3>
          {list(f.aplicacoes)}
        </>
      )}
      {specs.length > 0 && (
        <>
          <h3 className="fct__h">Dados técnicos deste modelo</h3>
          <dl className="specs fct__specs">
            {specs.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </>
      )}
      {includes && includes.length > 0 && (
        <>
          <h3 className="fct__h">Inclui</h3>
          <ul className="incl">
            {includes.map((x) => (
              <li key={x}>
                <Ico name="visto" size={16} /> {x}
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  )
  if (f.descricao || f.aplicacoes?.length || specs.length || includes?.length) secs.push({ id: 'descricao', title: 'Descrição do produto', body: descBody })

  if (f.condicoes?.length) secs.push({ id: 'condicoes', title: 'Condições de funcionamento', body: list(f.condicoes) })

  if (f.caracteristicas?.length || f.materiais?.length)
    secs.push({
      id: 'caracteristicas',
      title: 'Características',
      body: (
        <>
          {list(f.caracteristicas)}
          {f.materiais && f.materiais.length > 0 && (
            <div className="fct__tablewrap">
              <table className="fct__table">
                <thead>
                  <tr>
                    <th scope="col">Componente</th>
                    <th scope="col">Material</th>
                  </tr>
                </thead>
                <tbody>
                  {f.materiais.map((m) => (
                    <tr key={m.parte}>
                      <th scope="row">{m.parte}</th>
                      <td>{m.material}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      ),
    })

  if (f.opcional?.length) secs.push({ id: 'opcional', title: 'Opcional, por encomenda', body: list(f.opcional) })

  if (curvas.length)
    secs.push({
      id: 'curva',
      title: 'Curva de desempenho',
      body: (
        <>
          <div className="fct__curves">
            {curvas.map((c, i) => (
              <button key={c.src} type="button" className="fct__curve" onClick={() => setZoom(i)} aria-label={`Ampliar: ${c.alt}`}>
                <img src={c.src} alt={c.alt} loading="lazy" decoding="async" />
                <span className="fct__zoomtag" aria-hidden="true">
                  <Ico name="pesquisa" size={14} /> Ampliar
                </span>
              </button>
            ))}
          </div>
          {f.notaCurvas && <p className="fct__note">{f.notaCurvas}</p>}
        </>
      ),
    })

  const [open, setOpen] = useState<string[]>(() => (secs[0] ? [secs[0].id] : []))
  if (!secs.length) return null
  const toggle = (id: string) => setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]))

  return (
    <section className="fct" aria-labelledby="ft-t">
      <div className="fct__top">
        <h2 id="ft-t" className="h3">
          Ficha técnica
        </h2>
        {secs.length > 1 && (
          <button type="button" className="fct__all" onClick={() => setOpen(open.length === secs.length ? [] : secs.map((s) => s.id))}>
            {open.length === secs.length ? 'Fechar tudo' : 'Abrir tudo'}
          </button>
        )}
      </div>
      {secs.map((s) => {
        const on = open.includes(s.id)
        return (
          <div key={s.id} className={`fct__sec${on ? ' is-open' : ''}`}>
            <h3 className="fct__ht">
              <button type="button" className="fct__head" aria-expanded={on} aria-controls={`ft-${s.id}`} onClick={() => toggle(s.id)}>
                <span>{s.title}</span>
                <span className="fct__chev" aria-hidden="true">
                  <Ico name="baixo" size={18} />
                </span>
              </button>
            </h3>
            <div id={`ft-${s.id}`} className="fct__body" hidden={!on}>
              {s.body}
            </div>
          </div>
        )
      })}
      {zoom !== null && <ImageZoom images={curvas} start={zoom} onClose={() => setZoom(null)} />}
    </section>
  )
}
