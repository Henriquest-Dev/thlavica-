import { describe, expect, it } from 'vitest'
import { cleanFicha, fichaFor, fichaOf } from './fichas'
import { products } from './products'
import { draftFields, draftFromProduct, fichaFromDraft, fichaToDraft } from '../lib/catalogEdit'
import { existsSync } from 'node:fs'

describe('fichas técnicas por série', () => {
  it('cada bomba vendida tem a ficha da sua série, com curvas que existem', () => {
    const ids = ['dongyin-3sdm2-8', 'dongyin-3sdm3-21', 'parte-hidraulica-4sd2-9', 'parte-hidraulica-4sd6-20', 'parte-hidraulica-4sd16-9', 'parte-hidraulica-4sp15-26', 'dongyin-pkm60-dsk1']
    for (const id of ids) {
      expect(products.some((p) => p.id === id), id).toBe(true)
      const f = fichaOf({ id })!
      expect(f.condicoes?.length, id).toBeGreaterThan(0)
      expect(f.curvas?.length, id).toBeGreaterThan(0)
      for (const c of f.curvas!) expect(existsSync(`public/${c.src}`), c.src).toBe(true)
    }
    expect(fichaOf({ id: 'parte-hidraulica-4sd6-20' })!.curvas![0].src).toBe('img/curvas/4sd6.webp')
    expect(fichaOf({ id: 'motor-150220m' })?.curvas).toBeUndefined()
    expect(fichaOf({ id: 'astronergy-astron7-625w' })).toBeUndefined()
  })

  it('todas as partes hidráulicas 4SD têm curva', () => {
    for (const p of products.filter((x) => x.id.startsWith('parte-hidraulica-'))) {
      const f = fichaOf(p)
      expect(f?.curvas?.length, p.id).toBeGreaterThan(0)
      for (const c of f!.curvas!) expect(existsSync(`public/${c.src}`), c.src).toBe(true)
    }
  })

  it('a ficha editada no painel ganha à da série; mal formada é ignorada', () => {
    expect(fichaFor({ id: 'parte-hidraulica-4sd6-20', ficha: { descricao: 'Outra' } })?.descricao).toBe('Outra')
    expect(fichaFor({ id: 'parte-hidraulica-4sd6-20', ficha: {} })?.descricao).toMatch(/4SD6/)
    expect(cleanFicha({ curvas: [{ src: 'javascript:alert(1)' }], condicoes: ['ok', 3] })).toEqual({ condicoes: ['ok'] })
    expect(cleanFicha('lixo')).toBeUndefined()
  })

  it('o texto do editor vai e volta sem perder nada', () => {
    const f = fichaOf({ id: 'parte-hidraulica-4sp15-26' })!
    expect(fichaFromDraft(fichaToDraft(f))).toEqual(f)
  })

  it('não grava a ficha se não mudou (fica a da série)', () => {
    const p = products.find((x) => x.id === 'parte-hidraulica-4sd6-20')!
    const d = draftFromProduct(p)
    expect(draftFields(d).ficha).toBeUndefined()
    d.ficha.condicoes += '\nNova condição'
    expect(draftFields(d).ficha?.condicoes).toContain('Nova condição')
  })
})
