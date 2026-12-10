'use client'

import { ArrowDown, ArrowUp, Loader2, Plus, RotateCcw, Save, Trash2 } from 'lucide-react'
import { useState, useTransition } from 'react'
import { MARCADORES, type ModeloMensagem, preencherMensagem } from '@/lib/mensagens'
import type { RespostaPronta } from '@/lib/respostas-prontas'
import { cn } from '@/lib/utils'
import type { Aprendizado } from '@/lib/configuracoes'
import { apagarAprendizado, type EstadoMensagens, restaurarMensagens, salvarAprendizado, salvarAvisoAssistente, salvarMensagens } from './actions'

type Detalhe<T> = { valor: T; editado: boolean; atualizadoEm: string | null; atualizadoPor: string | null }

const campo =
  'w-full rounded-xl border border-input bg-background/60 px-3 py-2 text-sm text-foreground outline-none focus-visible:border-primary'

function Rodape({
  estado,
  salvando,
  editado,
  atualizadoEm,
  atualizadoPor,
  onSalvar,
  onRestaurar,
}: {
  estado: EstadoMensagens
  salvando: boolean
  editado: boolean
  atualizadoEm: string | null
  atualizadoPor: string | null
  onSalvar: () => void
  onRestaurar: () => void
}) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-border pt-4">
      <button
        type="button"
        onClick={onSalvar}
        disabled={salvando}
        className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground disabled:opacity-60"
      >
        {salvando ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Save className="size-4" aria-hidden="true" />}
        Salvar
      </button>
      {editado && (
        <button
          type="button"
          onClick={() => window.confirm('Voltar aos textos padrão? As edições serão perdidas.') && onRestaurar()}
          className="inline-flex h-10 items-center gap-2 rounded-full border border-foreground/12 px-4 text-sm"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Restaurar padrão
        </button>
      )}
      <span className="text-xs text-muted-foreground">
        {editado && atualizadoEm
          ? `Editado por ${atualizadoPor} em ${new Date(atualizadoEm).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short', timeZone: 'America/Sao_Paulo' })}`
          : 'Usando o texto padrão'}
      </span>
      {estado.erro && <p role="alert" className="w-full text-sm text-destructive">{estado.erro}</p>}
      {estado.ok && <p role="status" className="w-full text-sm text-primary">{estado.ok}</p>}
    </div>
  )
}

