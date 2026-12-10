import Link from 'next/link'
import type { Metadata } from 'next'
import { obterConfig } from '@/lib/configuracoes'
import { exigirSessaoPagina } from '@/lib/equipe'
import { CentralAtendimento } from './central'

export const metadata: Metadata = { title: 'Atendimento' }

export default async function AtendimentoPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const sessao = await exigirSessaoPagina()
  const { c } = await searchParams
  const modelos = await obterConfig('modelos_cadastro')
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-semibold tracking-tight">Atendimento</h1>
        {sessao.papel === 'admin' && (
          <Link href="/equipe/atendimento/aviso" className="inline-flex h-9 items-center rounded-full border border-border px-3 text-sm hover:bg-foreground/5">
            Aviso para todos
          </Link>
        )}
      </div>
      <p className="mt-1 text-sm text-muted-foreground">Conversas do chat do site e do WhatsApp. O robô responde sozinho até alguém assumir.</p>
      <CentralAtendimento modelos={modelos} atendente={sessao.nome} inicial={c && /^[0-9a-f-]{36}$/i.test(c) ? c : null} />
    </>
  )
}
