import type { Metadata } from 'next'
import Link from 'next/link'
import { ArticleLayout } from '@/components/landing/article-layout'
import { alternatesIdiomas, PAGINAS_TRADUZIDAS } from '@/lib/i18n'
import { CONFIAVEL_PATH, GUIA_PATH, HUB_LABS_URL, HUB_OFICIAL_URL, HUB_ROBOTICS_PATH, QUANTO_PAGA_PATH, REFERRAL_CODE, SIGNUP_URL, TREINAR_IA_PATH } from '@/lib/site'

const caminho = PAGINAS_TRADUZIDAS.hubData.pt
const title = 'Hub Data (Hub): o que é, como funciona, quanto paga e como entrar'
const description =
  'Guia completo da Hub Data, a Hub: o que a empresa faz, como funciona o app Hub Capture, quanto paga por hora, se é confiável e como se cadastrar com o código VEMHUB.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: ['hub data', 'hub', 'hub data app', 'hub data o que é', 'hub data paga', 'hub data é confiável', 'hub data cadastro', 'hub capture', 'hub robotics', 'hub labs', 'hublabs'],
  alternates: alternatesIdiomas('hubData', 'pt'),
  openGraph: { type: 'article', title, description, url: caminho, locale: 'pt_BR' },
}

const faqs = [
  {
    question: 'O que é a Hub Data?',
    answer:
      'Hub Data (ou só Hub) é a empresa de dados para robótica e inteligência artificial, dona do site hub.xyz. Ela paga pessoas para gravar tarefas reais com o celular, pelo app Hub Capture, e usa esses vídeos para treinar robôs.',
  },
  {
    question: 'Hub, Hub Data, Hub Robotics, Hub Labs e Hub Capture são a mesma coisa?',
    answer:
      'São nomes do mesmo grupo. Hub Data, Inc. é o nome jurídico, Hub é a marca, Hub Labs e Hub Robotics são os nomes usados para a parte de robótica, e Hub Capture é o aplicativo em que as pessoas gravam e acompanham as horas aprovadas.',
  },
  {
    question: 'A Hub Data paga mesmo?',
    answer:
      'Sim, por hora de gravação aprovada, com saque pelo app. O valor muda conforme a tarefa e só o tempo aprovado na verificação de qualidade conta. Não é emprego nem tem ganho garantido.',
  },
  {
    question: 'Quanto a Hub Data paga por hora?',
    answer: 'O valor de cada tarefa aparece no app Hub Capture e muda com frequência. Veja a faixa atual e exemplos no guia "Quanto a Hub paga".',
  },
  {
    question: 'Como entrar na Hub Data?',
    answer: `Crie a conta grátis no link de cadastro com o código ${REFERRAL_CODE}, baixe o app Hub Capture (Android ou iPhone), peça o Starter Kit e faça a primeira gravação.`,
  },
  {
    question: 'A Hub Data funciona fora do Brasil?',
    answer: 'Sim. A Hub tem participantes em vários países e está começando a operação nos Estados Unidos. Para quem mora lá, há um guia em inglês neste site.',
  },
  {
    question: 'Este site é da Hub Data?',
    answer:
      'Não. Este é um site independente, mantido por um participante que divulga o código de convite VEMHUB. Não é administrado nem patrocinado pela Hub Data, Inc. Informações oficiais estão em hub.xyz.',
  },
]

const toc = [
  { id: 'o-que-e', label: 'O que é a Hub Data' },
  { id: 'nomes', label: 'Hub, Hub Data, Hub Labs e Hub Capture' },
  { id: 'como-funciona', label: 'Como funciona' },
  { id: 'quanto-paga', label: 'Quanto paga' },
  { id: 'confiavel', label: 'É confiável?' },
  { id: 'como-entrar', label: 'Como entrar' },
  { id: 'outros-paises', label: 'Hub Data nos EUA e outros países' },
]

