export const siteData = {
  name: "Fort a Fit",
  tagline: "Studio Feminino de Musculação e Pilates",
  description: "",
  address: "Benedito Viêira Silva, 280 - Centro - Piracaia - SP",
  phone: "(11) 99444-2840",
  email: "atendimento@fortafit.com.br",
  social: {
    facebook: new URL("/studiofortafit", "https://facebook.com").toString(),
    instagram: new URL("/studiofortafit", "https://instagram.com").toString(),
    twitter: new URL("/studiofortafit", "https://x.com").toString(),
    whatsapp: new URL("/5511994442840", "https://wa.me").toString(),
  },
};

export const socialLinks = [
  { name: "instagram", icon: "ri-instagram-fill", label: "Instagram" },
  { name: "facebook", icon: "ri-facebook-fill", label: "Facebook" },
  { name: "twitter", icon: "ri-twitter-x-fill", label: "X (Twitter)" },
  { name: "whatsapp", icon: "ri-whatsapp-fill", label: "WhatsApp" },
];

export const contactInfo = [
  { icon: "ri-map-pin-line", title: "Endereço", content: siteData.address, link: null },
  { icon: "ri-whatsapp-line", title: "WhatsApp e Telefone", content: siteData.phone, link: siteData.social.whatsapp },
  { icon: "ri-mail-line", title: "E-mail", content: siteData.email, link: `mailto:${siteData.email}` },
  { icon: "ri-time-line", title: "Horário de Atendimento", content: ["Segunda a Sexta: 6h às 21h (com agendamento)", "Sábado: 8h às 12h"], link: null },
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
  { title: "Exclusivo para Mulheres", description: "Ambiente acolhedor, reservado e planejado para oferecer total privacidade e conforto às alunas.", icon: "ri-women-line" },
  { title: "Máximo 4 Alunas por Aula", description: "Atenção dedicada e acompanhamento próximo em cada sessão de treinamento para resultados reais.", icon: "ri-group-line" },
  { title: "Protocolo de Segurança", description: "Avaliação física inicial e monitoramento cardíaco, arterial e de oxigenação antes e após cada treino.", icon: "ri-heart-pulse-line" },
  { title: "Gestantes e Terceira Idade", description: "Metodologia adaptada e segura para gestantes, pós-parto e mulheres acima de 60 anos.", icon: "ri-shield-check-line" },
  { title: "Estacionamento Exclusivo", description: "Comodidade e segurança na chegada e saída do estúdio no centro de Piracaia.", icon: "ri-car-line" },
  { title: "Moda Fitness e Suplementos", description: "Linha selecionada de roupas fitness e suplementação disponível diretamente no estúdio.", icon: "ri-shopping-bag-3-line" },
];

