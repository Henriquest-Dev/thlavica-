import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Ico } from '../components/Ico'
import { PageTitle, Panel } from './ui'

/**
 * Documentação do painel: todas as funcionalidades, explicadas passo a passo.
 * Pesquisa, filtro por área, botão que leva ao sítio certo do painel (ou do site)
 * e "Já experimentei", guardado neste aparelho, para a equipa ir aprendendo.
 */

type Area = 'cotacoes' | 'produtos' | 'categorias' | 'promocoes' | 'midia' | 'contactos' | 'conta' | 'site'

interface Guide {
  id: string
  area: Area
  title: string
  /** Para que serve, numa frase. */
  what: string
  steps: string[]
  tip?: string
  /** Página do painel onde se faz. */
  to?: string
  /** Página do site onde se vê o resultado. */
  site?: string
}

const AREAS: { id: Area; label: string; icon: string; text: string; to: string }[] = [
  { id: 'cotacoes', label: 'Cotações', icon: 'cotacao', text: 'Pedidos dos clientes e propostas em PDF', to: '/admin/cotacoes' },
  { id: 'produtos', label: 'Produtos', icon: 'caixa', text: 'Preços, fotografias, fichas técnicas e kits', to: '/admin/catalogo' },
  { id: 'categorias', label: 'Categorias', icon: 'lista', text: 'Grupos de produtos no site', to: '/admin/categorias' },
  { id: 'promocoes', label: 'Promoções e pop-ups', icon: 'etiqueta', text: 'Faixa, banner e janela que abre', to: '/admin/promocoes' },
  { id: 'midia', label: 'Mídia e carrossel', icon: 'video', text: 'Cartaz do início e carrosséis', to: '/admin/midia' },
  { id: 'contactos', label: 'Contactos', icon: 'telefone', text: 'Telefones, contas bancárias e avisos', to: '/admin/contactos' },
  { id: 'conta', label: 'Entrar e guardar', icon: 'olho', text: 'Acesso ao painel e onde ficam os dados', to: '/admin' },
  { id: 'site', label: 'O que o cliente vê', icon: 'pesquisa', text: 'Lista de cotação, zoom, formulário', to: '/' },
]

