import type { Metadata } from 'next'
import Link from 'next/link'
import { exigirSessaoPagina } from '@/lib/equipe'
import { FormAviso } from './form-aviso'

export const metadata: Metadata = { title: 'Aviso para as conversas' }

export default async function AvisoPage() {
  await exigirSessaoPagina('admin')
  return (
    <>
      <p className="text-sm text-muted-foreground">
        <Link href="/equipe/atendimento" className="hover:text-foreground">
          Atendimento
        </Link>{' '}
        › Aviso para todos
      </p>
      <h1 className="mt-1 text-2xl font-semibold tracking-tight">Aviso para quem já conversou no WhatsApp</h1>
      <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
        Manda uma mensagem para as conversas do número oficial. O WhatsApp só deixa a empresa mandar texto livre (grátis) para quem escreveu nas últimas 24
        horas. Para os outros, use uma campanha com modelo aprovado.
      </p>
      <FormAviso />
    </>
  )
}