export const classes = [
  {
    name: "Musculação Feminina",
    description: "Treinamento de força personalizado com acompanhamento próximo em grupos de até 4 alunas.",
    detailedDescription: "Programa de fortalecimento muscular e definição desenvolvido especificamente para o corpo feminino, respeitando objetivos individuais e limitações articulares.",
    duration: "60 min",
    difficulty: "Todos os Níveis",
    image: "/fotos/musculacao-aparelhos.webp",
    benefits: ["Ganho de massa magra e tônus", "Aceleração do metabolismo", "Proteção articular e óssea", "Acompanhamento de até 4 alunas"],
    trainer: "Equipe Fort a Fit",
    whatToExpect: "Treino individualizado, correção postural e ambiente exclusivamente feminino",
  },
  {
    name: "Pilates",
    description: "Fortalecimento do core, flexibilidade, equilíbrio e alinhamento postural.",
    detailedDescription: "Sessões focadas no controle respiratório, fortalecimento profundo do abdômen e coluna, alívio de tensões e melhora da mobilidade geral.",
    duration: "50 min",
    difficulty: "Todos os Níveis",
    image: "/fotos/pilates-aparelhos.webp",
    benefits: ["Melhora da postura", "Alívio de dores na coluna", "Aumento da flexibilidade", "Consciência corporal"],
    trainer: "Equipe Fort a Fit",
    whatToExpect: "Movimentos controlados, equipamentos modernos e atenção individualizada",
  },
  {
    name: "LPF (Barriga Negativa)",
    description: "Técnica postural e respiratória para tonificação abdominal e assoalho pélvico.",
    detailedDescription: "O Low Pressure Fitness combina posturas isométricas e sucção abdominal em apneia para reduzir medidas da cintura, tratar diástase e fortalecer o core.",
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
    detailedDescription: "Acompanhamento especializado com monitoramento de pressão arterial e frequência cardíaca antes e depois de cada aula.",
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
    detailedDescription: "Treinamento voltado à prevenção de quedas, ganho de força funcional, saúde óssea e disposição diária, com aferição de sinais vitais pré e pós-sessão.",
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
    detailedDescription: "Para quem deseja treinar em casa, em viagens ou em outro horário com planejamento montado sob medida.",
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
    price: "Individual",
    period: "2x ou 3x na semana",
    features: ["Turmas reduzidas (máx. 4 alunas)", "Avaliação física inicial completa", "Monitoramento pré e pós-treino", "Estacionamento exclusivo"],
    popular: false,
  },
  {
    name: "Combo Musculação + Pilates",
    price: "Melhor Custo-Benefício",
    period: "Plano completo",
    features: ["Acesso às duas modalidades", "Acompanhamento individualizado", "Protocolo de segurança completo", "Horários flexíveis com agendamento", "Desconto especial na loja do estúdio"],
    popular: true,
  },
  {
    name: "Programas Especiais",
    price: "Personalizado",
    period: "Gestantes, +60 ou LPF",
    features: ["Metodologia específica para sua fase", "Monitoramento cardíaco e oxigenação", "Atendimento 100% feminino", "Opção de Consultoria Online"],
    popular: false,
  },
];


export const testimonials = [
  { name: "Mariana Silva", role: "Aluna de Musculação e Pilates", content: "O diferencial de ter no máximo 4 alunas por horário muda tudo. Me sinto muito segura, acolhida e finalmente consegui manter constância nos treinos!", rating: 5 },
  { name: "Camila Ferreira", role: "Gestante", content: "Treinar durante a gravidez com medição de pressão antes e depois da aula me deu uma tranquilidade enorme. Equipe extremamente cuidadosa.", rating: 5 },
  { name: "Helena Costa", role: "Aluna +60", content: "Ambiente maravilhoso, só entre mulheres, sem aquela lotação de academia comum. Ganhei muita disposição e minhas dores nas costas sumiram.", rating: 5 },
];

export const facilities = [
  { title: "Sala de Musculação", description: "Equipamentos modernos selecionados para treinamento feminino seguro e eficiente.", image: "/fotos/musculacao-sala.webp" },
  { title: "Estúdio de Pilates", description: "Aparelhos completos e acessórios para alinhamento postural, força e flexibilidade.", image: "/fotos/pilates-estudio.webp" },
  { title: "Avaliação e Monitoramento", description: "Aferição cardíaca, arterial e de oxigenação para sua total segurança em cada treino.", image: "" },
  { title: "Espaço LPF e Funcional", description: "Área dedicada para exercícios respiratórios, core e mobilidade articular.", image: "" },
  { title: "Moda Fitness e Suplementos", description: "Moda fitness selecionada e suplementação (whey, creatina e acessórios) no estúdio.", image: "" },
  { title: "Estacionamento Exclusivo", description: "Vagas exclusivas para alunas no centro de Piracaia, garantindo praticidade e segurança.", image: "" },
];

