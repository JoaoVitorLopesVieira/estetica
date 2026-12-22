export const WHATSAPP_NUMBER = '5561991789389';
export const WHATSAPP_DISPLAY = '(61) 99178-9389';
export const INSTAGRAM_HANDLE = '@imperiumcar_';
export const INSTAGRAM_URL = 'https://www.instagram.com/imperiumcar_/';
export const LOCATION_DISPLAY = 'Arinos — Minas Gerais';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const IMAGES = {
  hero: '/src/assets/images/hero_imperium_car_1797971659674.jpg',
  about: '/src/assets/images/about_imperium_detail_1797971660058.jpg',
  serviceWaxing: '/src/assets/images/srv_enceramento_automotivo_1797972497538.jpg',
  serviceUpholstery: '/src/assets/images/srv_higienizacao_estofados_1797972498434.jpg',
  serviceInteriorDetail: '/src/assets/images/srv_lavagem_detalhada_interna_1797972497789.jpg',
  servicePlastics: '/src/assets/images/srv_revitalizacao_plasticos_1797972499037.jpg',
  serviceEngine: '/src/assets/images/srv_limpeza_motor_1797972498815.jpg',
  serviceHeadlights: '/src/assets/images/srv_revitalizacao_farois_1797972499664.jpg',
  qualityShowcase: '/src/assets/images/quality_finish_showcase_1797971662660.jpg',
} as const;

export const NAV_ITEMS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Importância', href: '#importancia' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Contato', href: '#contato' },
] as const;

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  whatsappMessage: string;
  icon: 'shield' | 'sofa' | 'brush' | 'layers' | 'gauge' | 'sun';
  isComparison?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'enceramento-automotivo',
    index: '01',
    title: 'Enceramento Automotivo',
    description:
      'Proteção e cuidado para a pintura do seu veículo. O enceramento proporciona brilho, melhora a aparência da lataria e ajuda a proteger a superfície contra agentes externos, conforme o produto utilizado.',
    image: IMAGES.serviceWaxing,
    imageAlt:
      'Profissional realizando o enceramento da lataria de um carro preto com reflexos brilhantes e aplicador de microfibra',
    whatsappMessage: 'Olá! Gostaria de solicitar um orçamento para enceramento automotivo.',
    icon: 'shield',
  },
  {
    id: 'higienizacao-de-estofados',
    index: '02',
    title: 'Higienização de Estofados',
    description:
      'Elimine o acúmulo de sujeiras e resíduos dos bancos e estofados do seu veículo. Uma limpeza cuidadosa que contribui para um ambiente interno mais agradável, limpo e confortável.',
    image: IMAGES.serviceUpholstery,
    imageAlt:
      'Profissional realizando higienização de banco automotivo com equipamento extrator mostrando o processo de limpeza',
    whatsappMessage: 'Olá! Tenho interesse na higienização dos estofados.',
    icon: 'sofa',
  },
  {
    id: 'lavagem-detalhada-interna',
    index: '03',
    title: 'Lavagem Detalhada Interna',
    description:
      'Uma limpeza minuciosa de cada detalhe da parte interna do veículo. Cuidamos das superfícies, cantos e áreas de difícil acesso para proporcionar um interior muito mais limpo e bem cuidado.',
    image: IMAGES.serviceInteriorDetail,
    imageAlt:
      'Profissional realizando limpeza detalhada com pincel macio no painel e console central de um veículo',
    whatsappMessage: 'Olá! Gostaria de saber mais sobre a lavagem detalhada interna.',
    icon: 'brush',
  },
  {
    id: 'revitalizacao-de-plasticos',
    index: '04',
    title: 'Revitalização de Plásticos',
    description:
      'Recupere a aparência dos acabamentos plásticos do seu veículo. O tratamento adequado ajuda a devolver uma aparência mais uniforme, renovada e bem conservada às superfícies.',
    image: IMAGES.servicePlastics,
    imageAlt:
      'Comparativo ilustrativo antes e depois de acabamento plástico automotivo mostrando recuperação visual da superfície',
    whatsappMessage: 'Olá! Tenho interesse na revitalização dos plásticos.',
    icon: 'layers',
    isComparison: true,
  },
  {
    id: 'limpeza-de-motor',
    index: '05',
    title: 'Limpeza de Motor',
    description:
      'A limpeza cuidadosa do compartimento do motor contribui para manter essa área organizada e livre do acúmulo de sujeira. O procedimento deve respeitar os componentes e as recomendações de segurança de cada veículo.',
    image: IMAGES.serviceEngine,
    imageAlt:
      'Profissional realizando limpeza cuidadosa do compartimento do motor com pincel e pano de microfibra',
    whatsappMessage: 'Olá! Gostaria de solicitar uma limpeza de motor.',
    icon: 'gauge',
  },
  {
    id: 'revitalizacao-de-farois',
    index: '06',
    title: 'Revitalização de Faróis',
    description:
      'Recupere a aparência dos faróis desgastados e opacos. A revitalização adequada ajuda a melhorar a transparência das lentes e a apresentação visual do veículo.',
    image: IMAGES.serviceHeadlights,
    imageAlt:
      'Comparativo ilustrativo antes e depois de farol automotivo destacando melhora na transparência da lente',
    whatsappMessage: 'Olá! Tenho interesse na revitalização dos faróis.',
    icon: 'sun',
    isComparison: true,
  },
];

