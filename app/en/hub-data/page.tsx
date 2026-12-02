import type { Metadata } from 'next'
import { IntlArtigo } from '@/components/intl/intl-artigo'
import { metadadosIdioma, PAGINAS_TRADUZIDAS } from '@/lib/i18n'
import { HUB_LABS_URL, HUB_OFICIAL_URL, REFERRAL_CODE, SIGNUP_URL } from '@/lib/site'

const title = 'Hub Data & Hub Labs: What Hub Is, How It Pays & How to Join (US)'
const description =
  'Hub Data (Hub, Hub Labs) pays people to record everyday tasks with their phone to train robots and AI. How the Hub Capture app works, how pay works, whether it is legit and how to join from the United States.'

export const metadata: Metadata = {
  ...metadadosIdioma('hubData', 'en', title, description),
  keywords: ['hub data', 'hub', 'hub data app', 'hub data review', 'is hub data legit', 'hub data jobs', 'hub capture app', 'hub robotics', 'hub labs', 'hublabs', 'get paid to record videos'],
}

const faqs = [
  {
    question: 'What is Hub Data?',
    answer:
      'Hub Data (Hub Data, Inc., brand name Hub, website hub.xyz) is a physical-AI data company. It pays people to record real everyday tasks from their own point of view with a phone, through the Hub Capture app, and uses those videos to train robots.',
  },
  {
    question: 'Is Hub Data legit?',
    answer:
      'Hub Data is a registered US company (Hub Data, Inc., Delaware) with public terms, ID verification and in-app payouts. Joining is free: nobody may charge you a fee to participate. As with any gig, pay depends on approved work and is not guaranteed.',
  },
  {
    question: 'Can I join Hub Data from the United States?',
    answer: `Yes. Hub is starting operations in the US with the same Hub Capture app and the same sign-up link. Create your free account with invite code ${REFERRAL_CODE}, download Hub Capture and check which tasks are available in your area.`,
  },
  {
    question: 'How much does Hub Data pay?',
    answer:
      'Hub pays per approved recording hour. Each task shows its own rate inside the Hub Capture app, and rates change often. Only time that passes the quality check counts. It is not a salary.',
  },
  {
    question: 'Are Hub, Hub Data, Hub Labs, Hub Robotics and Hub Capture the same?',
    answer:
      'They are names from the same company. Hub Data, Inc. is the legal name, Hub is the brand, Hub Labs / Hub Robotics refer to the robotics side, and Hub Capture is the app you record with.',
  },
  {
    question: 'Is this the official Hub Data website?',
    answer:
      'No. This is an independent guide run by a participant who shares an invite code. It is not run, endorsed or sponsored by Hub Data, Inc. Official information is at hub.xyz.',
  },
]

export default function HubDataEn() {
  return (
    <IntlArtigo
      idioma="en"
      pagina="hubData"
      title={title}
      description={description}
      eyebrow="Hub Data"
      heading="Hub Data: what Hub is and how to join in the US"
      intro={
        <p>
          <strong>Hub Data</strong>, usually just called <strong>Hub</strong>, pays everyday people to record real tasks with their phone and uses
          those videos to train robots. This guide explains what the company does, how the <strong>Hub Capture</strong> app works, how pay works and
          how to sign up from the United States. <em>Independent guide, not Hub&apos;s official website.</em>
        </p>
      }
      toc={[
        { id: 'what', label: 'What is Hub Data' },
        { id: 'names', label: 'Hub, Hub Data, Hub Labs, Hub Capture' },
        { id: 'how', label: 'How it works' },
        { id: 'pay', label: 'How pay works' },
        { id: 'legit', label: 'Is it legit?' },
        { id: 'us', label: 'Joining from the US' },
      ]}
      faqs={faqs}
      relacionadas={[
        { pagina: 'ganharGravando', titulo: 'Get paid to record videos for AI', resumo: 'Why companies pay for first-person videos and what the work looks like.' },
        { pagina: 'hubRobotics', titulo: 'Hub Labs (Hub Robotics)', resumo: 'The company behind the Hub Capture app.' },
        { pagina: 'convide', titulo: 'Invite & Earn', resumo: 'How referrals work and where to find your invite link.' },
      ]}
    >
      <h2 id="what">What is Hub Data</h2>
      <p>
        On its{' '}
        <a href={HUB_OFICIAL_URL} target="_blank" rel="noopener noreferrer">
          official website (hub.xyz)
        </a>
        , Hub describes itself as a provider of data for <strong>physical AI</strong>: first-person (<strong>egocentric</strong>) videos of people
        doing real tasks, plus robot teleoperation data. Robotics teams use it to teach humanoids, mobile manipulators and grippers to work in real
        homes and workplaces. Hub also publishes open datasets for researchers, such as HubEgo.
      </p>
      <p>To collect thousands of hours of real-world video, Hub pays the people who record it. That is where you come in.</p>

      <h2 id="names">Hub, Hub Data, Hub Labs, Hub Robotics and Hub Capture</h2>
      <ul>
        <li>
          <strong>Hub Data, Inc.</strong>: the legal name of the company (Delaware, USA).
        </li>
        <li>
          <strong>Hub</strong>: the brand used on hub.xyz and in the app.
        </li>
        <li>
          <strong>Hub Labs</strong> (the newer name, at{' '}
          <a href={HUB_LABS_URL} target="_blank" rel="noopener noreferrer">
            hublabs.com
          </a>
          ) / <strong>Hub Robotics</strong>: the robotics and research side.
        </li>
        <li>
          <strong>Hub Capture</strong> (also called the Hub app): the Android and iPhone app where you pick tasks, record and track approved hours.
        </li>
      </ul>

      <h2 id="how">How Hub Data works for people who record</h2>
      <ol>
        <li>Create a free account and download the Hub Capture app.</li>
        <li>Pick a task: at home (cooking, tidying, laundry) or at work, with permission from the place.</li>
        <li>Record the whole task with your phone mounted on your head, hands free.</li>
        <li>Your video goes through a quality check. Approved hours are added to your balance.</li>
        <li>Cash out in the app once your balance is released.</li>
      </ol>

      <h2 id="pay">How pay works</h2>
      <p>
        Hub pays <strong>per approved recording hour</strong>. Every task shows its own rate inside the Hub Capture app, and rates change as projects
        open and close. It is not a job or a salary, and earnings are not guaranteed: they depend on available tasks and on how much of your footage is
        approved. Always check the current rate in the app before you record.
      </p>

      <h2 id="legit">Is Hub Data legit?</h2>
      <p>
        Hub Data, Inc. is a US company with public terms of use, identity verification for participants and payouts inside the app. Signing up is
        free, and <strong>no one is allowed to charge you a fee to join</strong>. If someone asks you to pay, it is a scam: report it to Hub support.
        Videos are used to train AI and robots, not for advertising.
      </p>

      <h2 id="us">Joining Hub Data from the United States</h2>
      <p>
        Hub is starting operations in the US with the same app and sign-up flow. Create your free account with the{' '}
        <a href={SIGNUP_URL} target="_blank" rel="noopener noreferrer">
          sign-up link (invite code {REFERRAL_CODE} already applied)
        </a>
        , install Hub Capture from the App Store or Google Play, and see which tasks are open where you live. New to this kind of work? Read{' '}
        <a href={PAGINAS_TRADUZIDAS.ganharGravando.en}>how getting paid to record videos for AI works</a>.
      </p>
    </IntlArtigo>
  )
}
