export type CategoryId = "android" | "desktop" | "ia" | "web" | "games";

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProjectVideo {
  title: string;
  /** Endereço do arquivo .mp4 */
  src: string;
  /** Capa em /public, exibida antes de tocar */
  poster: string;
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
  /** Trailer e cenas; o projeto ganha o destaque com o cinema */
  videos?: ProjectVideo[];
  /** Ícone do app, usado na capa quando não há capturas */
  icon?: string;
}

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "android", label: "Android" },
  { id: "desktop", label: "Desktop" },
  { id: "ia", label: "IA & Dev Tools" },
  { id: "web", label: "Web & SaaS" },
  { id: "games", label: "Games" },
];

/** Áreas de foco atual, exibidas primeiro */
export const FOCUS: CategoryId[] = ["android", "desktop"];

export const GITHUB_PROFILE = "https://github.com/Ald3b4r4n";

const gh = (name: string) => `${GITHUB_PROFILE}/${name}`;

export const MOB_SITE = "https://ald3b4r4n.github.io/mistress-of-blood-demo/";

/** Os vídeos moram na página do jogo; aqui ficam só as capas */
const mobVideo = (title: string, file: string): ProjectVideo => ({
  title,
  src: `${MOB_SITE}video/${file}.mp4`,
  poster: `/projects/mistress-of-blood/${file}.webp`,
});

