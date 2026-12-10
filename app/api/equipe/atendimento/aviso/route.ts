import { registrarAuditoria } from '@/lib/auditoria'
import { contarAviso, enviarAvisoLote } from '@/lib/aviso-massa'
import { exigirSessaoApi } from '@/lib/equipe'

export const maxDuration = 60

export async function GET(request: Request) {
  const sessao = await exigirSessaoApi(request, 'admin')
  if (!sessao) return Response.json({ ok: false }, { status: 401 })
  const contagem = await contarAviso().catch(() => null)
  return contagem ? Response.json({ ok: true, ...contagem }, { headers: { 'Cache-Control': 'no-store' } }) : Response.json({ ok: false }, { status: 503 })
}

/** { id (uuid do aviso, o mesmo em todos os lotes), texto } */
export async function POST(request: Request) {
  const sessao = await exigirSessaoApi(request, 'admin')
  if (!sessao) return Response.json({ ok: false }, { status: 401 })
  const body = await request.json().catch(() => ({}))
  const id = typeof body.id === 'string' && /^[0-9a-f-]{36}$/i.test(body.id) ? body.id : null
  const texto = typeof body.texto === 'string' ? body.texto.trim().slice(0, 4000) : ''
  if (!id || texto.length < 10) return Response.json({ ok: false, erro: 'Escreva a mensagem (mínimo 10 caracteres).' }, { status: 400 })
  const resultado = await enviarAvisoLote(id, texto, sessao.nome).catch(() => null)
  if (!resultado) return Response.json({ ok: false, erro: 'Não foi possível enviar agora.' }, { status: 503 })
  if (resultado.enviados) await registrarAuditoria('aviso_whatsapp', sessao, { detalhe: `${resultado.enviados} conversas` })
  return Response.json({ ok: true, ...resultado })
}
