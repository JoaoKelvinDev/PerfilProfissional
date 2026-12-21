import açaikidelicia from "@/assets/açai-kidelicia.jpg";
import dataanalysissystem from "@/assets/data-analysis-system.jpg";
import usermanagementapi from "@/assets/user-management-api.jpg";
import personalfinancialcenter from "@/assets/personal-financial-center.jpg";
import radariatecnologia from "@/assets/radar-ia-tecnologia.jpg";
import sistemaveterinario from "@/assets/sistema-veterinario.jpg";
import windowsoptimizerpro from "@/assets/windows-optimizer-pro.jpg";
import autoclipsai from "@/assets/autoclips-ai.jpg";
import reservapoltronasvan from "@/assets/reserva-poltronas-van.jpg";


export type ProjectFilter = "web" | "desktop" | "ia" | "api";

export const PROJECT_FILTERS: { id: "todos" | ProjectFilter; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "web", label: "Web" },
  { id: "desktop", label: "Desktop" },
  { id: "ia", label: "IA e Automação" },
  { id: "api", label: "APIs" },
];

export const PROJECTS = [
  {
    category: "Aplicativo Desktop",

    name: "Windows Optimizer Pro",

    filters: ["desktop"] as ProjectFilter[],
    featured: true,

    description:
      "Aplicativo para Windows que analisa o computador e aplica otimizações seguras: monitoramento em tempo real, limpeza inteligente, controle de inicialização e serviços, com reversão de cada alteração e relatórios em PDF.",

    highlights: [
      "Monitoramento em tempo real",
      "Otimização reversível",
      "Instalador próprio",
    ],

    tech: [
      "Python",
      "React",
      "TypeScript",
      "SQLite",
    ],

    gradient: "from-sky-500/40 via-sky-500/10 to-transparent",

    image: windowsoptimizerpro,

    link: "https://github.com/JoaoKelvinDev/windows-optimizer-pro",
    ctaLabel: "Ver código",
  },

  {
    category: "IA e Automação",

    name: "AutoClips AI",

    filters: ["ia"] as ProjectFilter[],
    featured: true,

    description:
      "Plataforma que encontra tendências, transforma vídeos longos em cortes verticais legendados e cria vídeos animados com IA, com agenda e publicação automática no TikTok e no Kwai.",

    highlights: [
      "Radar de tendências",
      "Cortes com legenda automática",
      "Publicação agendada",
    ],

    tech: [
      "Python",
      "FastAPI",
      "React",
      "FFmpeg",
    ],

    gradient: "from-rose-500/40 via-rose-500/10 to-transparent",

    image: autoclipsai,

    link: "https://github.com/JoaoKelvinDev/autoclips-ai",
    ctaLabel: "Ver código",
  },

  {
    category: "Sistema Web",

    name: "Reserva de Poltronas de Van",

    filters: ["web"] as ProjectFilter[],
    featured: true,

    description:
      "Sistema de reservas para uma empresa de transporte: o passageiro escolhe o dia e a poltrona pelo celular, e o banco de dados impede que a mesma poltrona seja vendida duas vezes. Inclui painel administrativo.",

    highlights: [
      "Mapa de poltronas",
      "Anti-venda dupla",
      "Em produção",
    ],

    tech: [
      "React",
      "Node.js",
      "Prisma",
      "PostgreSQL",
    ],

    gradient: "from-orange-500/40 via-orange-500/10 to-transparent",

    image: reservapoltronasvan,

    link: "https://reserva-poltronas-van.vercel.app",
    ctaLabel: "Ver projeto",
  },

  {
    category: "Sistema Web",

    name: "Açaí Ki Delícia",

    filters: ["web"] as ProjectFilter[],
    featured: false,

    description:
      "Plataforma desenvolvida para facilitar pedidos online com integração direta ao WhatsApp, proporcionando uma experiência rápida para o cliente e mais organização para o negócio.",
    highlights: [
      "Responsivo",
      "Integração WhatsApp",
      "Design moderno",
    ],

    tech: [
      "React",
      "TypeScript",
      "Tailwind CSS",
    ],

    gradient: "from-blue-500/40 via-blue-500/10 to-transparent",

    image: açaikidelicia,

    link: "https://acaikideliciapl.com.br",
    ctaLabel: "Ver código",
  },

  {
    category: "Sistema de Gestão",

    name: "Data Analysis System",

    filters: ["web"] as ProjectFilter[],
    featured: false,

    description:
      "Sistema desenvolvido para automatizar processos educacionais, organizar informações e gerar análises de dados de forma rápida e eficiente.",

    highlights: [
      "Automação",
      "Relatórios",
      "Análise de Dados",
    ],

    tech: [
      "Python",
      "JavaScript",
      "HTML",
    ],

    gradient: "from-indigo-500/40 via-indigo-500/10 to-transparent",

    image: dataanalysissystem,

    link: "https://github.com/JoaoKelvinDev/Data-Analysis-System.",
    ctaLabel: "Ver código",
  },

  {
    category: "API REST",

    name: "User Management API",

    filters: ["api"] as ProjectFilter[],
    featured: false,

    description:
      "API de cadastro e login que serve de base para sites, aplicativos e sistemas com área restrita: as senhas nunca ficam expostas no banco e só usuários autenticados acessam os próprios dados.",

    highlights: [
      "Cadastro e login",
      "Senhas protegidas com hash",
      "Acesso por token JWT",
    ],

    tech: [
      "Node.js",
      "Express",
      "Sequelize",
      "MySQL",
    ],

    gradient: "from-cyan-500/40 via-cyan-500/10 to-transparent",

    image: usermanagementapi,

    link: "https://github.com/JoaoKelvinDev/user-management-api",
    ctaLabel: "Ver código",
  },
  {
    category: "Sistema Web",

    name: "Sistema Veterinário",

    filters: ["web"] as ProjectFilter[],
    featured: false,

    description:
      "Sistema de gestão para clínicas veterinárias que reúne agenda, cadastro de tutores e pacientes, prontuário versionado com exportação em PDF, orçamentos, estoque e financeiro em um só lugar.",

    highlights: [
      "Agenda e prontuário",
      "Orçamentos e estoque",
      "Controle de acesso por perfil",
    ],

    tech: [
      "React",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "Supabase",
    ],

    gradient: "from-emerald-500/40 via-emerald-500/10 to-transparent",

    image: sistemaveterinario,

    link: "https://github.com/JoaoKelvinDev/Clinica-Veterinaria",
    ctaLabel: "Ver código",
  },

  {
    category: "Sistema de Gestão",

    name: "Personal Financial Center",

    filters: ["web", "api"] as ProjectFilter[],
    featured: false,

    description:
      "Painel financeiro pessoal com contas, cartões e faturas parceladas, orçamento, contas da casa e relatórios exportáveis, com API própria e acesso protegido por login.",

    highlights: [
      "Dashboard financeiro",
      "Relatórios XLSX, PDF e CSV",
      "Testes automatizados",
    ],

    tech: [
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "Supabase",
    ],

    gradient: "from-violet-500/40 via-violet-500/10 to-transparent",

    image: personalfinancialcenter,

    // Repositório privado: sem link, o card leva ao WhatsApp
    link: "",
    ctaLabel: "Pedir demonstração",
  },

  {
    category: "Automação",

    name: "Radar de IA e Tecnologia",

    filters: ["ia", "web"] as ProjectFilter[],
    featured: false,

    description:
      "Aplicação que coleta automaticamente lançamentos e discussões sobre inteligência artificial, com busca, filtros avançados e a origem e as datas de cada item sempre visíveis.",

    highlights: [
      "Coleta automática",
      "Busca e filtros",
      "Fontes verificadas",
    ],

    tech: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Drizzle",
    ],

    gradient: "from-lime-500/40 via-lime-500/10 to-transparent",

    image: radariatecnologia,

    link: "https://github.com/JoaoKelvinDev/Signal-Watch",
    ctaLabel: "Ver código",
  },
];

export type Project = (typeof PROJECTS)[number];