export const PROJECTS: Project[] = [
  {
    slug: "thunderman",
    title: "ThunderMan",
    category: "desktop",
    tagline: "Runtime nativo que roda Rayman do Sega Saturn no Windows e Android",
    desc: "Reimplementação nativa do hardware do Saturn (CPUs SH-2, SCU, SMPC, CD block, VDP1, VDP2 e SCSP) com substituto em alto nível para a BIOS, launcher, remapeamento de controles e gerenciador de saves. Não inclui nenhum dado do jogo: é preciso ter o próprio disco. Projeto sem afiliação com Ubisoft ou Sega.",
    tech: ["C++", "CMake", "SDL3", "Dear ImGui", "GLSL", "Android NDK"],
    status: "v1.5.11",
    featured: true,
    repo: gh("ThunderMan"),
  },
  {
    slug: "zeus",
    title: "Zeus",
    category: "android",
    tagline: "Transferência de arquivos entre celular e PC pela rede local",
    desc: "Envia arquivos e pastas do PC para o Android e de volta, nos dois sentidos, na velocidade que a rede permite: várias conexões TCP em paralelo, cópia zero-copy no envio, retomada de transferências interrompidas e sem limite de tamanho. Descoberta automática dos aparelhos por broadcast UDP, confirmação antes de cada recebimento e integração com o menu Compartilhar do Android. Também faz acesso remoto ao PC pelo celular, com mouse, teclado, navegação nas pastas e área de transferência. Núcleo em Kotlin compartilhado entre o app Android e o programa para Windows.",
    tech: ["Kotlin", "Jetpack Compose", "Compose Desktop", "TCP/UDP", "Android", "Windows"],
    status: "v2.2.2",
    featured: true,
    repo: gh("Zeus"),
    icon: "/projects/icons/zeus.webp",
  },
  {
    slug: "pandora",
    title: "Pandora",
    category: "android",
    tagline: "Gerenciador de arquivos para Android",
    desc: "Memória interna e cartão SD com uso do armazenamento por tipo, categorias, busca recursiva, seleção múltipla, favoritos, miniaturas, compactação e extração de ZIP com proteção contra zip slip e atualização pelo próprio app com conferência de SHA-256 e assinatura.",
    tech: ["Kotlin", "Jetpack Compose", "Material 3"],
    status: "v1.0.1",
    repo: gh("Pandora"),
    icon: "/projects/icons/pandora.webp",
  },
  {
    slug: "zipt",
    title: "Zipt",
    category: "android",
    tagline: "Compactador de arquivos para Android e Windows",
    desc: "Abre, extrai e cria ZIP, 7z, TAR e CAB, e extrai RAR, inclusive com senha e em volumes. Permite navegar dentro do arquivo antes de extrair, testar a integridade e acompanhar o progresso, com proteção contra caminhos maliciosos.",
    tech: ["Kotlin", "Compose Multiplatform", "Android", "Windows"],
    status: "v1.1.0",
    repo: gh("Zipt"),
    icon: "/projects/icons/zipt.webp",
    featured: true,
    images: [
      {
        src: "/projects/zipt/desktop.webp",
        alt: "Zipt no Windows",
        width: 1400,
        height: 900,
      },
      {
        src: "/projects/zipt/mobile.webp",
        alt: "Zipt no celular",
        width: 480,
        height: 1000,
      },
    ],
  },
  {
    slug: "pulse",
    title: "Pulse",
    category: "android",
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
    slug: "vega",
    title: "Vega",
    category: "android",
    tagline: "Teclado Android offline-first com foco em privacidade",
    desc: "Teclado independente em Kotlin nativo, com português do Brasil e inglês como idiomas prioritários, recursos de léxico e emojis embarcados e evolução em ciclos curtos: implementar, gerar APK, testar no aparelho e aprovar. Sem código ou recursos proprietários.",
    tech: ["Kotlin", "Android IME", "Offline-first", "Python"],
    status: "Preview 69",
    featured: true,
    private: true,
  },
  {
    slug: "callorias",
    title: "Callorias",
    category: "android",
    tagline: "Diário alimentar offline-first",
    desc: "Registro de refeições, metas de calorias e macros por data, hidratação com recipientes pessoais, alimentos e receitas próprios, leitor de código de barras e captura de tabela nutricional por câmera com etapa de revisão. Dados guardados no aparelho, tema claro/escuro e interface em PT-BR.",
    tech: ["Flutter", "Dart", "Riverpod", "Drift (SQLite)", "Material 3"],
    status: "v1.2.2",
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
  {
    slug: "stive-stickers",
    title: "Stive Stickers",
    category: "android",
    tagline: "Figurinhas para WhatsApp com recorte por IA, sem anúncios",
    desc: "Remoção de fundo por IA no próprio aparelho, recorte manual, texto e borda, figurinhas animadas a partir de vídeo, GIF ou WebP e envio direto ao WhatsApp. Inclui um muxer de WebP animado escrito em Kotlin puro.",
    tech: ["Kotlin", "Jetpack Compose", "ML Kit", "Media3", "Material 3"],
    status: "v1.10.0",
    featured: true,
    repo: gh("stive-stickers"),
    icon: "/projects/icons/stive.svg",
  },
  {
    slug: "sidekicker",
    title: "Sidekicker",
    category: "android",
    tagline: "Seus apps a um deslize da borda da tela",
    desc: "Sidebar de borda que abre favoritos, todos os apps e busca instantânea por cima de qualquer app. Alça personalizável, Material You, suporte a perfil de trabalho e atualização pelo próprio app com conferência de SHA-256 e assinatura.",
    tech: ["Kotlin", "Jetpack Compose", "Material 3", "Overlay API"],
    status: "v1.3.4",
    featured: true,
    repo: gh("Sidekicker"),
    icon: "/projects/icons/sidekicker.svg",
  },
  {
    slug: "meufluxo",
    title: "MeuFluxo",
    category: "android",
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
    slug: "instatheft",
    title: "Instatheft",
    category: "android",
    tagline: "Salva fotos e vídeos de redes sociais no aparelho",
    desc: "Baixa publicações públicas do Instagram, TikTok e X direto no celular, sem servidor intermediário, anúncios ou coleta de dados. Integração com o botão Compartilhar, histórico local, layout adaptável para tablet e atualização pelo próprio app.",
    tech: ["Kotlin", "Jetpack Compose", "Material 3"],
    status: "v1.13.1",
    repo: gh("Instatheft"),
    images: [
      {
        src: "/projects/icons/instatheft-banner.svg",
        alt: "Banner do Instatheft",
        width: 1280,
        height: 400,
      },
    ],
  },
  {
    slug: "apolo-booster",
    title: "Apolo Booster",
    category: "android",
    tagline: "Amplificador de volume Android com honestidade técnica",
    desc: "Amplia a loudness do mix de saída com LoudnessEnhancer, Equalizer e BassBoost na sessão global. Dial de boost, equalizador pelas bandas reais do aparelho e tela de diagnóstico do que o hardware suporta. Sem root, sem anúncios e sem internet.",
    tech: ["Kotlin", "Jetpack Compose", "Material 3", "Audio Effects API"],
    status: "v0.6.0",
    repo: gh("apolo-booster"),
    icon: "/projects/icons/apolo.webp",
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
  {
    slug: "vortex",
    title: "Vortex",
    category: "desktop",
    tagline: "Baixador de torrents para Windows e Android",
    desc: "Links magnet e arquivos .torrent com escolha dos arquivos, download sequencial para assistir enquanto baixa, retomada automática, limites de velocidade e interface responsiva. Instalador para Windows e APK com atualização automática pelo GitHub Releases.",
    tech: ["Kotlin", "Compose Multiplatform", "libtorrent", "Android", "Windows"],
    status: "v2.0.1",
    repo: gh("Vortex"),
    icon: "/projects/icons/vortex.webp",
    featured: true,
    images: [
      {
        src: "/projects/vortex/desktop.webp",
        alt: "Vortex no Windows",
        width: 1280,
        height: 820,
      },
      {
        src: "/projects/vortex/mobile.webp",
        alt: "Vortex no celular",
        width: 440,
        height: 900,
      },
    ],
  },
  {
    slug: "aether",
    title: "Aether",
    category: "desktop",
    tagline: "O PC como central de mídia da rede local",
    desc: "Receptor DLNA para transmitir vídeos ao computador e app Android que espelha a tela e o áudio do celular em até 1080p a 60 fps. Tela própria de reprodução no PC, envio de links e atualização automática. Núcleo compartilhado entre o programa de computador e o app.",
    tech: ["Kotlin", "Compose Desktop", "Jetpack Compose", "DLNA/UPnP", "H.264"],
    status: "v0.1.0",
    repo: gh("Aether"),
    icon: "/projects/icons/aether.webp",
  },
  {
    slug: "fall-of-everything",
    title: "Fall of Everything",
    category: "desktop",
    tagline: "Sobrevivência isométrica na Unreal Engine 5",
    desc: "Ato I de um jogo para PC com abertura em quadrinhos, furtividade, diálogos, HUD e pontos de retomada. Módulo de gameplay em C++, modelos e animações próprios feitos em Blender.",
    tech: ["C++", "Unreal Engine 5", "Blender", "Python"],
    status: "Em produção do Ato I",
    private: true,
  },
  {
    slug: "limpeza-segura",
    title: "Limpeza Segura C",
    category: "desktop",
    tagline: "Libera espaço no Windows sem tocar no que importa",
    desc: "App com interface gráfica que limpa apenas o que é regenerável: temporários, caches de npm, pnpm, Flutter, Gradle e Android, relatórios de falha e Lixeira. Log em tempo real, cancelamento seguro e distribuição como executável único.",
    tech: ["Python", "Tkinter", "PyInstaller", "Windows"],
    status: "Executável Windows",
    private: true,
    icon: "/projects/icons/limpeza.webp",
  },
  {
    slug: "aldebaran",
    title: "Aldebaran Imagens",
    category: "desktop",
    tagline: "Ponte local de geração de imagens para agentes de IA",
    desc: "Servidor MCP e CLI que centralizam pedidos de criação e edição de imagens entre vários clientes na mesma máquina, com fila persistente em SQLite e worker automático.",
    tech: ["Python", "MCP", "SQLite", "Pillow"],
    status: "v0.1.0",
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
    repo: gh("Hivemind"),
  },
  {
    slug: "hefesto",
    title: "Hefesto",
    category: "ia",
    tagline: "Forja 3D local para agentes de IA, em um único servidor MCP",
    desc: "Servidor MCP que reúne Blender sem interface, Meshy e projetos de jogo: inspeciona e renderiza modelos, limpa malhas geradas por IA, liga uma malha nova ao esqueleto e às animações de um personagem e roda testes e capturas de tela do jogo, configurados por projeto. Serve ainda 94 skills de modelagem como ferramentas, prompts e recursos. As operações que gastam créditos são marcadas e exigem confirmação.",
    tech: ["Python", "MCP", "Blender", "Meshy", "Godot"],
    status: "Uso interno",
    private: true,
  },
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
    demo: "https://vida-extra.vercel.app/",
    private: true,
  },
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
  {
    slug: "nephalem",
    title: "Nephalem",
    category: "games",
    tagline: "Diablo e Hellfire nativos no Windows e Android",
    desc: "Port nativo baseado no código reconstruído do DevilutionX, com launcher próprio em Kotlin, painel de trapaças para um jogador, upscale AMD FSR 1.0 e atualização automática. Os dados do jogo não são distribuídos: é preciso a própria cópia original.",
    tech: ["C++", "CMake", "Kotlin", "Compose", "AMD FSR"],
    status: "v1.3.0",
    repo: gh("Nephalem"),
    icon: "/projects/icons/nephalem.webp",
  },
  {
    slug: "age-of-nostalgia",
    title: "Age of Nostalgia",
    category: "games",
    tagline: "Age of Empires II original no celular e no PC",
    desc: "Launcher sobre o motor OpenAoK que prepara o jogo de 1999 a partir do CD do próprio jogador, direto no aparelho, com controles de toque, suporte a gamepad e save states. Nenhum arquivo do jogo é distribuído.",
    tech: ["Kotlin", "Compose", "Python", "C++"],
    status: "v1.3.0",
    repo: gh("AgeOfNostalgia"),
    icon: "/projects/icons/age-of-nostalgia.webp",
  },
  {
    slug: "maya",
    title: "Maya",
    category: "games",
    tagline: "Septerra Core no Android e no Windows",
    desc: "Executa o jogo original do próprio usuário em um interpretador x86 escrito para o projeto, com as chamadas do Windows atendidas por uma reimplementação sobre SDL 3, controles de toque e tradução dos textos para o português. Sem afiliação com os detentores da marca.",
    tech: ["C++", "C", "SDL3", "Android NDK"],
    status: "Beta 0.6.0",
    repo: gh("Maya"),
    icon: "/projects/icons/maya.webp",
  },
  {
    slug: "zomb1",
    title: "Zomb1",
    category: "games",
    tagline: "Shred Dead no Android",
    desc: "Launcher que instala Wine e Box64 no próprio aparelho e roda a cópia do jogo para Windows do usuário, com ajustes de gráficos e driver, painel de trapaças e atualização automática. Nenhum arquivo do jogo é distribuído.",
    tech: ["Kotlin", "Compose", "Wine", "Box64"],
    status: "v1.0.7",
    repo: gh("Zomb1"),
    icon: "/projects/icons/zomb1.webp",
  },
  {
    slug: "awakenowlink",
    title: "Awakenowlink",
    category: "games",
    tagline: "Launcher nativo ARM64 para Android",
    desc: "Prepara e compila no próprio aparelho, a partir dos arquivos extraídos da cópia do usuário, uma execução nativa de The Legend of Zelda: Link's Awakening com renderização em Vulkan. Os arquivos do jogo não são distribuídos. Sem afiliação com a Nintendo.",
    tech: ["C++", "Vulkan", "Android NDK"],
    status: "v0.2.9",
    repo: gh("Awakenowlink"),
    icon: "/projects/icons/awakenowlink.webp",
  },
  {
    slug: "mistress-of-blood",
    title: "Mistress of Blood",
    category: "games",
    tagline: "Metroidvania gótico com combate exigente",
    desc: "Antonius Ravel é um caçador de monstros que volta à ativa quando um demônio leva a filha dele. O jogador explora vilas, criptas e florestas interligadas, enfrenta 13 chefes e passa a usar as almas deles como golpes de combate. É o maior projeto da Antônio Rafael Games até agora, e cuido da direção e do desenvolvimento. A demonstração grátis para Android traz as duas primeiras fases completas, e o jogo final será lançado na Steam e na Google Play.",
    tech: ["Godot 4", "GDScript", "Blender", "Android"],
    status: "Demonstração no ar",
    featured: true,
    private: true,
    demo: MOB_SITE,
    images: [
      {
        src: "/projects/mistress-of-blood/poder-mae-do-poco.webp",
        alt: "Antonius solta o Grito do Poço: o espírito da Mãe do Poço surge gigante e uma onda arrasta os inimigos",
        width: 1000,
        height: 406,
      },
      {
        src: "/projects/mistress-of-blood/poder-carrasco.webp",
        alt: "A alma do Carrasco ergue uma forca vermelha que iça os inimigos",
        width: 1000,
        height: 406,
      },
      {
        src: "/projects/mistress-of-blood/poder-estrige.webp",
        alt: "As asas roxas da Estrige fazem chover penas em brasa",
        width: 1000,
        height: 406,
      },
    ],
    videos: [
      mobVideo("Trailer", "trailer"),
      mobVideo("Vaelkhor", "luta-vaelkhor"),
      mobVideo("O Balseiro", "luta-balseiro"),
      mobVideo("O Fundidor", "luta-fundidor"),
      mobVideo("O Carrasco", "luta-carrasco"),
      mobVideo("Morvath", "luta-morvath"),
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
    slug: "unfallen",
    title: "Unfallen",
    category: "games",
    tagline: "Ação e sobrevivência isométrica 2.5D",
    desc: "Jogo web de sobrevivência narrativa ambientado em um hospital durante o colapso de uma pandemia. Motor isométrico com colisão e depth-sorting, estamina e lanterna, inventário de 12 slots, inimigos com detecção, autenticação Firebase e cloud save em MongoDB.",
    tech: ["TypeScript", "Next.js", "Phaser 3", "Firebase Auth", "MongoDB"],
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
  {
    slug: "nutritrack-br",
    title: "Nutritrack BR",
    category: "android",
    tagline: "Controle alimentar em Flutter",
    desc: "App Flutter para controle alimentar.",
    tech: ["Flutter", "Dart"],
    status: "Repositório público",
    repo: gh("Nutritrack_BR"),
  },
  {
    slug: "paguei",
    title: "Paguei!",
    category: "android",
    tagline: "Controle de economia em Flutter",
    desc: "App Flutter para organização financeira.",
    tech: ["Flutter", "Dart"],
    status: "Repositório público",
    repo: gh("paguei-"),
  },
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
    slug: "mountrack-mobile",
    title: "MounTrack Mobile",
    category: "web",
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
  "nutritrack-br",
  "paguei",
  "raio-de-sol",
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

/** O projeto com cinema próprio, no alto da página */
export const SPOTLIGHT = PROJECTS.find((p) => p.videos?.length);
