import type { Metadata } from 'next'
import { IntlArtigo } from '@/components/intl/intl-artigo'
import { metadadosIdioma } from '@/lib/i18n'
import { HUB_OFICIAL_URL, REFERRAL_CODE, SIGNUP_URL } from '@/lib/site'

const title = 'Hub Data (Hub): qué es, cómo paga y cómo unirse'
const description =
  'Hub Data, conocida como Hub, paga a personas por grabar tareas cotidianas con el celular para entrenar robots e IA. Qué es, cómo funciona la app Hub Capture, cómo se paga y cómo registrarse.'

export const metadata: Metadata = {
  ...metadadosIdioma('hubData', 'es', title, description),
  keywords: ['hub data', 'hub', 'hub data app', 'hub data es confiable', 'hub capture', 'hub robotics', 'ganar dinero grabando videos'],
}

const faqs = [
  {
    question: '¿Qué es Hub Data?',
    answer:
      'Hub Data (Hub Data, Inc., marca Hub, sitio hub.xyz) es una empresa de datos para IA física. Paga a personas por grabar tareas reales desde su punto de vista con el celular, en la app Hub Capture, y usa esos videos para entrenar robots.',
  },
  {
    question: '¿Hub Data es confiable?',
    answer:
      'Es una empresa registrada en EE. UU., con términos públicos, verificación de identidad y pagos dentro de la app. Registrarse es gratis: nadie puede cobrarte por participar. Las ganancias dependen del trabajo aprobado y no están garantizadas.',
  },
  {
    question: '¿Cuánto paga Hub Data?',
    answer: 'Paga por hora de grabación aprobada. Cada tarea muestra su propia tarifa en la app Hub Capture y las tarifas cambian con frecuencia.',
  },
  {
    question: '¿Este es el sitio oficial de Hub Data?',
    answer: 'No. Es un sitio independiente de un participante que comparte un código de invitación. No está administrado ni avalado por Hub Data, Inc.',
  },
]

export default function HubDataEs() {
  return (
    <IntlArtigo
      idioma="es"
      pagina="hubData"
      title={title}
      description={description}
      eyebrow="Hub Data"
      heading="Hub Data: qué es Hub y cómo unirse"
      intro={
        <p>
          <strong>Hub Data</strong>, conocida como <strong>Hub</strong>, paga a personas comunes por grabar tareas reales con el celular y usa esos videos
          para entrenar robots. <em>Sitio independiente, no es el sitio oficial de Hub.</em>
        </p>
      }
      toc={[
        { id: 'que-es', label: 'Qué es Hub Data' },
        { id: 'como', label: 'Cómo funciona' },
        { id: 'pago', label: 'Cómo se paga' },
        { id: 'unirse', label: 'Cómo unirse' },
      ]}
      faqs={faqs}
      relacionadas={[
        { pagina: 'ganharGravando', titulo: 'Gana dinero grabando videos para IA', resumo: 'Por qué pagan por videos en primera persona y cómo empezar.' },
        { pagina: 'hubRobotics', titulo: 'Hub Labs (Hub Robotics)', resumo: 'La empresa detrás de la app Hub Capture.' },
      ]}
    >
      <h2 id="que-es">Qué es Hub Data</h2>
      <p>
        En su{' '}
        <a href={HUB_OFICIAL_URL} target="_blank" rel="noopener noreferrer">
          sitio oficial (hub.xyz)
        </a>
        , Hub se presenta como proveedora de datos para <strong>IA física</strong>: videos en primera persona de tareas reales y datos de robots
        teleoperados, que las empresas de robótica usan para entrenar humanoides y brazos robóticos.
      </p>
      <h2 id="como">Cómo funciona</h2>
      <ol>
        <li>Creas tu cuenta gratis y descargas la app Hub Capture.</li>
        <li>Eliges una tarea en casa o en el trabajo (con permiso del lugar).</li>
        <li>Grabas la tarea completa con el celular en la cabeza.</li>
        <li>Las horas aprobadas entran a tu saldo y retiras desde la app.</li>
      </ol>
      <h2 id="pago">Cómo se paga</h2>
      <p>
        Por <strong>hora de grabación aprobada</strong>. Cada tarea muestra su tarifa en la app. No es un empleo ni un ingreso garantizado.
      </p>
      <h2 id="unirse">Cómo unirse</h2>
      <p>
        Crea tu cuenta con el{' '}
        <a href={SIGNUP_URL} target="_blank" rel="noopener noreferrer">
          enlace de registro (código {REFERRAL_CODE} ya aplicado)
        </a>
        , instala Hub Capture y haz tu primera grabación. Hub está empezando a operar también en Estados Unidos, con la misma app.
      </p>
    </IntlArtigo>
  )
}