export const faqs = [
  { question: "A academia é realmente exclusiva para mulheres?", answer: "Sim! A Fort a Fit foi planejada 100% para o público feminino, garantindo privacidade, conforto e um ambiente acolhedor." },
  { question: "Quantas alunas treinam por horário?", answer: "Limitamos o atendimento a no máximo 4 alunas por aula para garantir atenção dedicada, correção de postura e segurança." },
  { question: "Nunca treinei antes ou tenho alguma limitação. Posso participar?", answer: "Com certeza. Realizamos uma avaliação física inicial completa e adaptamos os treinos para iniciantes, gestantes, pós-parto e mulheres 60+." },
  { question: "Como funciona o protocolo de segurança?", answer: "Para alunas que necessitam de cuidados especiais, realizamos monitoramento cardíaco, de pressão arterial e de oxigenação antes e após cada sessão." },
  { question: "Posso fazer uma aula experimental antes de fechar o plano?", answer: "Sim! Basta chamar no nosso WhatsApp (11) 99444-2840 para agendar um horário de acordo com a disponibilidade." },
  { question: "Vocês vendem roupas fitness e suplementos no local?", answer: "Sim, contamos com uma linha selecionada de moda fitness e suplementos (whey, creatina e acessórios) para nossas alunas e clientes." },
];

export const classSchedule = [
  { time: "06:00 - 09:00", class: "Musculação & Pilates (Manhã)", trainer: "Máx. 4 alunas" },
  { time: "09:00 - 12:00", class: "Gestantes, +60 & Pilates", trainer: "Máx. 4 alunas" },
  { time: "14:00 - 17:00", class: "Musculação, Pilates & LPF", trainer: "Máx. 4 alunas" },
  { time: "17:00 - 21:00", class: "Musculação & Pilates (Noite)", trainer: "Máx. 4 alunas" },
  { time: "Sábado 08:00 - 12:00", class: "Horários Especiais Agendados", trainer: "Máx. 4 alunas" },
];

export const successStories = [
  { name: "Alunas Fort a Fit", age: 34, duration: "Acompanhamento Contínuo", result: "Força e Definição", story: "Com turmas de até 4 mulheres, cada exercício é ajustado na hora, trazendo evolução visível sem lesões.", beforeImage: "https://unsplash.com", afterImage: "https://unsplash.com" },
  { name: "Gestação Ativa", age: 29, duration: "Pré e Pós-Parto", result: "Saúde e Bem-Estar", story: "Protocolo de monitoramento de pressão e frequência cardíaca em todas as sessões para uma gestação saudável.", beforeImage: "https://unsplash.com", afterImage: "https://unsplash.com" },
  { name: "Vitalidade 60+", age: 63, duration: "Qualidade de Vida", result: "Mais Autonomia", story: "Fortalecimento articular e muscular com atenção próxima para viver com mais energia e segurança.", beforeImage: "https://unsplash.com", afterImage: "https://unsplash.com" },
];

export const statistics = [
  { number: "100%", label: "Exclusivo Feminino", icon: "ri-women-line" },
  { number: "Máx. 4", label: "Alunas por Aula", icon: "ri-group-line" },
  { number: "Pré/Pós", label: "Monitoramento Vital", icon: "ri-heart-pulse-line" },
  { number: "6h - 21h", label: "Seg a Sex Agendado", icon: "ri-time-line" },
  { number: "98%", label: "Satisfação das Alunas", icon: "ri-heart-line" },
  { number: "VIP", label: "Estacionamento Próprio", icon: "ri-car-line" },
];

