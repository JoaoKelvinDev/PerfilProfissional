import logoPerfil from "../../../assets/logo-perfil.png";

import { motion } from "motion/react";
import { Bot, Briefcase, Github, GraduationCap, Instagram, LayoutGrid, Linkedin, MapPin, Server, Sparkles } from "lucide-react";

import { SOCIAL } from "@/lib/site";

import { SpotlightCard } from "../shared/effects";
import { fadeUp, stagger } from "../shared/motion";
import { Reveal } from "../shared/Reveal";
import { SectionHeading } from "../shared/SectionHeading";

const SKILLS = [
  {
    icon: Server,
    title: "Back-End, Dados e Auth",
    items: ["Python", "FastAPI", "SQLAlchemy", "Node.js", "Express", "PostgreSQL", "Supabase (RLS)", "SQLite", "JWT"],
  },
  {
    icon: LayoutGrid,
    title: "Front-End e Web",
    items: ["TypeScript", "React", "Next.js", "TanStack", "Vite", "Tailwind CSS", "shadcn/ui"],
  },
  {
    icon: Bot,
    title: "IA, Automação, Testes e Infra",
    items: ["n8n", "Agentes de IA", "Gemini API", "Ollama", "FFmpeg", "Docker", "Zabbix", "GitHub Actions", "pytest", "Playwright"],
  },
];

const JOURNEY = [
  {
    icon: Briefcase,
    current: true,
    title: "Desenvolvedor Full Stack (Estágio)",
    place: "Imobiliária R3R",
    period: "Nov 2026 – atual",
    points: [
      "Evolução e correção do sistema interno (front-end, API e back-end) com TypeScript e Python.",
      "Sistema próprio de chamados com a gestão de TI, substituindo pedidos manuais pelo WhatsApp.",
      "Agente de IA no WhatsApp para atendimento e qualificação de clientes, com migração para a API oficial.",
      "Sistemas internos: gestão de atividades da equipe, gerador de propostas e migração para um sistema de gestão próprio.",
      "Integração de CRM, APIs e bases de dados, com fluxos no n8n, Docker e Zabbix.",
    ],
  },
  {
    icon: Briefcase,
    title: "Estagiário de TI",
    place: "Grau Técnico · Unidade Dirceu",
    period: "Jul – Dez 2025",
    points: [
      "Instrutor e apoio técnico aos alunos, com foco em programação.",
      "Automação em Python da análise de planilhas acadêmicas.",
      "Manutenção de computadores, redes e estações de trabalho.",
    ],
  },
  {
    icon: GraduationCap,
    title: "Análise e Desenvolvimento de Sistemas",
    place: "UNINASSAU",
    period: "Concluído em 2026",
    points: [
      "Tecnólogo em ADS: desenvolvimento de software, banco de dados e engenharia de sistemas.",
      "Inglês: leitura técnica avançada e conversação básica/intermediária.",
    ],
  },
];

const LINKS = [
  { href: SOCIAL.linkedin, label: "LinkedIn", icon: Linkedin },
  { href: SOCIAL.github, label: "GitHub", icon: Github },
  { href: SOCIAL.instagram, label: "Instagram", icon: Instagram },
];

