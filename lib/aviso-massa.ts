import 'server-only'
import { and, eq, gt, isNull, sql } from 'drizzle-orm'
import { atendimentos, getDb, leads, mensagensAtendimento } from '@/db'
import { JANELA_WHATSAPP_MS } from './atendimento'
import { enviarTexto } from './whatsapp'

/** Quantas mensagens por chamada (a tela repete até acabar). */
const POR_VEZ = 25

/** Conversas do WhatsApp que podem receber aviso: sem SAIR no cadastro ligado. */
function condicoesBase() {
  return and(eq(atendimentos.canal, 'whatsapp'), isNull(leads.optOutEm))
}

const janelaAberta = () => gt(atendimentos.ultimaDoClienteEm, new Date(Date.now() - JANELA_WHATSAPP_MS))

/** Total de conversas no WhatsApp e quantas estão na janela de 24 h (aviso grátis). */
export async function contarAviso() {
  const db = getDb()
  if (!db) return null
  const [linha] = await db
    .select({
      total: sql<number>`count(*)::int`,
      abertas: sql<number>`count(*) filter (where ${atendimentos.ultimaDoClienteEm} > now() - interval '24 hours')::int`,
    })
    .from(atendimentos)
    .leftJoin(leads, eq(leads.id, atendimentos.leadId))
    .where(condicoesBase())
  return { total: linha.total, abertas: linha.abertas, fechadas: linha.total - linha.abertas }
}

/**
 * Manda o aviso para um lote de conversas com a janela aberta. Cada conversa recebe UMA vez por aviso:
 * a mensagem é "reservada" no histórico (chave aviso:<id>) antes de sair.
 */
export async function enviarAvisoLote(avisoId: string, texto: string, por: string) {
  const db = getDb()
  if (!db) return null
  const chave = `aviso:${avisoId}`
  const alvos = await db
    .select({ id: atendimentos.id, contato: atendimentos.contato })
    .from(atendimentos)
    .leftJoin(leads, eq(leads.id, atendimentos.leadId))
    .where(
      and(
        condicoesBase(),
        janelaAberta(),
        sql`not exists (select 1 from mensagens_atendimento m where m.atendimento_id = ${atendimentos.id} and m.chave = ${chave})`,
      ),
    )
    .limit(POR_VEZ + 1)

  let enviados = 0
  let erros = 0
  for (const alvo of alvos.slice(0, POR_VEZ)) {
    const [reserva] = await db
      .insert(mensagensAtendimento)
      .values({ atendimentoId: alvo.id, autor: 'atendente', autorNome: `Aviso · ${por}`, texto: texto.slice(0, 4000), chave })
      .onConflictDoNothing()
      .returning({ id: mensagensAtendimento.id })
    if (!reserva) continue // outra aba já mandou
    try {
      const r = (await enviarTexto(alvo.contato, texto)) as { messages?: { id?: string }[] } | undefined
      await db.update(mensagensAtendimento).set({ wamid: r?.messages?.[0]?.id ?? null }).where(eq(mensagensAtendimento.id, reserva.id))
      enviados++
    } catch (error) {
      erros++
      const erro = (error instanceof Error ? error.message : String(error)).slice(0, 300)
      await db.update(mensagensAtendimento).set({ erro }).where(eq(mensagensAtendimento.id, reserva.id))
    }
  }
  return { enviados, erros, restantes: alvos.length > POR_VEZ }
}