export default function HubDataPage() {
  return (
    <ArticleLayout
      path={caminho}
      title={title}
      description={description}
      eyebrow="Hub Data"
      heading="Hub Data: o que é a Hub e como participar"
      intro={
        <p>
          A <strong>Hub Data</strong>, conhecida só como <strong>Hub</strong>, é a empresa que paga pessoas comuns para gravar tarefas do dia a dia com o
          celular e usa esses vídeos para treinar robôs. Aqui você entende o que ela faz, como funciona o app <strong>Hub Capture</strong>, quanto paga e
          como entrar. <em>Este é um site independente, não o site oficial da Hub.</em>
        </p>
      }
      toc={toc}
      faqs={faqs}
    >
      <h2 id="o-que-e">O que é a Hub Data</h2>
      <p>
        No{' '}
        <a href={HUB_OFICIAL_URL} target="_blank" rel="noopener noreferrer">
          site oficial (hub.xyz)
        </a>
        , a Hub se apresenta como fornecedora de dados para <strong>IA física</strong>: vídeos de pessoas fazendo tarefas reais, gravados do ponto de
        vista de quem faz (dados <strong>egocêntricos</strong>), além de dados de robôs operados à distância. Empresas de robótica usam esse material para
        ensinar robôs humanoides, braços mecânicos e garras a trabalhar no mundo real.
      </p>
      <p>
        Para conseguir milhares de horas de vídeo em casas e locais de trabalho de verdade, a Hub paga quem grava. É aí que entra você.
      </p>

      <h2 id="nomes">Hub, Hub Data, Hub Labs, Hub Robotics e Hub Capture: qual a diferença?</h2>
      <ul>
        <li>
          <strong>Hub Data, Inc.</strong>: o nome jurídico da empresa (no Brasil, a afiliada é a HUB AGENCIA DE DADOS LTDA).
        </li>
        <li>
          <strong>Hub</strong>: a marca, usada no app e no site hub.xyz.
        </li>
        <li>
          <strong>Hub Labs</strong> (nome novo, site{' '}
          <a href={HUB_LABS_URL} target="_blank" rel="noopener noreferrer">
            hublabs.com
          </a>
          ) e <strong>Hub Robotics</strong>: a parte de robótica e pesquisa. Veja{' '}
          <Link href={HUB_ROBOTICS_PATH}>Hub Robotics: a empresa</Link>.
        </li>
        <li>
          <strong>Hub Capture</strong> (ou Hub App): o aplicativo em que você escolhe tarefas, grava e acompanha as horas. Veja o{' '}
          <Link href={GUIA_PATH}>guia do Hub Capture</Link>.
        </li>
      </ul>

      <h2 id="como-funciona">Como funciona a Hub Data para quem grava</h2>
      <ol>
        <li>Você cria a conta grátis e baixa o app Hub Capture.</li>
        <li>Escolhe uma tarefa: em casa (cozinhar, organizar, lavar) ou no trabalho (com autorização do local).</li>
        <li>Grava a tarefa do começo ao fim com o celular preso na cabeça, mãos livres.</li>
        <li>O vídeo passa pela verificação de qualidade. As horas aprovadas entram no seu saldo.</li>
        <li>Você saca pelo app quando o saldo for liberado.</li>
      </ol>
      <p>
        Também existem tarefas em apps de parceiros da Hub, como o Minute. Para entender por que alguém paga por esses vídeos, leia{' '}
        <Link href={TREINAR_IA_PATH}>ganhar dinheiro treinando IA</Link>.
      </p>

      <h2 id="quanto-paga">Quanto a Hub Data paga</h2>
      <p>
        O pagamento é <strong>por hora de gravação aprovada</strong>, e cada tarefa tem o seu valor, que aparece no app e muda com frequência. Não é
        salário nem renda garantida: depende das tarefas disponíveis e da aprovação. A faixa atual e exemplos estão em{' '}
        <Link href={QUANTO_PAGA_PATH}>Quanto a Hub paga</Link>.
      </p>

      <h2 id="confiavel">A Hub Data é confiável?</h2>
      <p>
        A Hub é uma empresa com sede nos Estados Unidos e afiliada brasileira com CNPJ, termos de uso públicos, verificação de identidade e pagamentos
        pelo app. Participar é grátis: <strong>ninguém pode cobrar taxa para você entrar</strong>. A análise completa (privacidade, o que acontece com os
        vídeos e como evitar golpes) está em <Link href={CONFIAVEL_PATH}>Hub Data é confiável?</Link>.
      </p>

      <h2 id="como-entrar">Como entrar na Hub Data</h2>
      <p>
        Crie sua conta pelo{' '}
        <a href={SIGNUP_URL} target="_blank" rel="noopener noreferrer">
          link de cadastro com o código {REFERRAL_CODE}
        </a>{' '}
        (o código já vem aplicado), baixe o Hub Capture no Google Play ou na App Store, peça o Starter Kit e faça a primeira gravação. Se travar em alguma
        etapa, os tutoriais em vídeo deste site mostram o passo a passo.
      </p>

      <h2 id="outros-paises">Hub Data nos Estados Unidos e em outros países</h2>
      <p>
        A Hub tem participantes em vários países e está começando a operação nos <strong>Estados Unidos</strong>, com o mesmo app e o mesmo link de
        convite. Tem amigos ou parentes por lá? Mande o <Link href={PAGINAS_TRADUZIDAS.hubData.en}>guia em inglês</Link>.
      </p>
    </ArticleLayout>
  )
}