export function About() {
  return (
    <section id="sobre" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Sobre"
          title="Quem está por trás da JK Systems."
          description="Desenvolvedor Full Stack com experiência em sistemas reais de empresa, aplicada ao seu negócio."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-[340px_1fr]">
          {/* Cartão de perfil */}
          <Reveal className="glass border-beam relative overflow-hidden rounded-3xl p-8 text-center shadow-card lg:sticky lg:top-24 lg:self-start">
            <div
              aria-hidden
              className="absolute -right-20 -top-20 -z-10 h-64 w-64 rounded-full bg-primary/20 blur-3xl"
            />
            <motion.div
              className="relative mx-auto h-32 w-32"
              whileHover={{ scale: 1.05, rotate: -3 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            >
              <motion.div
                aria-hidden
                className="absolute -inset-1.5 rounded-full bg-[conic-gradient(from_0deg,oklch(0.58_0.222_264),oklch(0.8_0.12_210),transparent,oklch(0.58_0.222_264))] opacity-80 blur-[3px]"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
              <div className="relative h-full w-full overflow-hidden rounded-full border border-white/10 bg-background shadow-glow">
                <img
                  src={logoPerfil}
                  alt="Logo JK Systems"
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>

            <h3 className="mt-6 text-xl font-semibold tracking-tight">João Kelvin B. Novais</h3>
            <p className="mt-1 text-sm font-medium text-primary">Desenvolvedor Full Stack</p>
            <p className="mt-1 text-xs text-muted-foreground">Back-End · APIs · Automações · IA · Infraestrutura</p>
            <p className="mt-1 text-xs text-muted-foreground">Fundador da JK Systems · Tecnólogo em ADS</p>

            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-white/[0.03] px-3 py-1 text-xs text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              Teresina, Piauí · atendo todo o Brasil
            </div>

            <div className="mt-6 flex justify-center gap-2">
              {LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={l.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-border/60 bg-white/[0.02] text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-primary/10 hover:text-foreground hover:shadow-glow"
                >
                  <l.icon className="h-4 w-4" />
                </a>
              ))}
            </div>

            <div className="mt-8 border-t border-border/50 pt-6 text-left">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Disponibilidade
              </p>
              <div className="flex flex-wrap gap-2">
                {["Remoto", "Híbrido", "Presencial", "Freelance"].map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-6">
            {/* Texto */}
            <Reveal className="glass rounded-3xl p-8 shadow-card sm:p-10">
              <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
                <p>
                  Sou <strong className="text-foreground">Desenvolvedor Full Stack</strong>, graduado em
                  Análise e Desenvolvimento de Sistemas pela UNINASSAU. Atuo na prática com{" "}
                  <strong className="text-foreground">aplicações web</strong>,{" "}
                  <strong className="text-foreground">APIs REST</strong>,{" "}
                  <strong className="text-foreground">automações e agentes de IA</strong>, testes
                  automatizados e infraestrutura.
                </p>
                <p>
                  Pela JK Systems, transformo essa experiência em soluções sob medida: sistemas de
                  gestão, plataformas com IA, aplicativos desktop e sites que já estão em uso real, como
                  o sistema de reservas de van e o de pedidos do Açaí Ki-Delícia.
                </p>
                <p>
                  Meu foco é <strong className="text-foreground">qualidade de código</strong>, segurança
                  dos dados e desempenho em produção. Uso IA como Claude Code e Codex para ganhar
                  agilidade, sempre com revisão e testes.
                </p>
              </div>
            </Reveal>

            {/* Trajetória: linha do tempo vertical */}
            <div className="glass rounded-3xl p-6 shadow-card sm:p-8">
              <h3 className="mb-6 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Trajetória
              </h3>
              <ol className="relative space-y-8 border-l border-border/60 pl-8">
                {JOURNEY.map((j) => (
                  <motion.li
                    key={j.place}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="relative"
                  >
                    <span className="absolute -left-[49px] top-0 grid h-8 w-8 place-items-center rounded-full bg-background text-primary ring-1 ring-primary/40">
                      <j.icon className="h-4 w-4" />
                    </span>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <div>
                        <h4 className="text-base font-semibold">{j.title}</h4>
                        <p className="text-sm font-medium text-primary">{j.place}</p>
                      </div>
                      <span
                        className={
                          j.current
                            ? "inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-400 ring-1 ring-inset ring-emerald-500/30"
                            : "rounded-full bg-white/[0.04] px-2.5 py-0.5 text-xs text-muted-foreground ring-1 ring-inset ring-border"
                        }
                      >
                        {j.current && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />}
                        {j.period}
                      </span>
                    </div>
                    <ul className="mt-3 space-y-1.5">
                      {j.points.map((pt) => (
                        <li key={pt} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </motion.li>
                ))}
              </ol>
            </div>

            {/* Competências */}
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0 }}
              className="grid grid-cols-1 gap-4 md:grid-cols-3"
            >
              {SKILLS.map((g) => (
                <motion.div key={g.title} variants={fadeUp} className="h-full">
                  <SpotlightCard className="glass h-full rounded-2xl p-5 shadow-card">
                    <div className="flex items-center gap-2">
                      <g.icon className="h-4 w-4 text-primary" />
                      <h4 className="text-sm font-semibold">{g.title}</h4>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {g.items.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-border/60 bg-white/[0.03] px-2.5 py-0.5 text-[11px] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </motion.div>

            <Reveal className="flex items-center gap-3 rounded-2xl border border-primary/20 bg-primary/5 px-5 py-4 text-sm text-muted-foreground">
              <Sparkles className="h-4 w-4 shrink-0 text-primary" />
              <span>
                Experiência prática com <strong className="text-foreground">sistemas em uso real</strong>{" "}
                no dia a dia de empresas, aplicada a cada projeto que entrego.
              </span>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
