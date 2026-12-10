import 'server-only'
import { and, desc, eq, lt } from 'drizzle-orm'
import { getDb, mensagensAtendimento } from '@/db'
import { type Aprendizado, obterConfig, salvarConfig } from './configuracoes'

const MAXIMO = 200

/**
 * "Ensinar à IA": guarda a pergunta do cliente + a resposta certa (a da equipe, ou a correção
 * digitada para uma resposta ruim do robô). A IA passa a usar como exemplo.
 */
export async function ensinarComMensagem(atendimentoId: string, mensagemId: string, por: string, correcao?: string) {
  const db = getDb()
  if (!db || !/^[0-9a-f-]{36}$/i.test(mensagemId)) return null
  const [mensagem] = await db
    .select()
    .from(mensagensAtendimento)
    .where(and(eq(mensagensAtendimento.id, mensagemId), eq(mensagensAtendimento.atendimentoId, atendimentoId)))
  if (!mensagem || (mensagem.autor !== 'atendente' && mensagem.autor !== 'bot')) return null
  const resposta = (correcao ?? (mensagem.autor === 'atendente' ? mensagem.texto : '')).trim().slice(0, 1500)
  if (resposta.length < 5) return null

  // A pergunta: as mensagens do cliente logo antes desta resposta (até 3, mais recentes por último).
  const anteriores = await db
    .select({ autor: mensagensAtendimento.autor, texto: mensagensAtendimento.texto })
    .from(mensagensAtendimento)
    .where(and(eq(mensagensAtendimento.atendimentoId, atendimentoId), lt(mensagensAtendimento.criadoEm, mensagem.criadoEm)))
    .orderBy(desc(mensagensAtendimento.criadoEm))
    .limit(8)
  const doCliente: string[] = []
  for (const m of anteriores) {
    if (m.autor === 'cliente') doCliente.unshift(m.texto)
    else if (doCliente.length) break
    if (doCliente.length >= 3) break
  }
  const pergunta = doCliente.join(' / ').trim().slice(0, 600)
  if (!pergunta) return null

  const lista = await obterConfig('aprendizados', { fresco: true })
  const novo: Aprendizado = { id: crypto.randomUUID(), pergunta, resposta, por, em: new Date().toISOString() }
  // Mesma pergunta ensinada de novo: fica só a resposta mais nova.
  const final = [...lista.filter((a) => a.pergunta !== pergunta), novo].slice(-MAXIMO)
  await salvarConfig('aprendizados', final, por)
  return novo
}

export async function removerAprendizado(id: string, por: string) {
  const lista = await obterConfig('aprendizados', { fresco: true })
  const final = lista.filter((a) => a.id !== id)
  if (final.length === lista.length) return false
  await salvarConfig('aprendizados', final, por)
  return true
}

export async function editarAprendizado(id: string, dados: { pergunta: string; resposta: string }, por: string) {
  const pergunta = dados.pergunta.trim().slice(0, 600)
  const resposta = dados.resposta.trim().slice(0, 1500)
  if (pergunta.length < 3 || resposta.length < 5) return false
  const lista = await obterConfig('aprendizados', { fresco: true })
  if (!lista.some((a) => a.id === id)) return false
  await salvarConfig('aprendizados', lista.map((a) => (a.id === id ? { ...a, pergunta, resposta, por, em: new Date().toISOString() } : a)), por)
  return true
}
