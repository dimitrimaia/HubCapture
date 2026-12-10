'use server'

import { revalidatePath } from 'next/cache'
import { registrarAuditoria } from '@/lib/auditoria'
import { restaurarConfig, salvarConfig } from '@/lib/configuracoes'
import { editarAprendizado, removerAprendizado } from '@/lib/aprendizados'
import { exigirSessaoPagina } from '@/lib/equipe'
import { validarModelos } from '@/lib/mensagens'
import { validarRespostas } from '@/lib/respostas-prontas'

export type EstadoMensagens = { ok?: string; erro?: string }

type Chave = 'modelos_cadastro' | 'modelos_colab' | 'respostas_prontas'

export async function salvarMensagens(chave: Chave, valor: unknown): Promise<EstadoMensagens> {
  const sessao = await exigirSessaoPagina('admin')
  if (chave === 'respostas_prontas') {
    const lista = validarRespostas(valor)
    if (!lista) return { erro: 'Cada resposta precisa de pelo menos um gatilho e um texto.' }
    await salvarConfig(chave, lista, sessao.nome)
  } else {
    const modelos = validarModelos(valor)
    if (!modelos) return { erro: 'Cada mensagem precisa de um nome e de um texto (mínimo 10 caracteres). Máximo 12 mensagens.' }
    await salvarConfig(chave, modelos, sessao.nome)
  }
  await registrarAuditoria('config_salva', sessao, { detalhe: chave })
  revalidatePath('/equipe', 'layout')
  return { ok: 'Salvo. Já vale para toda a equipe e para o chat.' }
}

/** Aviso temporário da IA (texto livre; vazio desliga). */
export async function salvarAvisoAssistente(texto: string): Promise<EstadoMensagens> {
  const sessao = await exigirSessaoPagina('admin')
  const valor = typeof texto === 'string' ? texto.trim().slice(0, 1500) : ''
  await salvarConfig('aviso_assistente', valor, sessao.nome)
  await registrarAuditoria('config_salva', sessao, { detalhe: valor ? 'aviso_assistente' : 'aviso_assistente (apagado)' })
  revalidatePath('/equipe', 'layout')
  return { ok: valor ? 'Aviso salvo. A IA já usa nas próximas respostas (até 1 min).' : 'Aviso apagado. A IA volta a responder normalmente.' }
}

export async function apagarAprendizado(id: string): Promise<EstadoMensagens> {
  const sessao = await exigirSessaoPagina('admin')
  const ok = await removerAprendizado(String(id), sessao.nome)
  revalidatePath('/equipe/mensagens')
  return ok ? { ok: 'Removido. A IA não usa mais essa resposta.' } : { erro: 'Não encontrado.' }
}

export async function salvarAprendizado(id: string, pergunta: string, resposta: string): Promise<EstadoMensagens> {
  const sessao = await exigirSessaoPagina('admin')
  const ok = await editarAprendizado(String(id), { pergunta: String(pergunta), resposta: String(resposta) }, sessao.nome)
  revalidatePath('/equipe/mensagens')
  return ok ? { ok: 'Salvo.' } : { erro: 'Preencha a pergunta e a resposta.' }
}

export async function restaurarMensagens(chave: Chave): Promise<EstadoMensagens> {
  const sessao = await exigirSessaoPagina('admin')
  await restaurarConfig(chave)
  await registrarAuditoria('config_restaurada', sessao, { detalhe: chave })
  revalidatePath('/equipe', 'layout')
  return { ok: 'Textos padrão restaurados.' }
}