export const fullSchedule = {
  monday: [{ time: "06:00 - 12:00", class: "Musculação, Pilates e LPF", trainer: "Agendamento" }, { time: "14:00 - 21:00", class: "Musculação, Pilates e Gestantes", trainer: "Agendamento" }],
  tuesday: [{ time: "06:00 - 12:00", class: "Musculação, Pilates e +60 Anos", trainer: "Agendamento" }, { time: "14:00 - 21:00", class: "Musculação, Pilates e LPF", trainer: "Agendamento" }],
  wednesday: [{ time: "06:00 - 12:00", class: "Musculação, Pilates e LPF", trainer: "Agendamento" }, { time: "14:00 - 21:00", class: "Musculação, Pilates e Gestantes", trainer: "Agendamento" }],
  thursday: [{ time: "06:00 - 12:00", class: "Musculação, Pilates e +60 Anos", trainer: "Agendamento" }, { time: "14:00 - 21:00", class: "Musculação, Pilates e LPF", trainer: "Agendamento" }],
  friday: [{ time: "06:00 - 12:00", class: "Musculação, Pilates e LPF", trainer: "Agendamento" }, { time: "14:00 - 21:00", class: "Musculação e Pilates", trainer: "Agendamento" }],
  saturday: [{ time: "08:00 - 12:00", class: "Musculação e Pilates (Agendado)", trainer: "Agendamento" }],
  sunday: [{ time: "Fechado", class: "Consultoria Online Disponível", trainer: "Online" }],
};

export const trainers = [
  { name: "Equipe Fort a Fit", role: "Especialistas em Treinamento Feminino", specialization: "Musculação, Pilates, LPF, Gestantes e +60", experience: "Atendimento Personalizado", bio: "Nossa equipe é habilitada com métodos específicos para o público feminino, gestantes e terceira idade, priorizando segurança, monitoramento vital e evolução individualizada em grupos de até 4 alunas.", image: "https://unsplash.com", certifications: ["Musculação Feminina", "Pilates Clínico e Studio", "LPF & Gestantes"] },
];

export const history = [
  { year: "Essência", title: "Espaço Exclusivo Feminino", description: "Criada em Piracaia - SP para oferecer um ambiente acolhedor, reservado e seguro para mulheres." },
  { year: "Método", title: "Máximo 4 Alunas por Aula", description: "Implementamos o modelo de atendimento reduzido para garantir personalização real em cada sessão." },
  { year: "Cuidado", title: "Protocolo de Segurança", description: "Aferição cardíaca, arterial e de oxigenação pré e pós-treino e métodos dedicados a gestantes e +60." },
  { year: "Novidade", title: "Moda Fitness & Suplementos", description: "Ampliamos nossa estrutura com curadoria de roupas fitness e suplementação para complementar seus resultados." },
];

export const paymentOptions = {
  methods: ["Pix", "Cartão de Crédito", "Cartão de Débito", "Transferência"],
  plans: [
    { type: "Mensal", description: "Flexibilidade para treinar conforme sua rotina" },
    { type: "Trimestral / Semestral", description: "Condições especiais para continuidade nos resultados" },
    { type: "Combo Modalidades", description: "Desconto ao unir Musculação e Pilates" },
  ],
  guarantee: "Avaliação física inicial completa antes de iniciar os treinos",
  trial: "Agende sua aula experimental pelo WhatsApp (11) 99444-2840",
};


// Valores por frequência semanal: [vezes, mensal, trimestral, semestral, anual]
export const tabelaPrecos = [
  { modalidade: "Musculação", valores: [
    [1, "170,00", "494,70", "969,00", "1.836,00"],
    [2, "225,00", "654,75", "1.282,50", "2.430,00"],
    [3, "290,00", "844,50", "1.653,00", "3.132,00"],
    [4, "360,00", "1.047,60", "2.052,00", "3.888,00"],
    [5, "440,00", "1.280,40", "2.508,00", "4.752,00"],
  ] },
  { modalidade: "Pilates", valores: [
    [1, "190,00", "552,90", "1.083,00", "2.052,00"],
    [2, "270,00", "785,70", "1.539,00", "2.916,00"],
    [3, "360,00", "1.047,60", "2.052,00", "3.888,00"],
    [4, "570,00", "1.658,70", "3.249,00", "6.156,00"],
    [5, "800,00", "2.328,00", "4.560,00", "8.640,00"],
  ] },
];
