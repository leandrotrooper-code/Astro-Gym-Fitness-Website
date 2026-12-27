export const siteData = {
  name: "Fort a Fit",
  tagline: "Studio Feminino de Musculação e Pilates",
  description: "Espaço exclusivo para mulheres em Piracaia com atendimento individualizado, no máximo 4 alunas por aula e protocolo completo de segurança.",
  address: "Benedito Viêira Silva, 280 - Centro - Piracaia - SP",
  phone: "(11) 99444-2840",
  whatsappUrl: "https://wa.me.",
  email: "atendimento@fortafit.com.br",
  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    twitter: "https://instagram.com",
    youtube: "https://instagram.com",
  },
};

export const socialLinks = [
  { name: "instagram", icon: "ri-instagram-fill", label: "Instagram" },
  { name: "facebook", icon: "ri-facebook-fill", label: "Facebook" },
  { name: "whatsapp", icon: "ri-whatsapp-fill", label: "WhatsApp" },
];

export const contactInfo = [
  {
    icon: "ri-map-pin-line",
    title: "Endereço",
    content: siteData.address,
    link: null,
  },
  {
    icon: "ri-whatsapp-line",
    title: "WhatsApp e Telefone",
    content: siteData.phone,
    link: siteData.whatsappUrl,
  },
  {
    icon: "ri-mail-line",
    title: "E-mail",
    content: siteData.email,
    link: `mailto:${siteData.email}`,
  },
  {
    icon: "ri-time-line",
    title: "Horário de Atendimento",
    content: ["Segunda a Sexta: 6h às 21h (com agendamento)", "Sábado: 8h às 12h"],
    link: null,
  },
];

export const navigation = [
  { name: "Início", href: "/" },
  { name: "Quem Somos", href: "/about" },
  { name: "Atividades", href: "/classes" },
  { name: "Planos", href: "/pricing" },
  { name: "Loja", href: "/loja" },
  { name: "Contato", href: "/contact" },
];

export const features = [
  {
    title: "Exclusivo para Mulheres",
    description: "Ambiente acolhedor, reservado e planejado para oferecer total privacidade e conforto às alunas.",
    icon: "ri-women-line",
  },
  {
    title: "Máximo 4 Alunas por Aula",
    description: "Atenção dedicada e acompanhamento próximo em cada sessão de treinamento para resultados reais.",
    icon: "ri-group-line",
  },
  {
    title: "Protocolo de Segurança",
    description: "Avaliação física inicial e monitoramento cardíaco, arterial e de oxigenação antes e após cada treino.",
    icon: "ri-heart-pulse-line",
  },
  {
    title: "Gestantes e Terceira Idade",
    description: "Metodologia adaptada e segura para gestantes, pós-parto e mulheres acima de 60 anos.",
    icon: "ri-shield-check-line",
  },
  {
    title: "Estacionamento Exclusivo",
    description: "Comodidade e segurança na chegada e saída do estúdio no centro de Piracaia.",
    icon: "ri-car-line",
  },
  {
    title: "Moda Fitness e Suplementos",
    description: "Linha selecionada de roupas fitness e suplementação disponível diretamente no estúdio.",
    icon: "ri-shopping-bag-3-line",
  },
];

