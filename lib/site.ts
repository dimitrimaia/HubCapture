export const REFERRAL_CODE = 'VEMHUB'
export const PARTNER_TAGLINE = 'Site independente'

export const SIGNUP_URL = 'https://app.hub.xyz/r/VEMHUB'
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=xyz.hub.mobile&hl=pt_BR'
export const APP_STORE_URL = 'https://apps.apple.com/br/app/hub-capture/id6772285040'
/** Lojas sem país fixo, para as páginas em inglês e espanhol (EUA e outros países). */
export const PLAY_STORE_URL_INTL = 'https://play.google.com/store/apps/details?id=xyz.hub.mobile'
export const APP_STORE_URL_INTL = 'https://apps.apple.com/us/app/hub-capture/id6772285040'
export const APP_STORE_ID = '6772285040'
export const INSTAGRAM_URL = 'https://instagram.com/hubcapture'
export const WHATSAPP_COMMUNITY_URL = 'https://chat.whatsapp.com/LdeRzU2TCBm4q4DuyKgzRR'
export const HUBCAP_URL = 'https://www.mercadolivre.com.br/up/MLBU5339859880'

export const CADASTRO_PATH = '/cadastro'
export const TUTORIAIS_PATH = '/tutoriais'
export const GUIA_PATH = '/hub-capture-app'
export const QUANTO_PAGA_PATH = '/hub-data-quanto-paga'
export const CONFIAVEL_PATH = '/hub-data-e-confiavel'
export const TREINAR_IA_PATH = '/ganhar-dinheiro-treinando-ia'
export const HUB_ROBOTICS_PATH = '/hub-robotics'
export const HUB_OFICIAL_URL = 'https://hub.xyz'
/** Nome novo que a Hub usa para a parte de robótica (link no topo do hub.xyz). */
export const HUB_LABS_URL = 'https://hublabs.com'

// Domínio oficial fixo: canonical, sitemap e Open Graph sempre apontam para hubcapture.app
// (nunca para o *.vercel.app), senão o Google indexa o domínio errado.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://hubcapture.app'

/** Só a produção é indexável; previews da Vercel e dev local ficam com noindex. */
export const IS_INDEXABLE = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === 'production' : process.env.NODE_ENV === 'production'

/** Número do atendimento (só dígitos, com DDI). Vem da Vercel: NEXT_PUBLIC_WHATSAPP_ATENDIMENTO. */
export const WHATSAPP_ATENDIMENTO = (process.env.NEXT_PUBLIC_WHATSAPP_ATENDIMENTO ?? '').replace(/\D/g, '')

export const HUB_DASHBOARD_URL = 'https://app.hub.xyz/train'

export const faqs = [
  {
    question: 'O que é o Hub Capture?',
    answer:
      'Hub Capture é o app oficial da Hub (Hub Data) para gravar tarefas em primeira pessoa com o celular e ganhar por hora aprovada. Também é chamado de Hub App. Você instala o app, grava a tarefa com o celular preso na cabeça e acompanha os pagamentos pelo painel. Além das tarefas do próprio Hub Capture, você pode vincular o app Minute para liberar tarefas extras, somadas no mesmo saldo.',
  },
  {
    question: 'Onde baixar o app Hub Capture?',
    answer:
      'O Hub Capture (Hub App) é gratuito no Google Play para Android e na App Store para iPhone. Os links oficiais de download estão no menu e no rodapé deste site.',
  },
  {
    question: 'O que é o Minute e como vinculo ao Hub Capture?',
    answer:
      'O Minute é um segundo app com mais tarefas pagas da Hub. No painel do Hub Capture, em "Gravar e ganhar" → "Vincule sua conta do Minute", copie o e-mail e o código de convite pessoal, baixe o Minute pelos botões do painel e entre (ou cadastre-se uma única vez) com esse mesmo e-mail e código. Não crie uma segunda conta. A vinculação aparece em até cerca de 20 minutos após a primeira gravação.',
  },
  {
    question: 'O que é a Hub Data?',
    answer:
      'A Hub (também conhecida como Hub Data ou HubData) é uma startup de inteligência artificial com sede em São Francisco e escritório em São Paulo. A plataforma paga pessoas reais para gravar tarefas do dia a dia em primeira pessoa, com o celular preso a uma faixa de cabeça. Esses vídeos viram dados de treino para robôs e modelos de IA.',
  },
  {
    question: 'Quanto a Hub Data paga por hora?',
    answer:
      'De R$ 10 a R$ 75 por hora aprovada, conforme a tarefa, em casa (modo Residencial) ou em atividades profissionais (modo Comercial). Só o tempo aprovado na verificação de qualidade é pago. O valor de cada tarefa aparece no app e pode mudar.',
  },
  {
    question: 'O que é o código VEMHUB?',
    answer:
      'VEMHUB é o nosso código de convite para se cadastrar na Hub. Ao criar sua conta com o código VEMHUB, você entra com acesso ao Starter Kit grátis e participa dos sorteios exclusivos divulgados neste site.',
  },
  {
    question: 'Como recebo o pagamento?',
    answer:
      'O tempo aprovado entra no seu saldo e você saca via PIX ou transferência bancária, conforme o calendário de pagamentos semanais mostrado na sua conta.',
  },
  {
    question: 'Preciso pagar alguma coisa para participar?',
    answer:
      'Não. O cadastro é gratuito e o Starter Kit (faixa de cabeça e suporte para celular) é enviado sem custo, mas pode demorar a chegar. Quem preferir pode comprar o Suporte HubCap (boné com suporte), que é opcional e chega bem mais rápido. Você não precisa indicar amigos, assistir anúncios nem comprar nada para receber.',
  },
  {
    question: 'Preciso aparecer nos vídeos ou ter seguidores?',
    answer:
      'Não. A câmera fica na altura dos olhos e grava suas mãos e a tarefa, não o seu rosto. Os vídeos não são publicados em redes sociais, então seguidores e curtidas não importam.',
  },
  {
    question: 'Qual celular preciso para gravar?',
    answer:
      'Um smartphone Android ou iPhone com câmera traseira em bom estado, espaço livre de armazenamento e bateria carregada. Você grava pelo app Hub Capture (App Store e Google Play) e também pode gravar tarefas extras no app Minute.',
  },
  {
    question: 'Posso gravar no meu trabalho?',
    answer:
      'Sim, no modo Comercial. Grave atividades profissionais reais durante o expediente, sempre com autorização do responsável pelo local. A plataforma tem mais de 100 tarefas em 14 setores, como construção, manutenção, oficina, varejo, restaurantes e limpeza.',
  },
]
