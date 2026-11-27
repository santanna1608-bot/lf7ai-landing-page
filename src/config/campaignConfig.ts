/**
 * Configuração centralizada da campanha LF7AI.
 *
 * Atualize neste arquivo:
 * - Dados da marca, slogan, logo opcional e contato de WhatsApp
 * - Variante da headline ("pre-selected" para empresas convidadas ou "public" para divulgação aberta)
 * - Condições comerciais (custo obrigatório, gratuidade apenas na criação, parceria oficial Wix)
 * - Lista de projetos do portfólio (imagens, descrições e links reais)
 * - Depoimentos reais e autorizados (a seção só aparece quando houver itens neste array)
 * - Perguntas e respostas do FAQ
 */

export type HeadlineVariant = 'pre-selected' | 'public';

export interface PortfolioProject {
  id: string;
  segment: string;
  title: string;
  description: string;
  liveUrl?: string;
  isDemo: boolean;
  imageSrc: string;
  imageAlt: string;
  mockup: {
    domainLabel: string;
    brandName: string;
    heroTagline: string;
    primaryActionLabel: string;
    secondaryInfo: string;
  };
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  businessName: string;
  segment: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CampaignConfig {
  brand: {
    name: string;
    slogan: string;
    /** Opcional: informe o caminho da imagem da logomarca horizontal (ex.: "/logo-lf7ai.png") para exibi-la no rodapé. */
    logoImageUrl?: string;
    logoAlt: string;
  };
  contact: {
    personName: string;
    whatsappDisplay: string;
    whatsappUrl: string;
    ctaLabel: string;
    heroSupportLine: string;
  };
  /**
   * Escolha qual versão da headline exibir por padrão:
   * - "pre-selected": para links enviados diretamente às empresas selecionadas
   * - "public": para divulgação pública e aberta
   */
  headlineVariant: HeadlineVariant;
  heroVariants: Record<
    HeadlineVariant,
    {
      headline: string;
      subheadline: string;
    }
  >;
  heroPreview: {
    desktopImageSrc: string;
    desktopImageAlt: string;
    mobileImageSrc: string;
    mobileImageAlt: string;
    caption: string;
    desktopMockup: {
      domainLabel: string;
      brandName: string;
      headline: string;
      ctaLabel: string;
      hoursLabel: string;
    };
    mobileMockup: {
      brandName: string;
      headline: string;
      ctaLabel: string;
    };
  };
  commercialConditions: {
    /**
     * Se a gratuidade se limitar apenas à criação do site, defina como true.
     * A cópia ajusta automaticamente o destaque para "criação gratuita de site na Wix".
     */
    freeCreationOnly: boolean;
    /**
     * Se houver qualquer custo obrigatório para receber o que é anunciado,
     * preencha esta frase para exibi-la de forma clara próximo ao primeiro CTA.
     */
    mandatoryCostNotice: string;
    /**
     * Exiba "Parceiro oficial da Wix" e a marca Wix no rodapé apenas quando a parceria
     * e a autorização de uso estiverem formalmente confirmadas.
     */
    wixPartnerConfirmed: boolean;
    platformAttribution: string;
  };
  portfolio: {
    heading: string;
    subtitle: string;
    projects: PortfolioProject[];
  };
  benefits: {
    heading: string;
    intro: string;
    items: Array<{
      number: string;
      title: string;
      description: string;
    }>;
    audienceNote: string;
  };
  howItWorks: {
    heading: string;
    steps: Array<{
      number: string;
      title: string;
      description: string;
    }>;
  };
  testimonialsSection: {
    heading: string;
    /** Adicione aqui apenas depoimentos reais e autorizados pelos clientes. */
    items: TestimonialItem[];
  };
  faq: {
    heading: string;
    subtitle: string;
    directContactTitle: string;
    directContactText: string;
    items: FaqItem[];
  };
  closing: {
    heading: string;
    text: string;
    signature: string;
    portraitSrc: string;
    portraitAlt: string;
  };
}

export const WHATSAPP_URL =
  'https://wa.me/5521981062423?text=Ol%C3%A1%2C%20Luiz%21%20Vi%20a%20p%C3%A1gina%20da%20LF7AI%20e%20quero%20resgatar%20meu%20site%20gratuito.%20O%20nome%20da%20minha%20empresa%20%C3%A9%20';

export const campaignConfig: CampaignConfig = {
  brand: {
    name: 'LF7AI',
    slogan: 'Sites inteligentes para grandes histórias',
    logoImageUrl: '/images/logo-lf7ai.png',
    logoAlt: 'LF7AI — Sites inteligentes para grandes histórias · Parceiro oficial da Wix',
  },
  contact: {
    personName: 'Luiz Fernando Santana',
    whatsappDisplay: '(21) 98106-2423',
    whatsappUrl: WHATSAPP_URL,
    ctaLabel: 'Quero resgatar o meu site gratuito',
    heroSupportLine: 'Atendimento direto com Luiz Fernando Santana.',
  },
  headlineVariant: 'pre-selected',
  heroVariants: {
    'pre-selected': {
      headline: 'Sua empresa foi pré-selecionada para ganhar um site gratuito.',
      subheadline:
        'A LF7AI selecionou seu negócio para receber um site criado na Wix. Clique abaixo para falar comigo pelo WhatsApp, conhecer o que está incluído e resgatar sua oferta.',
    },
    public: {
      headline: 'Seu negócio local pode ganhar um site gratuito criado na Wix.',
      subheadline:
        'A LF7AI desenvolve sites sob medida na Wix para negócios locais. Clique abaixo para falar comigo pelo WhatsApp, consultar a disponibilidade e conhecer o que está incluído na oferta.',
    },
  },
  heroPreview: {
    desktopImageSrc: '/images/portfolio-pizzaria.jpg',
    desktopImageAlt:
      'Prévia demonstrativa em computador de um site de pizzaria artesanal com cardápio e botão de pedidos',
    mobileImageSrc: '/images/hero-mobile-bistro.jpg',
    mobileImageAlt:
      'Prévia demonstrativa em celular de um site de restaurante local com acesso direto ao WhatsApp',
    caption: 'Projeto demonstrativo · Visualização em computador e celular',
    desktopMockup: {
      domainLabel: 'don-giovanni.com.br',
      brandName: 'Don Giovanni',
      headline: 'Forno a lenha, massa de longa fermentação',
      ctaLabel: 'Pedir no WhatsApp',
      hoursLabel: 'Ter a Dom · 18h às 23h',
    },
    mobileMockup: {
      brandName: 'Don Giovanni',
      headline: 'Peça direto pelo WhatsApp',
      ctaLabel: 'Ver cardápio',
    },
  },
  commercialConditions: {
    freeCreationOnly: false,
    mandatoryCostNotice: '',
    wixPartnerConfirmed: true,
    platformAttribution:
      'A LF7AI é responsável pela oferta. Os sites são criados na plataforma Wix.',
  },
  portfolio: {
    heading: 'Imagine seus clientes encontrando tudo isso no seu site',
    subtitle:
      'Do cardápio ao agendamento, veja como cada projeto pode facilitar o próximo passo do cliente.',
    projects: [
      {
        id: 'pizzaria',
        segment: 'Pizzaria',
        title: 'Don Giovanni Pizzaria',
        description: 'Cardápio, sabores e caminho direto para pedidos.',
        liveUrl: 'https://dongiovanni.netlify.app/',
        isDemo: false,
        imageSrc: '/images/portfolio-pizzaria.jpg',
        imageAlt:
          'Apresentação visual do site da Pizzaria Don Giovanni com pizza artesanal em forno a lenha e destaque para o cardápio',
        mockup: {
          domainLabel: 'dongiovanni.netlify.app',
          brandName: 'Don Giovanni',
          heroTagline: 'Sabores artesanais e pedido rápido',
          primaryActionLabel: 'Ver cardápio',
          secondaryInfo: 'Delivery e retirada',
        },
      },
      {
        id: 'hamburgueria',
        segment: 'Hamburgueria',
        title: 'Hamburgueria Artesanal',
        description: 'Fotos dos lanches, combos e acesso rápido ao pedido.',
        liveUrl: 'https://hamburgueria-artesanal-five.vercel.app/',
        isDemo: false,
        imageSrc: '/images/portfolio-hamburgueria.jpg',
        imageAlt:
          'Apresentação visual do site de Hamburgueria Artesanal com hambúrguer duplo, batatas fritas e botão de pedido',
        mockup: {
          domainLabel: 'hamburgueria-artesanal',
          brandName: 'Brasa & Brioche',
          heroTagline: 'Lanches na brasa e combos da casa',
          primaryActionLabel: 'Fazer pedido',
          secondaryInfo: 'Cardápio digital',
        },
      },
      {
        id: 'pet-shop',
        segment: 'Pet shop',
        title: 'Estúdio Pet & Banho',
        description: 'Serviços de banho e tosa, localização e agendamento.',
        isDemo: true,
        imageSrc: '/images/portfolio-petshop.jpg',
        imageAlt:
          'Projeto demonstrativo de site para pet shop com golden retriever recém-tosado em ambiente acolhedor',
        mockup: {
          domainLabel: 'projeto-demonstrativo',
          brandName: 'Cão & Carinho',
          heroTagline: 'Banho, tosa e cuidado com hora marcada',
          primaryActionLabel: 'Agendar horário',
          secondaryInfo: 'Localização e serviços',
        },
      },
      {
        id: 'imobiliaria',
        segment: 'Imobiliária',
        title: 'Vitrine de Imóveis',
        description: 'Imóveis em destaque, fotos e contato com o corretor.',
        isDemo: true,
        imageSrc: '/images/portfolio-imobiliaria.jpg',
        imageAlt:
          'Projeto demonstrativo de site para imobiliária exibindo sala contemporânea iluminada com vista para jardim',
        mockup: {
          domainLabel: 'projeto-demonstrativo',
          brandName: 'Horizonte Imóveis',
          heroTagline: 'Seleção de imóveis para morar ou investir',
          primaryActionLabel: 'Falar com corretor',
          secondaryInfo: 'Compra e locação',
        },
      },
    ],
  },
  benefits: {
    heading: 'Quando alguém pesquisa sua empresa, o que encontra?',
    intro:
      'Seu site pode reunir, em um só endereço, as informações que o cliente procura antes de visitar, comprar, pedir um orçamento ou agendar.',
    items: [
      {
        number: '01',
        title: 'Mostre o que você oferece',
        description: 'Apresente serviços, fotos, produtos ou cardápio.',
      },
      {
        number: '02',
        title: 'Facilite o contato',
        description: 'Ajude o visitante a chegar ao seu WhatsApp com poucos cliques.',
      },
      {
        number: '03',
        title: 'Responda às dúvidas mais comuns',
        description: 'Deixe horários, endereço e área de atendimento fáceis de encontrar.',
      },
    ],
    audienceNote:
      'Oferta voltada a negócios locais, como restaurantes, lojas de bairro, pet shops, imobiliárias, clínicas, salões e prestadores de serviços.',
  },
  howItWorks: {
    heading: 'Como resgatar seu site gratuito',
    steps: [
      {
        number: '01',
        title: 'Chame no WhatsApp',
        description: 'Fale diretamente com Luiz Fernando Santana.',
      },
      {
        number: '02',
        title: 'Apresente seu negócio',
        description:
          'Diga o nome da empresa, o segmento e o que gostaria de destacar no site.',
      },
      {
        number: '03',
        title: 'Alinhe a criação',
        description: 'Confira o que está incluído e combine os próximos passos.',
      },
    ],
  },
  testimonialsSection: {
    heading: 'O que dizem os clientes da LF7AI',
    items: [],
  },
  faq: {
    heading: 'Dúvidas frequentes',
    subtitle:
      'Pontos essenciais sobre a oferta. Para qualquer detalhe específico do seu negócio, fale diretamente com Luiz Fernando pelo WhatsApp.',
    directContactTitle: 'Ficou com alguma dúvida específica?',
    directContactText:
      'Envie uma mensagem rápida para confirmar o escopo, o prazo ou qualquer detalhe do seu segmento.',
    items: [
      {
        id: 'o-que-esta-incluido',
        question: 'O que está incluído no site gratuito?',
        answer:
          'A proposta inclui a criação de um site institucional ou comercial para o seu negócio na plataforma Wix, estruturado para apresentar o que você oferece e facilitar o contato pelo WhatsApp. O escopo exato de seções, páginas e materiais incluídos é confirmado diretamente com Luiz Fernando Santana no WhatsApp antes de iniciar.',
      },
      {
        id: 'dominio-plano-manutencao',
        question: 'Domínio, plano Wix e manutenção estão incluídos?',
        answer:
          'As condições relacionadas a domínio próprio, planos pagos da Wix e eventuais ajustes ou manutenção contínua variam conforme a necessidade do seu negócio e são detalhadas com transparência por Luiz Fernando Santana pelo WhatsApp antes de qualquer confirmação.',
      },
      {
        id: 'ja-tenho-site',
        question: 'Posso participar se minha empresa já tem um site?',
        answer:
          'Sim. Caso sua empresa já tenha um site desatualizado ou queira avaliar uma nova versão na Wix, basta chamar no WhatsApp e informar o endereço atual para verificar o enquadramento na oferta.',
      },
      {
        id: 'botao-whatsapp',
        question: 'O site pode ter botão de WhatsApp?',
        answer:
          'Sim. O site pode contar com botões de acesso direto ao WhatsApp da sua empresa em pontos estratégicos, facilitando pedidos, orçamentos e agendamentos com poucos cliques.',
      },
      {
        id: 'prazo-criacao',
        question: 'Qual é o prazo de criação?',
        answer:
          'O prazo depende das informações, fotos e estrutura necessárias para o seu segmento. Ao chamar Luiz Fernando no WhatsApp e apresentar o seu negócio, você recebe a previsão exata de entrega para o seu caso.',
      },
      {
        id: 'como-resgatar',
        question: 'Como faço para resgatar a oferta?',
        answer:
          'Clique em qualquer botão verde desta página para abrir a conversa no WhatsApp com Luiz Fernando Santana. Envie o nome da sua empresa, o segmento de atuação e o que deseja destacar no site para alinhar o início da criação.',
      },
    ],
  },
  closing: {
    heading: 'Vamos conversar sobre o site da sua empresa?',
    text: 'Me diga o nome do seu negócio e o que você quer apresentar aos seus clientes. Eu explico o que está incluído e como começar.',
    signature: 'Luiz Fernando Santana · LF7AI',
    portraitSrc: '/images/luiz-fernando-lf7ai.png',
    portraitAlt:
      'Luiz Fernando Santana ao lado da marca LF7AI — Sites inteligentes para grandes histórias, Parceiro oficial da Wix',
  },
};

export function getResolvedHeroCopy(config: CampaignConfig) {
  const base = config.heroVariants[config.headlineVariant];
  if (!config.commercialConditions.freeCreationOnly) {
    return base;
  }

  return {
    headline: base.headline.replace(
      'ganhar um site gratuito',
      'receber a criação gratuita de site na Wix'
    ),
    subheadline: base.subheadline.replace(
      'um site criado na Wix',
      'a criação gratuita de site na Wix'
    ),
  };
}
