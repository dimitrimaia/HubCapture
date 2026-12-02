import type { Metadata } from 'next'
import { IntlArtigo } from '@/components/intl/intl-artigo'
import { metadadosIdioma, PAGINAS_TRADUZIDAS } from '@/lib/i18n'
import { REFERRAL_CODE, SIGNUP_URL } from '@/lib/site'

const title = 'Get Paid to Record Videos for AI Training (Hub Data App, US Guide)'
const description =
  'Get paid to record first-person videos of everyday tasks with your phone and help train robots and AI. How AI training data jobs work, what you need, how pay works and how to start with the Hub Capture app.'

export const metadata: Metadata = {
  ...metadadosIdioma('ganharGravando', 'en', title, description),
  keywords: [
    'get paid to record videos',
    'get paid to train ai',
    'ai training data jobs',
    'make money recording videos',
    'make money with your phone',
    'egocentric video data collection',
    'robot training data jobs',
    'hub data app',
    'hub capture app',
  ],
}

const faqs = [
  {
    question: 'Can you really get paid to record videos for AI?',
    answer:
      'Yes. Robotics and AI companies need real-world, first-person footage of people doing everyday tasks. Hub Data pays per approved recording hour through the Hub Capture app. Pay depends on the task and on approval, so it is not guaranteed income.',
  },
  {
    question: 'What kind of videos do you record?',
    answer:
      'Everyday tasks filmed from your own point of view, with the phone mounted on your head: cooking, washing dishes, folding laundry, organizing, or work tasks at a business that allows it. Each task in the app explains exactly what to record.',
  },
  {
    question: 'What do I need to start?',
    answer:
      'A compatible Android phone or iPhone, a way to mount it on your head (Hub offers a Starter Kit), and a free Hub account. You must be 18 or older and pass identity verification before cashing out.',
  },
  {
    question: 'How much can I make?',
    answer:
      'Each task shows its own hourly rate inside the Hub Capture app, and rates change often. Only footage that passes the quality check is paid. Treat it as flexible side income, not a salary.',
  },
  {
    question: 'Is this available in the United States?',
    answer: `Hub is starting operations in the US with the same Hub Capture app and sign-up link. Create your free account with invite code ${REFERRAL_CODE} and check which tasks are open in your area.`,
  },
]

export default function GetPaidToRecordVideos() {
  return (
    <IntlArtigo
      idioma="en"
      pagina="ganharGravando"
      title={title}
      description={description}
      eyebrow="AI training jobs"
      heading="Get paid to record videos that train AI and robots"
      intro={
        <p>
          Robots learn to cook, clean and work by watching people do it. Companies like <strong>Hub Data</strong> pay everyday people to record those
          tasks from a first-person view with their phone. Here is how this kind of <strong>AI training data job</strong> works and how to start.
        </p>
      }
      toc={[
        { id: 'why', label: 'Why companies pay for videos' },
        { id: 'what', label: 'What you record' },
        { id: 'need', label: 'What you need' },
        { id: 'pay', label: 'How pay works' },
        { id: 'start', label: 'How to start' },
      ]}
      faqs={faqs}
      relacionadas={[
        { pagina: 'hubData', titulo: 'Hub Data: what it is and how to join', resumo: 'The company, the app, how pay works and whether it is legit.' },
        { pagina: 'convide', titulo: 'Invite & Earn', resumo: 'How referrals work and where to find your invite link.' },
      ]}
    >
      <h2 id="why">Why companies pay for first-person videos</h2>
      <p>
        Large language models learned from text on the internet. Robots need something that does not exist online at scale: thousands of hours of
        real people using their hands in real homes and workplaces. That footage has to be recorded, so physical-AI companies pay people to capture it.
        This is called <strong>egocentric</strong> (first-person) <strong>video data collection</strong>.
      </p>

      <h2 id="what">What you record</h2>
      <ul>
        <li>
          <strong>At home:</strong> cooking, washing dishes, folding laundry, tidying up and other daily chores.
        </li>
        <li>
          <strong>At work:</strong> real tasks in shops, kitchens, workshops and offices, with permission from whoever runs the place.
        </li>
      </ul>
      <p>
        You record the whole task from start to finish with the phone on your head, hands free. Faces, documents and private information of other
        people should stay out of the shot.
      </p>

      <h2 id="need">What you need</h2>
      <ul>
        <li>A compatible Android phone or iPhone with free storage.</li>
        <li>A head mount for the phone (Hub offers a Starter Kit).</li>
        <li>A free Hub account; you must be 18+ and verify your identity before cashing out.</li>
      </ul>

      <h2 id="pay">How pay works</h2>
      <p>
        Pay is <strong>per approved recording hour</strong>, and each task shows its own rate in the app. Footage goes through a quality check; only
        approved time is paid. Rates and available tasks change over time, so check the app before you record. It is flexible side income, not a job or
        guaranteed earnings.
      </p>

      <h2 id="start">How to start</h2>
      <ol>
        <li>
          Create your free account with the{' '}
          <a href={SIGNUP_URL} target="_blank" rel="noopener noreferrer">
            sign-up link (invite code {REFERRAL_CODE} applied)
          </a>
          .
        </li>
        <li>Download the Hub Capture app from the App Store or Google Play.</li>
        <li>Request the Starter Kit or use your own head mount.</li>
        <li>Pick a task, read the instructions and make your first recording.</li>
      </ol>
      <p>
        Want the full picture of the company first? Read <a href={PAGINAS_TRADUZIDAS.hubData.en}>Hub Data: what it is and how to join</a>.
      </p>
    </IntlArtigo>
  )
}