export interface ImportancePoint {
  number: string;
  title: string;
  description: string;
}

export const IMPORTANCE_POINTS: ImportancePoint[] = [
  {
    number: '01',
    title: 'Preservação da pintura',
    description:
      'A remoção adequada de sujeiras e contaminantes ajuda a conservar a pintura e a aparência do veículo.',
  },
  {
    number: '02',
    title: 'Higiene e saúde',
    description:
      'A limpeza interna ajuda a reduzir o acúmulo de poeira, resíduos e sujeiras no ambiente em que você passa boa parte do seu tempo.',
  },
  {
    number: '03',
    title: 'Conservação do veículo',
    description:
      'A manutenção periódica da limpeza contribui para preservar diferentes superfícies e materiais do automóvel.',
  },
  {
    number: '04',
    title: 'Valorização',
    description:
      'Um veículo bem cuidado transmite zelo e pode contribuir para uma melhor apresentação na hora da revenda.',
  },
  {
    number: '05',
    title: 'Conforto e satisfação',
    description:
      'Dirigir um veículo limpo proporciona uma experiência mais agradável.',
  },
];

export interface DifferentialItem {
  id: string;
  title: string;
  description: string;
}

export const DIFFERENTIALS: DifferentialItem[] = [
  {
    id: 'experiencia',
    title: 'Mais de 6 anos de experiência',
    description: 'Conhecimento e dedicação ao cuidado automotivo.',
  },
  {
    id: 'domicilio',
    title: 'Atendimento a domicílio',
    description: 'Mais comodidade, sem precisar sair de casa.',
  },
  {
    id: 'detalhes',
    title: 'Atenção aos detalhes',
    description: 'Compromisso com a qualidade em cada atendimento.',
  },
  {
    id: 'cliente',
    title: 'Compromisso com o cliente',
    description: 'Atendimento profissional e preocupação com a satisfação.',
  },
];

export const MOBILE_STEPS = [
  {
    number: '01',
    title: 'Solicite pelo WhatsApp',
    description: 'Envie uma mensagem informando o seu veículo e o serviço desejado.',
  },
  {
    number: '02',
    title: 'Combine dia e local',
    description: 'Alinhamos o melhor horário em sua residência ou endereço de preferência em Arinos/MG.',
  },
  {
    number: '03',
    title: 'Cuidado sem deslocamento',
    description: 'Levamos a lavagem móvel até você, com praticidade e atenção em cada etapa.',
  },
];
