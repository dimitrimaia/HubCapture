import { registrarAuditoria } from '@/lib/auditoria'
import { exigirSessaoApi } from '@/lib/equipe'
import { responderFilaComIa } from '@/lib/fila-ia'

export const maxDuration = 60

/** IA responde quem está na fila sem resposta (algumas por chamada; o painel repete até acabar). */
export async function POST(request: Request) {
  const sessao = await exigirSessaoApi(request)
  if (!sessao) return Response.json({ ok: false }, { status: 401 })
  const resultado = await responderFilaComIa().catch(() => null)
  if (!resultado) return Response.json({ ok: false, erro: 'Banco indisponível.' }, { status: 503 })
  if (resultado.respondidas) await registrarAuditoria('fila_respondida_ia', sessao, { detalhe: `${resultado.respondidas} conversas` })
  return Response.json({ ok: true, ...resultado })
}
