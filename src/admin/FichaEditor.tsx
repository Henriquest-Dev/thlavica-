import { useRef, useState } from 'react'
import { MAX_CURVAS, type FichaDraft } from '../lib/catalogEdit'
import { saveImage } from '../lib/images'
import { asset } from '../lib/asset'
import { Ico } from '../components/Ico'
import { Field } from './ui'

const fileSrc = (u: string) => (/^(https?:|data:|blob:)/.test(u) ? u : asset(u))

/**
 * As cinco partes da ficha técnica, tal como aparecem na página do produto:
 * Descrição · Condições de funcionamento · Características (+ materiais) · Opcional · Curva de desempenho.
 * Cada lista escreve-se uma linha por item.
 */
export function FichaEditor({ value, onChange, fromSeries }: { value: FichaDraft; onChange: (v: FichaDraft) => void; fromSeries: boolean }) {
  const set = <K extends keyof FichaDraft>(k: K, v: FichaDraft[K]) => onChange({ ...value, [k]: v })
  const file = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const filled = [value.descricao, value.condicoes, value.caracteristicas, value.materiais, value.opcional].filter((x) => x.trim()).length + (value.curvas.length ? 1 : 0)

  const upload = async (files: File[]) => {
    const room = MAX_CURVAS - value.curvas.length
    if (room <= 0) return
    setBusy(true)
    setErr('')
    const add: { src: string }[] = []
    for (const f of files.slice(0, room)) {
      try {
        add.push({ src: await saveImage(f, { folder: 'curvas', max: 1600, quality: 0.9 }) })
      } catch (e) {
        setErr(e instanceof Error ? e.message : 'Não foi possível usar uma das imagens.')
      }
    }
    if (add.length) onChange({ ...value, curvas: [...value.curvas, ...add] })
    setBusy(false)
  }

  const area = (k: 'descricao' | 'aplicacoes' | 'condicoes' | 'caracteristicas' | 'materiais' | 'opcional', label: string, hint: string, rows: number, placeholder: string) => (
    <Field label={label} hint={hint} wide>
      <textarea rows={rows} value={value[k]} onChange={(e) => set(k, e.target.value)} placeholder={placeholder} />
    </Field>
  )

  return (
    <details className="fed" open={filled > 0}>
      <summary>
        <strong>Ficha técnica completa</strong>
        <span>{filled ? `${filled} de 6 partes preenchidas` : 'Descrição, condições, características, materiais, opcional e curvas'}</span>
      </summary>
      {fromSeries && <p className="fed__note">Já vem preenchida com a ficha da série DONGYIN. Só precisa de mudar se quiser outra coisa.</p>}
      <div className="grid2">
        {area('descricao', '1. Descrição do produto', 'Um parágrafo a apresentar o produto.', 3, 'Ex.: Bomba submersível de 4" para furos…')}
        {area('aplicacoes', 'Para que serve', 'Uma utilização por linha.', 3, 'Abastecimento de casas\nRega')}
        {area('condicoes', '2. Condições de funcionamento', 'Uma condição por linha.', 4, 'Temperatura da água até +35 °C\nAreia no máximo 0,25 %\nFuro mínimo 4"')}
        {area('caracteristicas', '3. Características', 'Uma por linha.', 4, 'Motor rebobinável\nMonofásico 220–240 V / 50 Hz')}
        {area('materiais', 'Componentes e materiais', 'Uma linha por componente, com dois pontos: “Componente: material”.', 5, 'Impulsor: Plástico POM\nVeio: Aço inox AISI 304')}
        {area('opcional', '4. Opcional, por encomenda', 'Uma opção por linha.', 3, 'Outras tensões ou 60 Hz')}
      </div>

      <div className="f">
        <span className="f__l">
          5. Curva de desempenho ({value.curvas.length} de {MAX_CURVAS})
        </span>
        <p className="muted small">Imagens da curva e da tabela de desempenho (do catálogo do fabricante). O cliente pode ampliá-las.</p>
        <ul className="gal gal--wide">
          {value.curvas.map((c, i) => (
            <li key={c.src + i}>
              <img src={fileSrc(c.src)} alt="" />
              <button type="button" aria-label={`Retirar curva ${i + 1}`} onClick={() => set('curvas', value.curvas.filter((_, j) => j !== i))}>
                <Ico name="fechar" size={12} />
              </button>
            </li>
          ))}
          {value.curvas.length < MAX_CURVAS && (
            <li>
              <button type="button" className="gal__add" disabled={busy} onClick={() => file.current?.click()}>
                <Ico name="mais" size={20} />
                <span>{busy ? 'A enviar…' : 'Adicionar'}</span>
              </button>
            </li>
          )}
        </ul>
        <input
          ref={file}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(e) => {
            const fs = Array.from(e.target.files ?? [])
            e.target.value = ''
            if (fs.length) void upload(fs)
          }}
        />
        {err && <p className="ferr">{err}</p>}
        <Field label="Nota por baixo das curvas (opcional)" wide>
          <input value={value.notaCurvas} onChange={(e) => set('notaCurvas', e.target.value)} maxLength={500} />
        </Field>
      </div>
    </details>
  )
}