const GUIDES: Guide[] = [
  // ---------------------------------------------------------------- cotações
  {
    id: 'responder-pedido',
    area: 'cotacoes',
    title: 'Responder a um pedido de cotação',
    what: 'Quando um cliente pede cotação no site, o pedido aparece aqui e chega um e-mail de aviso.',
    steps: [
      'Abra Cotações. Os pedidos novos estão em “Novas”.',
      'Toque no pedido para ver o nome, o WhatsApp, o local e os produtos que o cliente escolheu.',
      'Toque em “Preparar a cotação”. Os produtos, quantidades, preços e descontos já vêm preenchidos.',
      'Ajuste o que for preciso: preço, quantidade, desconto de cada linha, IVA, validade, como o cliente paga e prazo de entrega.',
      'Toque em “Descarregar PDF” e envie-o ao cliente, ou use o botão WhatsApp para mandar o resumo.',
      'No fim, toque em “Marcar como enviada” para o pedido sair das novas.',
    ],
    tip: 'O PDF já traz o valor por extenso e os dados bancários da Tlhavika.',
    to: '/admin/cotacoes',
  },
  {
    id: 'cotacao-livre',
    area: 'cotacoes',
    title: 'Fazer uma cotação sem pedido do site',
    what: 'Para um cliente que ligou ou veio à loja.',
    steps: [
      'Abra Cotações e toque em “Nova cotação” (ou, no Resumo, em “Preparar uma cotação”).',
      'Escreva o nome, o telefone e o local do cliente.',
      'Em “+ Acrescentar produto…” escolha os produtos do catálogo, ou use “+ Linha livre” para escrever outra coisa (por exemplo, instalação).',
      'Confira os totais e descarregue o PDF.',
    ],
    to: '/admin/cotacoes?nova=1',
  },
  {
    id: 'dados-bancarios',
    area: 'cotacoes',
    title: 'Dados bancários na cotação',
    what: 'As contas da Tlhavika aparecem sozinhas no fim de cada PDF, lado a lado como na fatura (Titular, Banco, Conta, Nib, Swift).',
    steps: [
      'Não é preciso escrevê-las em cada cotação: já vêm preenchidas.',
      'Para mudar uma conta: Contactos → “Dados bancários da Tlhavika”.',
      'Mude o que for preciso (até 3 contas) e toque em “Guardar contactos”.',
      'As cotações seguintes já saem com as contas novas.',
    ],
    to: '/admin/contactos#dados-bancarios',
  },
  {
    id: 'avisos',
    area: 'cotacoes',
    title: 'Receber aviso de novos pedidos',
    what: 'Cada pedido novo manda um e-mail para a Tlhavika com o nome, o telefone, os produtos e a ligação para o painel.',
    steps: ['Abra Contactos e desça até “Avisos de novos pedidos”.', 'Confirme o e-mail que recebe os avisos.', 'Toque em “Enviar email de teste” para confirmar que o e-mail chega.'],
    tip: 'Se um aviso não chegar, veja também a pasta de spam ou de promoções do Gmail.',
    to: '/admin/contactos#avisos',
  },
  // ---------------------------------------------------------------- produtos
  {
    id: 'novo-produto',
    area: 'produtos',
    title: 'Acrescentar um produto',
    what: 'Um produto novo aparece logo no site, na sua categoria.',
    steps: [
      'Abra Produtos e toque em “+ Novo produto”.',
      'Escolha o tipo (bomba, painel, inversor, kit…). O painel sugere a categoria e os campos da ficha técnica.',
      'Escreva o nome, a marca, o modelo e uma frase curta.',
      'Ponha o preço (deixe vazio para aparecer “preço na cotação”).',
      'Envie a imagem principal e, se quiser, mais fotografias (até 8; pode escolher várias de uma vez).',
      'Preencha a ficha técnica (potência, caudal…) e o que vem incluído.',
      'Toque em “Guardar”.',
    ],
    tip: 'Imagem principal com fundo limpo fica melhor na lista. As outras fotografias podem ser reais, da instalação.',
    to: '/admin/catalogo?novo=1',
  },
  {
    id: 'preco-rapido',
    area: 'produtos',
    title: 'Mudar só o preço',
    what: 'Sem abrir o produto.',
    steps: ['Em Produtos, procure o produto pelo nome.', 'Escreva o preço novo no campo à direita e carregue em Enter (ou toque fora).', 'Para tirar o preço, apague o número: no site passa a dizer que o preço vem na cotação.'],
    to: '/admin/catalogo',
  },
  {
    id: 'desconto',
    area: 'produtos',
    title: 'Pôr um produto com desconto',
    what: 'O site mostra o preço riscado, o novo preço e o selo -X%.',
    steps: [
      'Em Produtos, toque em “Editar” no produto.',
      'Em “Preço e desconto”, toque no desconto (-5%, -10%… ou “Outro”).',
      'Escolha quanto tempo dura: sem fim, 7, 15 ou 30 dias, ou um dia à escolha.',
      'Guarde. Depois do último dia, o desconto sai sozinho.',
    ],
    to: '/admin/catalogo',
  },
  {
    id: 'fotografias',
    area: 'produtos',
    title: 'Várias fotografias de um produto',
    what: 'Além da imagem principal, cada produto pode ter até 8 fotografias. O cliente vê-as na página do produto e pode ampliá-las com a lupa.',
    steps: [
      'Em Produtos, toque em “Editar”.',
      'Em “Mais fotografias do produto”, toque em “Adicionar” e escolha uma ou várias fotografias.',
      'Use a seta para mudar a ordem e o X para retirar uma.',
      'Guarde.',
    ],
    to: '/admin/catalogo',
  },
  {
    id: 'ficha-tecnica',
    area: 'produtos',
    title: 'Ficha técnica completa (como no catálogo DONGYIN)',
    what: 'Na página do produto, o cliente abre e fecha cinco partes: Descrição, Condições de funcionamento, Características (com materiais), Opcional e Curva de desempenho.',
    steps: [
      'Em Produtos, toque em “Editar” no produto e desça até “Ficha técnica (como no catálogo)”.',
      'As bombas DONGYIN já vêm preenchidas com a ficha da sua série. Só muda se quiser.',
      'Escreva uma linha por item. Nos materiais, use “Componente: material” (por exemplo, “Impulsor: Plástico POM”).',
      'Em “Curva de desempenho”, envie as imagens da curva e da tabela (até 6). O cliente pode ampliá-las.',
      'Guarde. O que ficar vazio não aparece no site.',
    ],
    to: '/admin/catalogo',
    site: '/produtos/parte-hidraulica-4sd6-20',
  },
  {
    id: 'opcoes-metro',
    area: 'produtos',
    title: 'Cores (opções) e venda ao metro',
    what: 'Por exemplo, cabo solar vermelho ou preto, vendido a 110 MZN o metro.',
    steps: [
      'Em Produtos, toque em “Editar” e vá a “Como se vende”.',
      'Para vender ao metro, escolha “Ao metro”: o preço passa a ser por metro e o cliente escolhe quantos metros.',
      'Para cores ou tamanhos, acrescente uma opção (ex.: Cor) e os valores (Vermelho, Preto).',
      'Guarde. No site, o cliente tem de escolher a opção antes de juntar à lista.',
    ],
    to: '/admin/catalogo',
  },
  {
    id: 'kits',
    area: 'produtos',
    title: 'Criar um kit (vários produtos num só)',
    what: 'Um combo, por exemplo bomba + control box + 6 painéis, com preço de kit.',
    steps: [
      'Em Produtos, toque em “+ Novo produto” e escolha “Kit (vários produtos)”.',
      'Escreva o nome do kit.',
      'Em “Produtos do kit”, procure e toque nos produtos, e ajuste a quantidade de cada um.',
      'O painel mostra quanto custaria tudo em separado. Use esse valor ou escreva um preço mais baixo.',
      'Guarde. No site, o kit mostra o que inclui e quanto o cliente poupa.',
    ],
    to: '/admin/catalogo?novo=1',
    site: '/categoria/kits',
  },
  {
    id: 'ocultar',
    area: 'produtos',
    title: 'Ocultar, duplicar ou repor um produto',
    what: 'Para produtos esgotados ou parecidos com outros.',
    steps: [
      'O interruptor “Visível / Oculto” de cada produto tira-o do site sem o apagar; volta a ligar para ele reaparecer.',
      '“Duplicar” cria uma cópia oculta, para fazer um modelo parecido sem mexer no original.',
      '“Repor o original” devolve um produto de origem ao que era antes das alterações.',
      '“Eliminar” só existe nos produtos criados no painel.',
    ],
    to: '/admin/catalogo',
  },
  // ---------------------------------------------------------------- categorias
  {
    id: 'nova-categoria',
    area: 'categorias',
    title: 'Criar uma categoria e pôr produtos nela',
    what: 'As categorias aparecem em Produtos, no site, e na área (Energia solar, Bombas de água, Aquecimento solar) que escolher.',
    steps: [
      'Abra Categorias e toque em “+ Nova categoria”.',
      'Escreva o nome e uma frase curta, escolha a área do site e o ícone. Toque em “Criar categoria”.',
      'Na categoria nova, toque em “Produtos” e depois nos produtos que quer lá pôr.',
      'Também pode mudar a categoria ao editar um produto.',
    ],
    tip: 'Uma categoria só se apaga depois de passar os seus produtos para outra.',
    to: '/admin/categorias',
  },
  // ---------------------------------------------------------------- promoções
  {
    id: 'promocao',
    area: 'promocoes',
    title: 'Criar uma promoção',
    what: 'Três formatos: faixa no topo de todas as páginas, banner na página inicial ou janela que abre (pop-up).',
    steps: [
      'Abra Promoções e toque em “+ Nova promoção”.',
      'Escolha onde aparece: “Faixa no topo”, “Banner na página inicial” ou “Janela que abre”.',
      'Escreva o título e, se quiser, uma frase e um selo (-10%, Novo…).',
      'Escolha a duração (7, 15, 30 dias, datas próprias ou sem fim).',
      'Escolha para onde leva o botão (produtos da promoção, todos os produtos, pedir cotação…) e a cor.',
      'Confirme que está ligada e guarde. Aparece no site nas datas escolhidas.',
    ],
    to: '/admin/promocoes?novo=1',
    site: '/',
  },
  {
    id: 'popup',
    area: 'promocoes',
    title: 'Pop-up (janela que abre)',
    what: 'Abre sozinho por cima do site, uns 3 segundos depois de o cliente entrar, uma vez por visita.',
    steps: [
      'Em Promoções, crie uma promoção com o formato “Janela que abre”.',
      'Ponha uma imagem, se quiser, e os produtos da promoção.',
      'Só aparece um pop-up de cada vez: o primeiro que estiver no ar.',
      'Para ver como fica, abra o site numa janela anónima (assim conta como uma visita nova).',
    ],
    to: '/admin/promocoes?novo=1',
  },
  // ---------------------------------------------------------------- mídia
  {
    id: 'cartaz',
    area: 'midia',
    title: 'Mudar o cartaz do início (carrossel do topo)',
    what: 'O banner grande “Energia solar e bombas de água” pode passar várias imagens ou vídeos.',
    steps: [
      'Abra Mídia e carrossel. A primeira parte é “Cartaz do início”.',
      'Toque em “Enviar fotografia” (medida certa: 2000 × 800 px) ou “Enviar vídeo” (até 5 MB, curto, na horizontal).',
      'Veja na moldura como fica. Se a proporção não for a certa, o painel avisa o que vai ser cortado.',
      'Escolha, se quiser, a página que abre ao tocar no cartaz, e toque em “Acrescentar ao cartaz”.',
      'Mude a ordem com as setas, pause ou tire. O cartaz de origem da Tlhavika pode ficar em 1.º ou ser escondido.',
    ],
    to: '/admin/midia#cartaz',
    site: '/',
  },
  {
    id: 'carrosseis',
    area: 'midia',
    title: 'Pôr fotografias ou vídeos noutras páginas',
    what: 'Carrosséis no topo da página inicial, antes dos produtos em destaque, em “O nosso trabalho”, na lista de produtos, em categorias, em produtos e noutras páginas.',
    steps: [
      'Em Mídia e carrossel, vá a “Outros carrosséis”.',
      'Escolha o tipo: fotografia, vídeo do telemóvel (até 5 MB) ou vídeo do YouTube.',
      'Escreva o título e envie o ficheiro (ou cole o link do YouTube).',
      'No mapa, toque nos blocos amarelos onde quer que apareça. Os cinzentos são sítios onde não pode aparecer.',
      'Toque em “Acrescentar ao carrossel”. Com “Editar” muda depois o título, a ligação e os sítios.',
    ],
    tip: 'Medida recomendada nos carrosséis: 1500 × 1000 px (3:2).',
    to: '/admin/midia#carrosseis',
  },
  {
    id: 'velocidade',
    area: 'midia',
    title: 'Velocidade do carrossel',
    what: 'Quanto tempo fica cada imagem e se passa sozinho.',
    steps: ['Em Mídia e carrossel, vá a “Como passa o carrossel”.', 'Ligue ou desligue “Passar sozinho”.', 'Escolha 3, 5, 8 ou 12 segundos. Os vídeos esperam sempre até acabar.'],
    to: '/admin/midia#como-passa',
  },
  // ---------------------------------------------------------------- contactos
  {
    id: 'contactos',
    area: 'contactos',
    title: 'Atualizar telefones, e-mail e morada',
    what: 'Aparecem no rodapé, em Contacto, em Sobre e nos botões do WhatsApp.',
    steps: [
      'Abra Contactos.',
      'Mude o telefone, o WhatsApp, o e-mail, a morada ou o Facebook.',
      'Em “Dados da empresa na cotação em PDF”, confirme o nome legal e o NUIT.',
      'Toque em “Guardar contactos”.',
    ],
    to: '/admin/contactos',
  },
  // ---------------------------------------------------------------- conta
  {
    id: 'entrar',
    area: 'conta',
    title: 'Entrar e sair do painel',
    what: 'O painel não aparece no menu do site, para os clientes não o encontrarem.',
    steps: [
      'No site, desça até ao rodapé e toque em “© 2026”.',
      'Escreva o utilizador e a palavra-passe da Tlhavika e toque em Entrar.',
      'Para sair, use “Sair” no fim do menu do painel (faça-o sempre num computador partilhado).',
    ],
    tip: 'Nunca envie a palavra-passe por WhatsApp ou e-mail. Se alguém da equipa sair da empresa, mude-a.',
    to: '/',
  },
  {
    id: 'guardar',
    area: 'conta',
    title: 'Onde ficam guardadas as alterações',
    what: 'Tudo o que muda no painel fica guardado no servidor e aparece no site e nos outros aparelhos.',
    steps: [
      'Não há botão de publicar: ao guardar, o site muda em segundos.',
      'No fim do menu do painel há um indicador: “Tudo guardado” quer dizer que o servidor já tem tudo.',
      'Se estiver sem internet, as alterações ficam à espera e são enviadas quando a ligação voltar.',
    ],
    to: '/admin',
  },
  // ---------------------------------------------------------------- site
  {
    id: 'lista-cliente',
    area: 'site',
    title: 'Como o cliente pede cotação',
    what: 'O cliente junta produtos numa lista de cotação (como um carrinho) e envia um só pedido.',
    steps: [
      'Em cada produto, o cliente toca em “Adicionar à cotação” (ou no +, nos cartões).',
      'No ícone da lista, no topo, vê os produtos, as quantidades, os preços e o total de referência.',
      'Toca em “Pedir cotação”, preenche o nome, o WhatsApp, o local e o uso, e envia.',
      'O pedido aparece em Cotações e chega o e-mail de aviso.',
    ],
    site: '/produtos',
  },
  {
    id: 'zoom',
    area: 'site',
    title: 'Ampliar a imagem de um produto',
    what: 'Na página do produto, a lupa no canto da imagem abre-a em ecrã inteiro.',
    steps: ['O cliente toca na imagem ou na lupa.', 'Usa + e −, dois dedos ou duplo toque para aproximar, e arrasta para ver os pormenores.', 'Desliza para o lado para ver as outras fotografias do produto.'],
    site: '/produtos',
  },
]