function EditorModelos({ chave, titulo, descricao, detalhe }: { chave: 'modelos_cadastro' | 'modelos_colab'; titulo: string; descricao: string; detalhe: Detalhe<ModeloMensagem[]> }) {
  const [modelos, setModelos] = useState(detalhe.valor)
  const [estado, setEstado] = useState<EstadoMensagens>({})
  const [salvando, iniciar] = useTransition()

  function mudar(i: number, dados: Partial<ModeloMensagem>) {
    setModelos((atual) => atual.map((m, j) => (j === i ? { ...m, ...dados } : m)))
  }
  function mover(i: number, delta: number) {
    setModelos((atual) => {
      const copia = [...atual]
      const [item] = copia.splice(i, 1)
      copia.splice(i + delta, 0, item)
      return copia
    })
  }

  return (
    <section className="rounded-3xl border border-border bg-card/60 p-5 sm:p-6">
      <h2 className="text-lg font-semibold">{titulo}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{descricao}</p>
      <p className="mt-2 flex flex-wrap gap-1.5 text-xs text-muted-foreground">
        Marcadores:
        {MARCADORES.map((m) => (
          <code key={m} className="rounded bg-foreground/[0.06] px-1.5 py-0.5">
            {m}
          </code>
        ))}
      </p>
      <ol className="mt-4 flex flex-col gap-4">
        {modelos.map((modelo, i) => (
          <li key={i} className="rounded-2xl border border-border p-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-primary">#{i + 1}</span>
              <input
                value={modelo.rotulo}
                onChange={(e) => mudar(i, { rotulo: e.target.value })}
                aria-label={`Nome da mensagem ${i + 1}`}
                placeholder="Nome (ex.: Boas-vindas)"
                className={cn(campo, 'h-9 flex-1')}
              />
              <button type="button" aria-label="Subir" disabled={i === 0} onClick={() => mover(i, -1)} className="flex size-9 items-center justify-center rounded-full border border-border disabled:opacity-30">
                <ArrowUp className="size-4" aria-hidden="true" />
              </button>
              <button type="button" aria-label="Descer" disabled={i === modelos.length - 1} onClick={() => mover(i, 1)} className="flex size-9 items-center justify-center rounded-full border border-border disabled:opacity-30">
                <ArrowDown className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Remover"
                disabled={modelos.length === 1}
                onClick={() => setModelos((atual) => atual.filter((_, j) => j !== i))}
                className="flex size-9 items-center justify-center rounded-full border border-border text-destructive disabled:opacity-30"
              >
                <Trash2 className="size-4" aria-hidden="true" />
              </button>
            </div>
            <textarea value={modelo.texto} onChange={(e) => mudar(i, { texto: e.target.value })} rows={3} aria-label={`Texto da mensagem ${i + 1}`} className={cn(campo, 'mt-2 resize-y')} />
            <p className="mt-2 rounded-xl bg-foreground/[0.04] p-3 text-xs leading-relaxed text-muted-foreground">
              <span className="font-medium text-foreground">Prévia: </span>
              {preencherMensagem(modelo.texto, { nome: 'Maria', atendente: 'Dimitri' })}
            </p>
          </li>
        ))}
      </ol>
      <button
        type="button"
        onClick={() => setModelos((atual) => [...atual, { id: `modelo-${Date.now().toString(36)}`, rotulo: '', texto: '' }])}
        disabled={modelos.length >= 12}
        className="mt-3 inline-flex h-9 items-center gap-2 rounded-full border border-dashed border-foreground/20 px-4 text-sm"
      >
        <Plus className="size-4" aria-hidden="true" />
        Adicionar mensagem
      </button>
      <Rodape
        estado={estado}
        salvando={salvando}
        editado={detalhe.editado}
        atualizadoEm={detalhe.atualizadoEm}
        atualizadoPor={detalhe.atualizadoPor}
        onSalvar={() => iniciar(async () => setEstado(await salvarMensagens(chave, modelos)))}
        onRestaurar={() =>
          iniciar(async () => {
            setEstado(await restaurarMensagens(chave))
            window.location.reload()
          })
        }
      />
    </section>
  )
}

