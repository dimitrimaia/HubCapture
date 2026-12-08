import 'server-only'
import { and, asc, desc, eq, ne } from 'drizzle-orm'
import { atendimentos, getDb, mensagensAtendimento } from '@/db'
import { CONTEXTO_FILA, gerarResposta, limparHistorico } from './assistente'
import { podeResponder, registrarMensagem } from './atendimento'
import { registrarErro } from './auditoria'
import { enviarTexto } from './whatsapp'
import { salvarConversa } from './whatsapp-memoria'

/** Quantas conversas por chamada (cada resposta da IA leva alguns segundos; a rota tem 60 s). */
const POR_VEZ = 4

/**
 * Responde com a IA, de uma vez, quem está na fila ("aguardando") e ficou sem resposta:
 * a última mensagem é da pessoa. A conversa continua na fila para a equipe.
 * WhatsApp só dentro da janela de 24 h (fora dela, só modelo pago).
 */
export async function responderFilaComIa() {
  const db = getDb()
  if (!db) return null
  const fila = await db.select().from(atendimentos).where(eq(atendimentos.status, 'aguardando')).orderBy(asc(atendimentos.ultimaDoClienteEm)).limit(200)

  const resultado = { respondidas: 0, restantes: 0, janelaFechada: 0, jaRespondidas: 0, erros: 0 }
  const pendentes: { atendimento: (typeof fila)[number]; historico: ReturnType<typeof limparHistorico> }[] = []

  for (const atendimento of fila) {
    const ultimas = await db
      .select({ autor: mensagensAtendimento.autor, texto: mensagensAtendimento.texto })
      .from(mensagensAtendimento)
      .where(and(eq(mensagensAtendimento.atendimentoId, atendimento.id), ne(mensagensAtendimento.autor, 'sistema')))
      .orderBy(desc(mensagensAtendimento.criadoEm))
      .limit(20)
    if (ultimas[0]?.autor !== 'cliente') {
      resultado.jaRespondidas++
      continue
    }
    if (atendimento.canal === 'whatsapp' && !podeResponder(atendimento)) {
      resultado.janelaFechada++
      continue
    }
    const historico = limparHistorico(ultimas.reverse().map((m) => ({ role: m.autor === 'cliente' ? 'user' : 'assistant', content: m.texto })))
    if (historico.length) pendentes.push({ atendimento, historico })
  }

  resultado.restantes = Math.max(0, pendentes.length - POR_VEZ)
  await Promise.all(
    pendentes.slice(0, POR_VEZ).map(async ({ atendimento, historico }) => {
      try {
        // Texto simples nos dois canais: no site, a resposta chega como mensagem da equipe (sem markdown).
        const resposta = await gerarResposta(historico, 'whatsapp', undefined, CONTEXTO_FILA)
        if (atendimento.canal === 'whatsapp') {
          const enviado = (await enviarTexto(atendimento.contato, resposta)) as { messages?: { id?: string }[] } | undefined
          await registrarMensagem(atendimento.id, 'bot', resposta, { wamid: enviado?.messages?.[0]?.id })
          await salvarConversa(atendimento.contato, [...historico, { role: 'assistant', content: resposta }]).catch(() => null)
        } else {
          // No site, o visitante só recebe depois as mensagens marcadas como da equipe.
          await registrarMensagem(atendimento.id, 'atendente', resposta, { autorNome: 'Assistente' })
        }
        resultado.respondidas++
      } catch (error) {
        resultado.erros++
        resultado.restantes++
        await registrarErro('atendimento', error)
      }
    }),
  )
  return resultado
}