const DONE_KEY = 'tlh:ajuda:feito'
const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

function readDone(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(DONE_KEY) ?? '[]')
    return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []
  } catch {
    return []
  }
}

export default function HelpAdmin() {
  const [q, setQ] = useState('')
  const [area, setArea] = useState<Area | ''>('')
  const [open, setOpen] = useState<string | null>(null)
  const [done, setDone] = useState<string[]>(readDone)

  const toggleDone = (id: string) => {
    const next = done.includes(id) ? done.filter((x) => x !== id) : [...done, id]
    setDone(next)
    try {
      localStorage.setItem(DONE_KEY, JSON.stringify(next))
    } catch {
      /* sem memória: fica só nesta visita */
    }
  }

  const list = useMemo(
    () => GUIDES.filter((g) => (!area || g.area === area) && (!q || norm(`${g.title} ${g.what} ${g.steps.join(' ')} ${g.tip ?? ''}`).includes(norm(q)))),
    [q, area],
  )
  const pct = Math.round((done.filter((d) => GUIDES.some((g) => g.id === d)).length / GUIDES.length) * 100)

  return (
    <>
      <PageTitle title="Ajuda e documentação" lead="Tudo o que o painel faz, passo a passo. Pesquise, abra um guia e toque em “Fazer agora” para ir direto ao sítio certo." />

      <Panel>
        <div className="help__top">
          <label className="asearch help__search">
            <Ico name="pesquisa" size={16} />
            <span className="visually-hidden">Pesquisar na ajuda</span>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ex.: pop-up, preço, cartaz, kit, NIB…" autoFocus />
          </label>
          <div className="help__prog" aria-label={`Experimentou ${pct}% dos guias`}>
            <span>Guias experimentados: {pct}%</span>
            <span className="help__bar">
              <span style={{ width: `${pct}%` }} />
            </span>
          </div>
        </div>
        <div className="help__areas" role="group" aria-label="Áreas do painel">
          <button type="button" className={`help__area${area === '' ? ' is-on' : ''}`} aria-pressed={area === ''} onClick={() => setArea('')}>
            <strong>Tudo</strong>
            <small>{GUIDES.length} guias</small>
          </button>
          {AREAS.map((a) => (
            <button key={a.id} type="button" className={`help__area${area === a.id ? ' is-on' : ''}`} aria-pressed={area === a.id} onClick={() => setArea(area === a.id ? '' : a.id)}>
              <Ico name={a.icon as 'lista'} size={20} />
              <strong>{a.label}</strong>
              <small>{a.text}</small>
            </button>
          ))}
        </div>
      </Panel>

      <ul className="help__list">
        {list.map((g) => {
          const isOpen = open === g.id || (q !== '' && list.length <= 3)
          const ok = done.includes(g.id)
          const areaInfo = AREAS.find((a) => a.id === g.area)!
          return (
            <li key={g.id} className={`help__item${isOpen ? ' is-open' : ''}${ok ? ' is-done' : ''}`} id={`guia-${g.id}`}>
              <button type="button" className="help__head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : g.id)}>
                <span className="help__ico">{ok ? <Ico name="visto" size={18} /> : <Ico name={areaInfo.icon as 'lista'} size={18} />}</span>
                <span className="help__ttl">
                  <strong>{g.title}</strong>
                  <small>{g.what}</small>
                </span>
                <span className="help__chev" aria-hidden="true">
                  <Ico name={isOpen ? 'cima' : 'baixo'} size={18} />
                </span>
              </button>
              {isOpen && (
                <div className="help__body">
                  <ol className="help__steps">
                    {g.steps.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ol>
                  {g.tip && (
                    <p className="help__tip">
                      <strong>Dica:</strong> {g.tip}
                    </p>
                  )}
                  <div className="row">
                    {g.to && (
                      <Link className="btn btn--sm" to={g.to}>
                        Fazer agora
                      </Link>
                    )}
                    {g.site && (
                      <a className="btn btn--line btn--sm" href={`${import.meta.env.BASE_URL.replace(/\/$/, '')}${g.site}`} target="_blank" rel="noopener noreferrer">
                        Ver no site
                      </a>
                    )}
                    <button type="button" className={`btn btn--sm ${ok ? 'btn--line' : 'btn--ghost'}`} aria-pressed={ok} onClick={() => toggleDone(g.id)}>
                      {ok ? '✓ Já experimentei' : 'Marcar como experimentado'}
                    </button>
                  </div>
                </div>
              )}
            </li>
          )
        })}
        {list.length === 0 && (
          <li className="help__none">
            Nada encontrado para “{q}”. Experimente outra palavra, por exemplo <button type="button" className="linkbtn" onClick={() => setQ('preço')}>preço</button> ou{' '}
            <button type="button" className="linkbtn" onClick={() => setQ('cartaz')}>cartaz</button>.
          </li>
        )}
      </ul>
    </>
  )
}