function EditorRespostas({ detalhe }: { detalhe: Detalhe<RespostaPronta[]> }) {
  const [itens, setItens] = useState(detalhe.valor.map((r) => ({ ...r, gatilhosTexto: r.gatilhos.join('\n') })))
  const [estado, setEstado] = useState<EstadoMensagens>({})
  const [salvando, iniciar] = useTransition()

  function mudar(i: number, dados: Partial<(typeof itens)[number]>) {
    setItens((atual) => atual.map((r, j) => (j === i ? { ...r, ...dados } : r)))
  }

  return (
    <section className="rounded-3xl border border-border bg-card/60 p-5 sm:p-6">
      <h2 className="text-lg font-semibold">Respostas prontas do chat</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Saem na hora e não gastam a cota do Gemini. Valem quando a pergunta (sem acentos e pontuação) é igual a um dos gatilhos. Use{' '}
        <code className="rounded bg-foreground/[0.06] px-1">{'{tutorial_completo}'}</code> para inserir o passo a passo. Links:{' '}
        <code className="rounded bg-foreground/[0.06] px-1">[texto](https://…)</code>.
      </p>
      <ol className="mt-4 flex flex-col gap-4">
        {itens.map((item, i) => (
          <li key={i} className="grid gap-3 rounded-2xl border border-border p-4 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <label className="flex flex-col gap-1 text-xs text-muted-foreground">
              Gatilhos (um por linha)
              <textarea value={item.gatilhosTexto} onChange={(e) => mudar(i, { gatilhosTexto: e.target.value })} rows={5} className={cn(campo, 'resize-y')} />
            </label>
            <label className="flex flex-col gap-1 text-xs text-muted-foreground">
              Resposta
              <textarea value={item.resposta} onChange={(e) => mudar(i, { resposta: e.target.value })} rows={5} className={cn(campo, 'resize-y')} />
            </label>
            <button
              type="button"
              onClick={() => setItens((atual) => atual.filter((_, j) => j !== i))}
              className="inline-flex h-8 w-fit items-center gap-1.5 rounded-full border border-border px-3 text-xs text-destructive md:col-span-2"
            >
              <Trash2 className="size-3.5" aria-hidden="true" />
              Remover
            </button>
          </li>
        ))}
      </ol>
      <button
        type="button"
        onClick={() => setItens((atual) => [...atual, { id: `resposta-${Date.now().toString(36)}`, gatilhos: [], gatilhosTexto: '', resposta: '' }])}
        className="mt-3 inline-flex h-9 items-center gap-2 rounded-full border border-dashed border-foreground/20 px-4 text-sm"
      >
        <Plus className="size-4" aria-hidden="true" />
        Adicionar resposta
      </button>
      <Rodape
        estado={estado}
        salvando={salvando}
        editado={detalhe.editado}
        atualizadoEm={detalhe.atualizadoEm}
        atualizadoPor={detalhe.atualizadoPor}
        onSalvar={() =>
          iniciar(async () =>
            setEstado(
              await salvarMensagens(
                'respostas_prontas',
                itens.map(({ id, gatilhosTexto, resposta }) => ({ id, gatilhos: gatilhosTexto.split('\n'), resposta })),
              ),
            ),
          )
        }
        onRestaurar={() =>
          iniciar(async () => {
            setEstado(await restaurarMensagens('respostas_prontas'))
            window.location.reload()
          })
        }
      />
    </section>
  )
}

function EditorAviso({ detalhe }: { detalhe: Detalhe<string> }) {
  const [texto, setTexto] = useState(detalhe.valor)
  const [estado, setEstado] = useState<EstadoMensagens>({})
  const [salvando, iniciar] = useTransition()
  const salvar = (valor: string) => iniciar(async () => setEstado(await salvarAvisoAssistente(valor)))
  return (
    <section className={cn('rounded-2xl border p-4 sm:p-5', texto.trim() ? 'border-amber-500/40 bg-amber-500/5' : 'border-border bg-card/60')}>
      <h2 className="text-base font-semibold">Aviso temporário para a IA</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Algo que está acontecendo agora (ex.: pagamentos em manutenção). A IA usa este aviso no WhatsApp e no chat do site quando o assunto aparece. Apague
        quando não valer mais.
      </p>
      <textarea
        className={cn(campo, 'mt-3 min-h-28')}
        value={texto}
        maxLength={1500}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Sem aviso no momento."
      />
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={salvando}
          onClick={() => salvar(texto)}
          className="inline-flex h-9 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground disabled:opacity-60"
        >
          {salvando ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Save className="size-4" aria-hidden="true" />}
          Salvar aviso
        </button>
        <button
          type="button"
          disabled={salvando || !texto.trim()}
          onClick={() => {
            setTexto('')
            salvar('')
          }}
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-4 text-sm hover:bg-foreground/5 disabled:opacity-50"
        >
          <Trash2 className="size-4" aria-hidden="true" /> Apagar aviso
        </button>
        {estado.ok && <span className="text-xs text-primary">{estado.ok}</span>}
        {estado.erro && <span className="text-xs text-destructive">{estado.erro}</span>}
      </div>
    </section>
  )
}

function ItemAprendizado({ item }: { item: Aprendizado }) {
  const [pergunta, setPergunta] = useState(item.pergunta)
  const [resposta, setResposta] = useState(item.resposta)
  const [estado, setEstado] = useState<EstadoMensagens>({})
  const [ocupado, iniciar] = useTransition()
  const mudou = pergunta !== item.pergunta || resposta !== item.resposta
  return (
    <li className="flex flex-col gap-2 py-3">
      <label className="text-xs text-muted-foreground">
        Quando perguntarem
        <textarea className={cn(campo, 'mt-1 min-h-14')} value={pergunta} maxLength={600} onChange={(e) => setPergunta(e.target.value)} />
      </label>
      <label className="text-xs text-muted-foreground">
        A IA responde assim
        <textarea className={cn(campo, 'mt-1 min-h-20')} value={resposta} maxLength={1500} onChange={(e) => setResposta(e.target.value)} />
      </label>
      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <span>
          {item.por} · {new Date(item.em).toLocaleDateString('pt-BR')}
        </span>
        {mudou && (
          <button
            type="button"
            disabled={ocupado}
            onClick={() => iniciar(async () => setEstado(await salvarAprendizado(item.id, pergunta, resposta)))}
            className="inline-flex h-8 items-center gap-1 rounded-full bg-primary px-3 text-primary-foreground"
          >
            <Save className="size-3.5" aria-hidden="true" /> Salvar
          </button>
        )}
        <button
          type="button"
          disabled={ocupado}
          onClick={() => window.confirm('Remover esta resposta? A IA deixa de usar.') && iniciar(async () => setEstado(await apagarAprendizado(item.id)))}
          className="inline-flex h-8 items-center gap-1 rounded-full border border-border px-3 hover:bg-foreground/5"
        >
          <Trash2 className="size-3.5" aria-hidden="true" /> Remover
        </button>
        {estado.ok && <span className="text-primary">{estado.ok}</span>}
        {estado.erro && <span className="text-destructive">{estado.erro}</span>}
      </div>
    </li>
  )
}

/** O que a IA aprendeu com a equipe (botões "Ensinar à IA" e "Corrigir resposta" no Atendimento). */
function ListaAprendizados({ lista }: { lista: Aprendizado[] }) {
  return (
    <section className="rounded-2xl border border-border bg-card/60 p-4 sm:p-5">
      <h2 className="text-base font-semibold">O que a IA aprendeu ({lista.length})</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        No Atendimento, use “Ensinar à IA” numa resposta sua ou “Corrigir resposta” numa resposta ruim do robô. A IA passa a responder assim em conversas
        parecidas. Aqui você ajusta ou remove.
      </p>
      {lista.length === 0 ? (
        <p className="mt-3 text-sm text-muted-foreground">Nada ainda.</p>
      ) : (
        <ul className="mt-2 divide-y divide-border">
          {[...lista].reverse().map((item) => (
            <ItemAprendizado key={item.id} item={item} />
          ))}
        </ul>
      )}
    </section>
  )
}

export function EditorMensagens({
  cadastro,
  colab,
  respostas,
  aviso,
  aprendizados,
}: {
  cadastro: Detalhe<ModeloMensagem[]>
  colab: Detalhe<ModeloMensagem[]>
  respostas: Detalhe<RespostaPronta[]>
  aviso: Detalhe<string>
  aprendizados: Aprendizado[]
}) {
  return (
    <div className="mt-6 flex flex-col gap-6">
      <EditorAviso detalhe={aviso} />
      <ListaAprendizados lista={aprendizados} />
      <EditorModelos
        chave="modelos_cadastro"
        titulo="Chamadas de Cadastro"
        descricao="A Fila de chamadas usa as 3 primeiras, na ordem: 1º contato, 2º contato e 3º contato."
        detalhe={cadastro}
      />
      <EditorModelos chave="modelos_colab" titulo="Chamadas de Colab" descricao="Mensagens para os influencers inscritos." detalhe={colab} />
      <EditorRespostas detalhe={respostas} />
    </div>
  )
}
