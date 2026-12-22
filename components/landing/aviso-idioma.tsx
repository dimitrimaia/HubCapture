'use client'

import { Globe, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { caminhoEquivalente } from '@/lib/i18n'

const CHAVE = 'hubcapture:aviso-idioma'

/** Fusos dos Estados Unidos (inclui Alasca e Havaí). */
const FUSOS_EUA = /^America\/(New_York|Chicago|Denver|Phoenix|Los_Angeles|Anchorage|Detroit|Boise|Indiana\/|Kentucky\/|North_Dakota\/|Juneau|Sitka|Nome|Adak|Menominee|Metlakatla|Yakutat)|^Pacific\/Honolulu$/

/**
 * Sugere a versão em inglês ou espanhol para quem não lê português (idioma do navegador) ou está
 * nos EUA (fuso horário). Não redireciona: o Google e quem quer o português continuam na página.
 */
export function AvisoIdioma() {
  const caminho = usePathname()
  const [idioma, setIdioma] = useState<'en' | 'es' | null>(null)

  useEffect(() => {
    try {
      if (localStorage.getItem(CHAVE)) return
    } catch {
      // sem armazenamento: mostra mesmo assim
    }
    const linguas = (navigator.languages?.length ? navigator.languages : [navigator.language]).map((l) => l.toLowerCase())
    if (linguas.some((l) => l.startsWith('pt'))) {
      // Fala português: só sugere inglês se estiver nos EUA.
      const fuso = Intl.DateTimeFormat().resolvedOptions().timeZone ?? ''
      if (FUSOS_EUA.test(fuso)) setIdioma('en')
      return
    }
    setIdioma(linguas[0]?.startsWith('es') ? 'es' : 'en')
  }, [])

  if (!idioma || caminho.startsWith('/equipe')) return null

  const fechar = () => {
    setIdioma(null)
    try {
      localStorage.setItem(CHAVE, '1')
    } catch {}
  }
  const textos =
    idioma === 'en'
      ? { pergunta: 'Prefer English?', link: 'See this page in English', fechar: 'Dismiss' }
      : { pergunta: '¿Prefieres español?', link: 'Ver esta página en español', fechar: 'Cerrar' }

  return (
    <div role="region" aria-label={textos.pergunta} lang={idioma} className="border-b border-primary/30 bg-primary/10 px-4 py-2 text-sm sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center gap-3">
        <Globe className="size-4 shrink-0 text-primary" aria-hidden="true" />
        <p className="min-w-0 flex-1">
          {textos.pergunta}{' '}
          <Link href={caminhoEquivalente(caminho, idioma)} onClick={fechar} className="font-medium text-primary underline-offset-2 hover:underline">
            {textos.link} →
          </Link>
        </p>
        <button type="button" onClick={fechar} aria-label={textos.fechar} className="flex size-8 shrink-0 items-center justify-center rounded-full hover:bg-foreground/5">
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
