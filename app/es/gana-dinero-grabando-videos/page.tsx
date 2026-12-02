import type { Metadata } from 'next'
import { IntlArtigo } from '@/components/intl/intl-artigo'
import { metadadosIdioma } from '@/lib/i18n'
import { REFERRAL_CODE, SIGNUP_URL } from '@/lib/site'

const title = 'Gana dinero grabando videos para entrenar IA (app Hub Data)'
const description =
  'Gana dinero grabando videos en primera persona de tareas cotidianas con tu celular para entrenar robots e inteligencia artificial. Cómo funciona, qué necesitas y cómo empezar con la app Hub Capture.'

export const metadata: Metadata = {
  ...metadadosIdioma('ganharGravando', 'es', title, description),
  keywords: ['ganar dinero grabando videos', 'ganar dinero entrenando ia', 'trabajos de entrenamiento de ia', 'ganar dinero con el celular', 'hub data app'],
}

const faqs = [
  {
    question: '¿De verdad pagan por grabar videos para IA?',
    answer:
      'Sí. Las empresas de robótica necesitan videos reales en primera persona. Hub Data paga por hora de grabación aprobada en la app Hub Capture. El pago depende de la tarea y de la aprobación.',
  },
  {
    question: '¿Qué necesito para empezar?',
    answer: 'Un celular Android o iPhone compatible, un soporte para la cabeza, ser mayor de 18 años y una cuenta gratis en Hub.',
  },
]

export default function GanaDineroGrabando() {
  return (
    <IntlArtigo
      idioma="es"
      pagina="ganharGravando"
      title={title}
      description={description}
      eyebrow="Trabajos de IA"
      heading="Gana dinero grabando videos que entrenan IA y robots"
      intro={
        <p>
          Los robots aprenden a cocinar y limpiar viendo a personas hacerlo. Empresas como <strong>Hub Data</strong> pagan por grabar esas tareas en
          primera persona con el celular.
        </p>
      }
      toc={[
        { id: 'por-que', label: 'Por qué pagan' },
        { id: 'empezar', label: 'Cómo empezar' },
      ]}
      faqs={faqs}
      relacionadas={[{ pagina: 'hubData', titulo: 'Hub Data: qué es y cómo unirse', resumo: 'La empresa, la app y cómo se paga.' }]}
    >
      <h2 id="por-que">Por qué pagan por videos en primera persona</h2>
      <p>
        Los robots necesitan miles de horas de personas reales usando las manos en casas y lugares de trabajo. Ese material no existe en internet: hay
        que grabarlo, y por eso se paga por cada hora aprobada.
      </p>
      <h2 id="empezar">Cómo empezar</h2>
      <ol>
        <li>
          Crea tu cuenta con el{' '}
          <a href={SIGNUP_URL} target="_blank" rel="noopener noreferrer">
            enlace de registro (código {REFERRAL_CODE})
          </a>
          .
        </li>
        <li>Descarga la app Hub Capture.</li>
        <li>Elige una tarea, lee las instrucciones y graba.</li>
      </ol>
    </IntlArtigo>
  )
}
