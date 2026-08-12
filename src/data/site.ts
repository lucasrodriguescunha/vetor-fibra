// ─────────────────────────────────────────────────────────────
//  Edite este arquivo para trocar textos, planos, preços e links.
//  Nenhum outro arquivo precisa ser alterado para publicar o site.
// ─────────────────────────────────────────────────────────────

export const empresa = {
  nome: 'Vetor Fibra',
  slogan: 'Internet 100% fibra óptica',
  descricao:
    'Provedor regional de internet fibra óptica com instalação gratuita, suporte humanizado e planos sem fidelidade.',
  razaoSocial: 'Vetor Telecomunicações LTDA',
  cnpj: '99.999.999/0001-99',
  desde: 2012,
  endereco: 'Rua Nome da Rua, 999, Centro — Cidade/UF',
  telefone: '(62) 99825-0433',
  telefoneLink: 'tel:+5562998250433',
  whatsapp: 'https://wa.me/5562998250433',
  email: 'contato@vetorfibra.com.br',
  areaCliente: 'https://central.vetorfibra.com.br',
  segundaVia: 'https://central.vetorfibra.com.br/boleto',
} as const;

export const cidades = [
  'Cidade Alta / UF',
  'Vila Nova / UF',
  'São Bento / UF',
  'Distrito Industrial / UF',
];

export const menu = [
  { label: 'Planos', href: '#planos' },
  { label: 'Cobertura', href: '#cobertura' },
  { label: 'Quem somos', href: '#institucional' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Dúvidas', href: '#duvidas' },
];

export type Plano = {
  velocidade: number;
  nome: string;
  preco: string;
  centavos: string;
  perfil: string;
  destaque?: boolean;
  beneficios: string[];
};

export const planos: Plano[] = [
  {
    velocidade: 100,
    nome: 'Essencial',
    preco: '99',
    centavos: ',90',
    perfil: 'Para navegar, assistir em HD e usar redes sociais em até 8 aparelhos.',
    beneficios: ['Wi‑Fi 6 incluso', 'Instalação gratuita', 'Sem fidelidade'],
  },
  {
    velocidade: 350,
    nome: 'Turbo',
    preco: '149',
    centavos: ',90',
    perfil: 'Para streaming em 4K, home office e videochamadas ao mesmo tempo.',
    destaque: true,
    beneficios: [
      'Wi‑Fi 6 incluso',
      'Instalação gratuita',
      'Sem fidelidade',
      'IP fixo opcional',
    ],
  },
  {
    velocidade: 750,
    nome: 'Ultra',
    preco: '199',
    centavos: ',90',
    perfil: 'Para jogos online, uploads pesados e casas com muitos dispositivos.',
    beneficios: [
      'Wi‑Fi 6 Mesh incluso',
      'Instalação gratuita',
      'Sem fidelidade',
      'Prioridade no suporte',
    ],
  },
];

export const diferenciais = [
  {
    titulo: 'Fibra até dentro de casa',
    texto:
      'Sem cabo de cobre no meio do caminho. O sinal chega igual ao que sai da nossa central.',
  },
  {
    titulo: 'Suporte que atende',
    texto:
      'Time local, 24 horas por dia. Você fala com uma pessoa da sua cidade, não com um robô.',
  },
  {
    titulo: 'Visita técnica em 24h',
    texto:
      'Abriu chamado, o técnico vai. Sem janela de espera de uma semana inteira.',
  },
];

export const indicadores = [
  { valor: '9,4', unidade: '/10', label: 'Satisfação dos clientes' },
  { valor: '<8', unidade: 'ms', label: 'Latência média na rede' },
  { valor: '99,7', unidade: '%', label: 'Disponibilidade em 2025' },
  { valor: '24h', unidade: '', label: 'Prazo médio de instalação' },
];

export const depoimentos = [
  {
    texto:
      'Troquei porque caía toda semana. Aqui a conexão é estável, a velocidade é exatamente a contratada e o atendimento responde na hora. Já indiquei para meia rua.',
    nome: 'Juliana M.',
    bairro: 'Cidade Alta',
    desde: 'Cliente desde dez/2024',
  },
  {
    texto:
      'Trabalho com edição de vídeo e subo arquivo grande todo dia. O upload aguenta sem travar e o suporte técnico resolve rápido quando preciso.',
    nome: 'Lucas R.',
    bairro: 'Vila Nova',
    desde: 'Cliente desde dez/2024',
  },
  {
    texto:
      'O que mais gostei foi não ter fidelidade. Contratei sem medo e continuo até hoje porque não tive motivo para sair.',
    nome: 'Marcos A.',
    bairro: 'São Bento',
    desde: 'Cliente desde mar/2025',
  },
];

export const institucional = {
  texto: [
    `A ${empresa.nome} nasceu em ${empresa.desde} com uma rede própria de fibra óptica construída bairro a bairro. Hoje conectamos mais de 12 mil casas e empresas na região, com equipe técnica local e central de atendimento na própria cidade.`,
    'Não vendemos velocidade no papel. Cada plano é entregue com a banda contratada em horário de pico, medida pela nossa própria rede e auditada mensalmente.',
  ],
  missao:
    'Levar conexão rápida, estável e honesta para todo mundo na região, entregando o que foi contratado e tratando cada cliente como vizinho.',
  visao:
    'Ser o provedor mais bem avaliado do estado pela experiência de quem usa a internet todo dia.',
};

export const faq = [
  {
    pergunta: 'Qual velocidade é a ideal para a minha casa?',
    resposta:
      'Depende de quantas pessoas usam ao mesmo tempo. Até 4 aparelhos com navegação e streaming em HD, 100 megas dá conta. Home office, aulas online e TV em 4K juntos pedem 350 megas. Jogos online, uploads grandes e casas cheias funcionam melhor com 750 megas.',
  },
  {
    pergunta: 'A instalação é cobrada?',
    resposta:
      'Não. A instalação e o roteador Wi‑Fi 6 estão inclusos em todos os planos. Depois da contratação, agendamos a visita técnica em até 24 horas úteis.',
  },
  {
    pergunta: 'Tem fidelidade no contrato?',
    resposta:
      'Nenhum plano tem fidelidade. Você pode cancelar quando quiser, sem multa. Só pedimos a devolução dos equipamentos, que são de comodato.',
  },
  {
    pergunta: 'O suporte funciona de madrugada?',
    resposta:
      'Sim. O suporte técnico atende 24 horas por dia, todos os dias, por telefone e WhatsApp. Fora do horário comercial o atendimento é feito pela equipe de plantão da nossa central.',
  },
  {
    pergunta: 'Por que fibra óptica é melhor?',
    resposta:
      'A fibra leva o sinal em luz, sem interferência elétrica e sem perda ao longo do percurso. Na prática: mais estabilidade em dia de chuva, upload tão rápido quanto o download e latência baixa para jogos e videochamadas.',
  },
  {
    pergunta: 'E se a internet cair?',
    resposta:
      'Nossa rede tem rotas redundantes e monitoramento 24 horas. Se houver queda, o time é acionado automaticamente e você recebe a previsão de retorno por WhatsApp. Manutenções programadas são avisadas com antecedência.',
  },
];

export const redes = [
  { nome: 'Instagram', href: 'https://instagram.com' },
  { nome: 'Facebook', href: 'https://facebook.com' },
  { nome: 'YouTube', href: 'https://youtube.com' },
];
