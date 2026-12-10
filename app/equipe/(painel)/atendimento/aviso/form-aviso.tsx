'use client'

import { Loader2, Send } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

const TEXTO_PADRAO = `Oi! Novidade boa no Hub 🎉

As gravações voltaram direto no app Hub Capture (antes estavam só pelo Minute) e a compatibilidade aumentou para mais iPhones e Androids.

• Se antes aparecia "aparelho incompatível", atualize o app e teste de novo.
• As tarefas voltaram, mas são limitadas: vale gravar enquanto estiverem disponíveis.

Qualquer dúvida, é só responder aqui 🙂`

type Contagem = { total: number; abertas: number; fechadas: number }

export function FormAviso() {
  const [texto, setTexto] = useState(TEXTO_PADRAO)
  const [contagem, setContagem] = useState<Contagem | null>(null)
  const [enviando, setEnviando] = useState(false)
  const [status, setStatus] = useState<string | null>(null)
  const avisoId = useRef<string | null>(null)

  async function contar() {
    const r = await fetch('/api/equipe/atendimento/aviso', { cache: 'no-store' }).catch(() => null)
    const d = await r?.json().catch(() => null)
    if (d?.ok) setContagem(d)
  }
  useEffect(() => {
    contar()
  }, [])

  async function enviar() {
    if (!contagem?.abertas) return
    if (!window.confirm(`Mandar esta mensagem para ${contagem.abertas} ${contagem.abertas === 1 ? 'conversa' : 'conversas'} agora?`)) return
    // O mesmo id em todos os lotes: ninguém recebe duas vezes, mesmo clicando de novo.
    avisoId.current ??= crypto.randomUUID()
    setEnviando(true)
    let enviados = 0
    let erros = 0
    for (let rodada = 0; rodada < 40; rodada++) {
      const r = await fetch('/api/equipe/atendimento/aviso', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: avisoId.current, texto }),
      }).catch(() => null)
      const d = await r?.json().catch(() => null)
      if (!d?.ok) {
        setStatus(d?.erro ?? 'Falhou no meio. Clique de novo para continuar (quem já recebeu não recebe outra vez).')
        break
      }
      enviados += d.enviados
      erros += d.erros
      setStatus(`Enviando… ${enviados} enviadas${erros ? `, ${erros} com erro` : ''}`)
      if (!d.restantes) {
        setStatus(`Pronto: ${enviados} enviadas${erros ? `, ${erros} com erro (veja na conversa)` : ''}. Elas aparecem no histórico de cada conversa.`)
        break
      }
    }
    setEnviando(false)
    contar()
  }

  return (
    <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1fr)_18rem]">
      <section className="rounded-2xl border border-border bg-card/60 p-4 sm:p-5">
        <label className="text-sm font-medium" htmlFor="texto-aviso">
          Mensagem
        </label>
        <textarea
          id="texto-aviso"
          className="mt-2 min-h-64 w-full rounded-xl border border-input bg-background/60 px-3 py-2 text-sm outline-none focus-visible:border-primary"
          value={texto}
          maxLength={4000}
          onChange={(e) => {
            setTexto(e.target.value)
            avisoId.current = null // texto novo = aviso novo
          }}
        />
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={enviando || !contagem?.abertas || texto.trim().length < 10}
            onClick={enviar}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground disabled:opacity-50"
          >
            {enviando ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Send className="size-4" aria-hidden="true" />}
            Enviar para {contagem?.abertas ?? '…'} {contagem?.abertas === 1 ? 'conversa' : 'conversas'}
          </button>
          {status && (
            <p role="status" className="text-sm">
              {status}
            </p>
          )}
        </div>
      </section>
      <aside className="flex flex-col gap-3">
        <dl className="grid grid-cols-2 gap-2 text-sm">
          <div className="rounded-xl border border-border bg-card/60 p-3">
            <dt className="text-xs text-muted-foreground">Últimas 24 h (grátis)</dt>
            <dd className="text-xl font-semibold tabular-nums">{contagem?.abertas ?? '…'}</dd>
          </div>
          <div className="rounded-xl border border-border bg-card/60 p-3">
            <dt className="text-xs text-muted-foreground">Mais antigas</dt>
            <dd className="text-xl font-semibold tabular-nums">{contagem?.fechadas ?? '…'}</dd>
          </div>
        </dl>
        <p className="rounded-xl border border-border bg-card/60 p-3 text-xs text-muted-foreground">
          As conversas <strong>mais antigas</strong> só podem receber mensagem com modelo aprovado pela Meta (pago). Para elas, crie um modelo com a novidade no
          WhatsApp Manager e dispare em{' '}
          <Link href="/equipe/campanhas/nova" className="text-primary underline-offset-2 hover:underline">
            Campanhas
          </Link>
          .
        </p>
        <p className="text-xs text-muted-foreground">Quem pediu SAIR não recebe. Cada conversa recebe este aviso uma vez só.</p>
      </aside>
    </div>
  )
}