export const classes = [
  {
    name: "Musculação Feminina",
    description: "Treinamento de força personalizado com acompanhamento próximo em grupos de até 4 alunas.",
    detailedDescription: "Programa de fortalecimento muscular e definição desenvolvido especificamente para o corpo feminino, respeitando objetivos individuais e limitações articulares com acompanhamento técnico constante.",
    duration: "60 min",
    difficulty: "Todos os Níveis",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop&q=80",
    benefits: ["Ganho de massa magra e tônus", "Aceleração do metabolismo", "Proteção articular e óssea", "Acompanhamento de até 4 alunas"],
    trainer: "Equipe Fort a Fit",
    whatToExpect: "Treino individualizado, correção postural e ambiente exclusivamente feminino",
  },
  {
    name: "Pilates",
    description: "Fortalecimento do core, flexibilidade, equilíbrio e alinhamento postural.",
    detailedDescription: "Sessões focadas no controle respiratório, fortalecimento profundo do abdômen e coluna, alívio de tensões e melhora da mobilidade geral em um espaço tranquilo.",
    duration: "50 min",
    difficulty: "Todos os Níveis",
    image: "https://unsplash.com",
    benefits: ["Melhora da postura", "Alívio de dores na coluna", "Aumento da flexibilidade", "Consciência corporal"],
    trainer: "Equipe Fort a Fit",
    whatToExpect: "Movimentos controlados, equipamentos modernos e atenção individualizada",
  },
  {
    name: "LPF (Barriga Negativa)",
    description: "Técnica postural e respiratória para tonificação abdominal e assoalho pélvico.",
    detailedDescription: "O Low Pressure Fitness combina posturas isométricas e sucção abdominal em apneia para reduzir medidas da cintura, tratar diástase e fortalecer a musculatura profunda.",
    duration: "45 min",
    difficulty: "Todos os Níveis",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&q=80",
    benefits: ["Redução da circunferência abdominal", "Auxílio na recuperação de diástase", "Fortalecimento do assoalho pélvico", "Melhora da capacidade respiratória"],
    trainer: "Equipe Fort a Fit",
    whatToExpect: "Aula guiada passo a passo com foco em respiração e postura",
  },
  {
    name: "Treino para Gestantes",
    description: "Exercícios seguros e monitorados para cada trimestre da gestação e pós-parto.",
    detailedDescription: "Acompanhamento especializado com monitoramento de pressão arterial e frequência cardíaca antes e depois de cada aula, promovendo bem-estar para a mãe e o bebê.",
    duration: "50 min",
    difficulty: "Adaptado",
    image: "https://unsplash.com",
    benefits: ["Alívio de dores lombares", "Controle de inchaço e peso", "Preparação para o parto", "Monitoramento cardíaco e arterial"],
    trainer: "Equipe Fort a Fit",
    whatToExpect: "Segurança total, ritmo respeitado e cuidado em cada fase da gestação",
  },
  {
    name: "Treino +60 Anos",
    description: "Autonomia, força, equilíbrio e saúde cardiovascular para a melhor idade.",
    detailedDescription: "Treinamento voltado à prevenção de quedas, ganho de força funcional, saúde óssea e disposição diária, sempre com aferição de sinais vitais pré e pós-sessão.",
    duration: "50 min",
    difficulty: "Adaptado",
    image: "https://unsplash.com",
    benefits: ["Prevenção de osteoporose e sarcopenia", "Mais equilíbrio e independência", "Monitoramento de oxigenação e pressão", "Ambiente acolhedor"],
    trainer: "Equipe Fort a Fit",
    whatToExpect: "Exercícios seguros, sem impacto excessivo e atenção constante",
  },
  {
    name: "Consultoria Online",
    description: "Planilha de treinos personalizada e suporte à distância com a metodologia Fort a Fit.",
    detailedDescription: "Para quem deseja treinar em casa, em viagens ou em outro horário com planejamento montado sob medida após avaliação e análise dos seus objetivos.",
    duration: "Mensal",
    difficulty: "Todos os Níveis",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=600&fit=crop&q=80",
    benefits: ["Treino sob medida no celular", "Ajustes periódicos de carga", "Suporte via WhatsApp", "Flexibilidade de horários"],
    trainer: "Equipe Fort a Fit",
    whatToExpect: "Acompanhamento remoto estruturado e orientado aos seus resultados",
  },
];

export const pricingPlans = [
  {
    name: "Musculação ou Pilates",
    price: "Sob consulta",
    period: "2x ou 3x na semana",
    features: [
      "Turmas reduzidas (máx. 4 alunas)",
      "Avaliação física inicial completa",
      "Monitoramento pré e pós-treino",
      "Estacionamento exclusivo",
    ],
    popular: false,
  },
  {
    name: "Combo Musculação + Pilates",
    price: "Mais Escolhido",
    period: "Plano completo",
    features: [
      "Acesso às duas modalidades",
      "Acompanhamento individualizado",
      "Protocolo de segurança completo",
      "Horários flexíveis com agendamento",
      "Desconto especial na loja do estúdio",
    ],
    popular: true,
  },
  {
    name: "Programas Especiais",
    price: "Personalizado",
    period: "Gestantes, +60 ou LPF",
    features: [
      "Metodologia específica para sua fase",
      "Monitoramento cardíaco e oxigenação",
      "Atendimento 100% feminino",
      "Opção de Consultoria Online",
    ],
    popular: false,
  },
];

export const testimonials = [
  {
    name: "Mariana Silva",
    role: "Aluna de Musculação e Pilates",
    content: "O diferencial de ter no máximo 4 alunas por horário muda tudo. Me sinto muito segura, acolhida e finalmente consegui manter constância nos treinos!",
    rating: 5,
  },
  {
    name: "Camila Ferreira",
    role: "Gestante",
    content: "Treinar durante a gravidez com medição de pressão antes e depois da aula me deu uma tranquilidade enorme. Equipe extremamente cuidadosa.",
    rating: 5,
  },
  {
    name: "Helena Costa",
    role: "Aluna +60",
    content: "Ambiente maravilhoso, só entre mulheres, sem aquela lotação de academia comum. Ganhei muita disposição e minhas dores nas costas sumiram.",
    rating: 5,
  },
];

export const facilities = [
  {
    title: "Sala de Musculação",
    description: "Equipamentos modernos selecionados para treinamento feminino seguro e eficiente.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop&q=80",
  },
  {
    title: "Estúdio de Pilates",
    description: "Aparelhos completos e acessórios para alinhamento postural, força e flexibilidade.",
    image: "https://unsplash.com",
  },
  {
    title: "Avaliação e Monitoramento",
    description: "Aferição cardíaca, arterial e de oxigenação para sua total segurança em cada treino.",
