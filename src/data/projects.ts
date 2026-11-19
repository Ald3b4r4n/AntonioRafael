export type CategoryId = "ia" | "mobile" | "web" | "games";

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  title: string;
  category: CategoryId;
  /** Frase curta exibida abaixo do título */
  tagline: string;
  desc: string;
  tech: string[];
  /** Estado de maturidade, ex.: "Em produção", "Pré-alfa" */
  status: string;
  featured?: boolean;
  /** Repositório público no GitHub */
  repo?: string;
  /** Demo/produto no ar */
  demo?: string;
  /** Código-fonte fechado: o card mostra o selo e a síntese do README */
  private?: boolean;
  images?: ProjectImage[];
}

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "ia", label: "IA & Dev Tools" },
  { id: "mobile", label: "Mobile" },
  { id: "web", label: "Web & SaaS" },
  { id: "games", label: "Games" },
];

export const GITHUB_PROFILE = "https://github.com/Ald3b4r4n";

const gh = (name: string) => `${GITHUB_PROFILE}/${name}`;

export const PROJECTS: Project[] = [
  // ───────────── Destaques ─────────────
  {
    slug: "mountrack",
    title: "MounTrack",
    category: "web",
    tagline: "SaaS de acompanhamento de tratamento e vida saudável",
    desc: "Plataforma mobile-first para acompanhar tratamento, peso, rotina alimentar e metas. Dashboard com indicadores, diário alimentar com metas de macros, controle de água e busca nutricional integrada (TBCA + FatSecret). Funciona online e offline, com sincronização em nuvem.",
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Supabase",
      "Firebase",
      "Stripe",
      "PWA",
    ],
    status: "Em produção",
    featured: true,
    demo: "https://mountrack.vercel.app/login",
    repo: gh("mountrack"),
    images: [
      {
        src: "/projects/mountrack/cover.webp",
        alt: "Telas do MounTrack: dashboard, diário alimentar e metas",
        width: 1012,
        height: 871,
      },
    ],
  },
  {
    slug: "vidaextra",
    title: "VidaExtra®",
    category: "web",
    tagline: "SaaS B2C para controle de horas extras na Segurança Pública",
    desc: "Inteligência e monetização do controle de horas extras. Calculadora AC-4, integração bidirecional com Google Calendar, paywall com Stripe, painel admin com auditoria em MongoDB e sincronização debounced de latência zero.",
    tech: [
      "Next.js 14",
      "React 18",
      "Stripe",
      "MongoDB",
      "Firebase",
      "Google Calendar API",
    ],
    status: "Em produção",
    featured: true,
    demo: "https://vida-extra.vercel.app/",
    private: true,
  },
  {
    slug: "singularity",
    title: "Singularity IDE",
    category: "ia",
    tagline: "Fork do Code-OSS com central para vários agentes de código",
    desc: "IDE de código aberto baseada no Code-OSS 1.144, com identidade própria (nome, pastas de dados, protocolo de URL) e um painel de agentes que lança as CLIs que você já usa, começando pelo OpenCode, e mostra logs e resultados dentro do editor. Histórico do upstream preservado, com sincronização por merge de tags estáveis. Windows 11 primeiro.",
    tech: ["TypeScript", "Electron", "Code - OSS", "OpenCode", "Open VSX"],
    status: "Pré-alfa",
    featured: true,
    repo: gh("Singularity"),
    images: [
      {
        src: "/projects/singularity/agents.webp",
        alt: "Painel de Agentes da Singularity IDE com tarefa concluída pelo OpenCode",
        width: 1336,
        height: 848,
      },
      {
        src: "/projects/singularity/models.webp",
        alt: "Seleção de modelo e nível de esforço no painel de agentes",
        width: 1336,
        height: 848,
      },
    ],
  },
  {
    slug: "hivemind",
    title: "Hivemind",
    category: "ia",
    tagline: "Orquestrador local de agentes de programação",
    desc: "Um cliente MCP lidera o job, escolhe os executores e verifica a entrega, enquanto o serviço mantém o estado compartilhado, controla a fila e registra evidências em SQLite e Git. Cada agente tem harness, papéis, modelo e nível de esforço próprios; tarefas rodam em worktrees isoladas e com aprovação.",
    tech: ["TypeScript", "Node.js 24", "MCP", "SQLite", "Git worktrees"],
    status: "Pré-release 0.1.0",
    featured: true,
    repo: gh("Hivemind"),
  },
  {
    slug: "pulse",
    title: "Pulse",
    category: "mobile",
    tagline: "Escalas, plantões e alarmes para quem trabalha em turnos",
    desc: "App Android nativo e local-first que reúne calendário de plantões, escalas recorrentes, extras, cancelamentos, notas e alarmes vinculados a cada plantão, com backup e restauração. Versão 1.1.3 (build 49), construído em 10 features e 8 manutenções, com Spec Kit, testes e aceite do APK.",
    tech: [
      "Kotlin",
      "Jetpack Compose",
      "Material 3",
      "Room",
      "WorkManager",
      "Navigation 3",
    ],
    status: "v1.1.3",
    featured: true,
    private: true,
    images: [
      {
        src: "/projects/pulse/concept.webp",
        alt: "Conceito de interface do Pulse: tela inicial, calendário e alarmes",
        width: 1122,
        height: 1402,
      },
    ],
  },
  {
    slug: "callorias",
    title: "Callorias",
    category: "mobile",
    tagline: "Diário alimentar offline-first",
    desc: "Registro de refeições, metas de calorias e macros por data, hidratação com recipientes pessoais, alimentos e receitas próprios, leitor de código de barras e captura de tabela nutricional por câmera com etapa de revisão. Dados guardados no aparelho, tema claro/escuro e interface em PT-BR.",
    tech: ["Flutter", "Dart", "Riverpod", "Drift (SQLite)", "Material 3"],
    status: "Em desenvolvimento",
    featured: true,
    private: true,
    images: [
      {
        src: "/projects/callorias/diary.webp",
        alt: "Callorias: diário alimentar com as refeições do dia",
        width: 589,
        height: 1280,
      },
      {
        src: "/projects/callorias/totals.webp",
        alt: "Callorias: totais e progresso nutricional do dia",
        width: 589,
        height: 1280,
      },
      {
        src: "/projects/callorias/report.webp",
        alt: "Callorias: relatório diário de calorias e macronutrientes",
        width: 589,
        height: 1280,
      },
      {
        src: "/projects/callorias/hydration.webp",
        alt: "Callorias: cartão de hidratação no diário",
        width: 589,
        height: 1280,
      },
    ],
  },

  // ───────────── IA & Dev Tools ─────────────
  {
    slug: "antares",
    title: "Antares",
    category: "ia",
    tagline: "Interface open-source do Muse Code para VS Code",
    desc: "Extensão para VS Code e forks (como o Antigravity) que conversa com o `muse` local pelo Muse Server Protocol oficial. Chat com streaming, cards de ferramentas, aprovações com as opções do próprio host, 5 modos de permissão, entrada por voz, diffs de arquivos com visão cumulativa e aprovações de Computer Use.",
    tech: ["TypeScript", "VS Code API", "MSP", "Open source"],
    status: "Release candidate 0.2.0",
    repo: gh("antares"),
    images: [
      {
        src: "/projects/antares/vscode.webp",
        alt: "Antares aberto no VS Code",
        width: 1400,
        height: 900,
      },
      {
        src: "/projects/antares/approval.webp",
        alt: "Pedido de aprovação de acesso à rede no Antares",
        width: 1400,
        height: 900,
      },
    ],
  },
  {
    slug: "capella",
    title: "Capella",
    category: "ia",
    tagline: "Interface do opencode (Zen e Go) para VS Code",
    desc: "Chat com streaming, raciocínio recolhível e linha do tempo das ferramentas. Quatro modos de permissão (Plan, Review, Accept edits e Bypass), seletor de modelos agrupado, uso do plano Go no cabeçalho com alertas e diagnóstico de compatibilidade que lê a API do opencode em execução (1.x e 2.x).",
    tech: ["TypeScript", "VS Code API", "opencode", "OpenAPI"],
    status: "Release candidate 0.1.0",
    repo: gh("capella"),
  },
  {
    slug: "sdd-master",
    title: "SDD Master",
    category: "ia",
    tagline: "Framework de desenvolvimento orientado a especificação",
    desc: "CLI npm com estrutura `.sdd-master/`, templates e comandos de diagnóstico que obrigam especificação, TDD, documentação, auditoria e rastreabilidade antes de qualquer código. Traz instruções para agentes de IA e validações de segurança e Git. Publicado no npm (v1.0.3).",
    tech: ["TypeScript", "Node.js", "npm CLI", "TDD", "AI agents"],
    status: "Estável 1.0.3",
    repo: gh("sdd-master"),
    images: [
      {
        src: "/projects/sdd-hero.svg",
        alt: "SDD Master, framework de desenvolvimento orientado a especificação",
        width: 1200,
        height: 400,
      },
    ],
  },
  {
    slug: "betelgeuse",
    title: "Betelgeuse",
    category: "ia",
    tagline: "Extensão Chrome MV3 de bloqueio de anúncios",
    desc: "Extensão de código aberto em Manifest V3 que neutraliza pre-roll e overlays de vídeo, aplica filtro cosmético com MutationObserver, bloqueia domínios de ad-servers via declarativeNetRequest e contém popups em uma lista restrita de sites. Versão 0.4.0 sob licença MIT.",
    tech: ["JavaScript", "Chrome MV3", "declarativeNetRequest", "MutationObserver"],
    status: "v0.4.0",
    repo: gh("Betelgeuse"),
  },

  // ───────────── Mobile ─────────────
  {
    slug: "meufluxo",
    title: "MeuFluxo",
    category: "mobile",
    tagline: "Finanças pessoais para renda variável",
    desc: "App Android nativo para freelancers e profissionais de gig work: movimentações, contas e vencimentos com lembretes, fontes de renda, trabalhos avulsos, turnos em calendário interativo e cofre de documentos com OCR. 100% offline, arquitetura Gradle multi-módulo e desenvolvimento por especificações (F01–F11).",
    tech: [
      "Kotlin",
      "Jetpack Compose",
      "Room",
      "WorkManager",
      "Multi-módulo",
      "Offline-first",
    ],
    status: "Em desenvolvimento",
    private: true,
    images: [
      {
        src: "/projects/meufluxo/concept.webp",
        alt: "Conceito visual do MeuFluxo: identidade, telas e componentes nos temas claro e escuro",
        width: 1400,
        height: 933,
      },
    ],
  },
  {
    slug: "apolo-booster",
    title: "Apolo Booster",
    category: "mobile",
    tagline: "Amplificador de volume Android com honestidade técnica",
    desc: "Amplia a loudness do mix de saída com LoudnessEnhancer, Equalizer e BassBoost na sessão global. Dial de boost, equalizador pelas bandas reais do aparelho e tela de diagnóstico do que o hardware suporta. Sem root, sem anúncios e sem internet.",
    tech: ["Kotlin", "Jetpack Compose", "Material 3", "Audio Effects API"],
    status: "Open source",
    repo: gh("apolo-booster"),
    images: [
      {
        src: "/projects/apolo-booster/banner.webp",
        alt: "Banner do Apolo Booster",
        width: 1024,
        height: 512,
      },
      {
        src: "/projects/apolo-booster/ui.webp",
        alt: "Conceito da interface do Apolo Booster",
        width: 1024,
        height: 1024,
      },
    ],
  },

  // ───────────── Web & SaaS ─────────────
  {
    slug: "ar-software",
    title: "AR Software Development",
    category: "web",
    tagline: "Portal institucional da software house",
    desc: "Site da A&R com cases, serviços, processo e blog. Parallax multicamada, scroll reveal com IntersectionObserver, contadores animados, marquee da stack e carousel de cases.",
    tech: ["Next.js 15", "TypeScript", "Tailwind CSS 4", "Vercel"],
    status: "No ar",
    demo: "https://www.arsoftwaredevelopment.com.br",
    private: true,
  },
  {
    slug: "triade",
    title: "Tríade Essenza Parfum",
    category: "web",
    tagline: "E-commerce de perfumes de nicho",
    desc: "Loja virtual da marca Tríade Essenza Parfum, com identidade visual própria e fotografia de produto.",
    tech: ["JavaScript", "Vercel"],
    status: "No ar",
    demo: "https://triadeessenzaparfum.vercel.app",
    repo: gh("triadenext"),
    images: [
      {
        src: "/projects/triade/cover.webp",
        alt: "Tríade Essenza Parfum: banner da loja",
        width: 630,
        height: 356,
      },
    ],
  },
  {
    slug: "guardscale",
    title: "GuardScale",
    category: "web",
    tagline: "Gestão de agentes, turnos e escalas",
    desc: "Plataforma web com autenticação JWT, modo escuro, interface responsiva, relatórios com exportação em PDF e atualização em tempo real via Socket.IO.",
    tech: ["Node.js", "MongoDB", "Socket.IO", "Tailwind CSS"],
    status: "No ar",
    demo: "https://guardscale.vercel.app/",
    repo: gh("GuardScale"),
    images: [
      {
        src: "/projects/guardscale/cover.webp",
        alt: "GuardScale: painel de escalas",
        width: 1012,
        height: 813,
      },
    ],
  },
  {
    slug: "magnata-crm",
    title: "Magnata CRM & Stock",
    category: "web",
    tagline: "Estoque, CRM e financeiro",
    desc: "Sistema de gestão de estoque e CRM com dashboard de BI, relatórios em PDF e controle financeiro.",
    tech: ["TypeScript", "Vercel"],
    status: "No ar",
    demo: "https://magnata-crm-stock-ugo3.vercel.app/dashboard",
    repo: gh("magnata-crm-stock"),
  },

  // ───────────── Games ─────────────
  {
    slug: "unfallen",
    title: "Unfallen",
    category: "games",
    tagline: "Ação e sobrevivência isométrica 2.5D",
    desc: "Jogo web de sobrevivência narrativa ambientado em um hospital durante o colapso de uma pandemia. Motor isométrico com colisão e depth-sorting, estamina e lanterna, inventário de 12 slots, inimigos com detecção, autenticação Firebase e cloud save em MongoDB.",
    tech: ["Next.js", "Phaser 3", "TypeScript", "Firebase Auth", "MongoDB"],
    status: "MVP técnico",
    repo: gh("unfallen-game"),
    images: [
      {
        src: "/projects/unfallen/hero.webp",
        alt: "Arte de capa do Unfallen: Plantão Final",
        width: 1024,
        height: 1024,
      },
      {
        src: "/projects/unfallen/engine.webp",
        alt: "Unfallen: motor isométrico",
        width: 1024,
        height: 1024,
      },
      {
        src: "/projects/unfallen/combat.webp",
        alt: "Unfallen: combate e patrulha",
        width: 1024,
        height: 1024,
      },
    ],
  },
  {
    slug: "vespera",
    title: "Vespera: Eclipse Carmesim",
    category: "games",
    tagline: "Roguelite bullet heaven gótico em Phaser 3",
    desc: "Action roguelite 2D inspirado em Vampire Survivors, responsivo para celular (retrato e paisagem) e PC. 4 personagens, 7 fases, 27 espécies de inimigos e chefes, 36 poderes com evoluções, 4 níveis de dificuldade, física de chamas e trilha sinfônica gótica sintetizada em Web Audio.",
    tech: ["Phaser 3", "WebGL", "TypeScript", "Vite", "Web Audio"],
    status: "Jogável",
    demo: "https://ald3b4r4n.github.io/crimson-vesper/",
    repo: gh("crimson-vesper"),
    images: [
      {
        src: "/projects/vespera/valeria.webp",
        alt: "Valeria, personagem de Vespera: Eclipse Carmesim, com armadura e espada flamejante em uma catedral",
        width: 512,
        height: 512,
      },
      {
        src: "/projects/vespera/kaelen.webp",
        alt: "Kaelen, personagem de Vespera: Eclipse Carmesim",
        width: 512,
        height: 512,
      },
    ],
  },
  {
    slug: "atelie-da-lulu",
    title: "Ateliê da Lulu 3D",
    category: "games",
    tagline: "Jogo infantil de vestir, criar e brincar",
    desc: "Jogo no navegador com guarda-roupa, rosto personalizável, 20 cenários 3D com trilhas próprias e foto do look em PNG. Modelos feitos em Blender, cena em Three.js, áudio em Web Audio e fallback para modo clássico sem WebGL 2.",
    tech: ["Three.js", "Blender", "Web Audio", "JavaScript"],
    status: "No ar",
    demo: "https://atelie-da-lulu.vercel.app",
    repo: gh("atelie-da-lulu"),
    images: [
      {
        src: "/projects/atelie-da-lulu/cover.webp",
        alt: "Lulu com vestido rosa de borboletas em um ateliê 3D",
        width: 1320,
        height: 840,
      },
    ],
  },

  // ───────────── Mais projetos (lista compacta) ─────────────
  {
    slug: "raio-de-sol",
    title: "Ateliê Raio de Sol",
    category: "web",
    tagline: "Catálogo online de ateliê",
    desc: "Site e catálogo para o Ateliê Raio de Sol.",
    tech: ["TypeScript", "Vercel"],
    status: "No ar",
    demo: "https://atelieraiosdesol.vercel.app",
    repo: gh("raiodesolatelie.com.br"),
  },
  {
    slug: "nutritrack-br",
    title: "Nutritrack BR",
    category: "mobile",
    tagline: "Controle alimentar em Flutter",
    desc: "App Flutter para controle alimentar.",
    tech: ["Flutter", "Dart"],
    status: "Repositório público",
    repo: gh("Nutritrack_BR"),
  },
  {
    slug: "mountrack-mobile",
    title: "MounTrack Mobile",
    category: "mobile",
    tagline: "Versão mobile do MounTrack",
    desc: "Acompanhamento terapêutico com controle de peso, doses, nutrição e metas; funciona online e offline com sincronização em nuvem.",
    tech: ["TypeScript", "Mobile"],
    status: "Em desenvolvimento",
    repo: gh("Mountrack_mobile"),
  },
  {
    slug: "react2text",
    title: "React2Text",
    category: "web",
    tagline: "Relatório de abordagem policial",
    desc: "App em React para relatório de abordagem policial.",
    tech: ["React", "JavaScript"],
    status: "No ar",
    demo: "https://react2text.vercel.app/",
    repo: gh("React2Text"),
  },
  {
    slug: "utility-pro",
    title: "Utility Pro",
    category: "web",
    tagline: "Termos de TCO gerados online em PDF",
    desc: "Geração de termos de TCO em PDF com assinatura por toque na tela.",
    tech: ["HTML", "JavaScript", "PDF"],
    status: "No ar",
    demo: "https://utilitypro.vercel.app",
    repo: gh("UTILITY-PRO"),
  },
  {
    slug: "assinatura-digital",
    title: "Assinatura Digital",
    category: "web",
    tagline: "Assinatura direto no navegador",
    desc: "Assinatura direto no navegador para arquivos de imagem.",
    tech: ["JavaScript"],
    status: "No ar",
    demo: "https://assinatura-digital-three.vercel.app",
    repo: gh("AssinaturaDigital"),
  },
  {
    slug: "odontoplus",
    title: "OdontoPlus",
    category: "web",
    tagline: "Portal para clínicas odontológicas",
    desc: "Site profissional para clínicas odontológicas com design responsivo.",
    tech: ["HTML", "CSS"],
    status: "No ar",
    demo: "https://odonto-plus-five.vercel.app/",
    repo: gh("OdontoPlus"),
  },
];

/** Slugs exibidos na lista compacta "Mais projetos" */
export const COMPACT_SLUGS = [
  "raio-de-sol",
  "nutritrack-br",
  "mountrack-mobile",
  "react2text",
  "utility-pro",
  "assinatura-digital",
  "odontoplus",
] as const;

export const FEATURED = PROJECTS.filter((p) => p.featured);
export const COMPACT = PROJECTS.filter((p) =>
  (COMPACT_SLUGS as readonly string[]).includes(p.slug),
);
export const REGULAR = PROJECTS.filter(
  (p) =>
    !p.featured && !(COMPACT_SLUGS as readonly string[]).includes(p.slug),
);

export const categoryLabel = (id: CategoryId): string =>
  CATEGORIES.find((c) => c.id === id)?.label ?? id;
