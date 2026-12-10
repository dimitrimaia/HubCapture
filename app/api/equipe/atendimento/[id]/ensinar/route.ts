import { ensinarComMensagem } from '@/lib/aprendizados'
import { registrarAuditoria } from '@/lib/auditoria'
import { exigirSessaoApi } from '@/lib/equipe'

/** { mensagemId, correcao? }: resposta da equipe vira exemplo; com correção, corrige uma resposta do robô. */
export async function POST(request: Request, ctx: RouteContext<'/api/equipe/atendimento/[id]/ensinar'>) {
  const sessao = await exigirSessaoApi(request)
  if (!sessao) return Response.json({ ok: false }, { status: 401 })
  const { id } = await ctx.params
  const body = await request.json().catch(() => ({}))
  const correcao = typeof body.correcao === 'string' ? body.correcao : undefined
  const novo = await ensinarComMensagem(id, String(body.mensagemId ?? ''), sessao.nome, correcao).catch(() => null)
  if (!novo) return Response.json({ ok: false, erro: 'Não deu para ensinar: precisa de uma pergunta do cliente antes desta resposta.' }, { status: 400 })
  await registrarAuditoria('ia_aprendeu', sessao, { detalhe: novo.pergunta.slice(0, 80) })
  return Response.json({ ok: true })
}
