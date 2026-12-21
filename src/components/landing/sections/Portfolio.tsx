import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CheckCircle2, Star, Zap } from "lucide-react";

import { WHATSAPP_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

import { PROJECT_FILTERS, PROJECTS, type Project } from "../data/projects";
import { TiltCard } from "../shared/effects";
import { fadeUp, stagger } from "../shared/motion";
import { SectionHeading } from "../shared/SectionHeading";

function ProjectCard({ p }: { p: Project }) {
  const isGithub = p.link?.includes("github");

  return (
    <motion.div
      layout
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
      className="h-full"
    >
    <TiltCard className="group h-full rounded-2xl" max={6}>
    <article
      className={cn(
        "glass relative flex h-full flex-col overflow-hidden rounded-2xl border shadow-card transition-all duration-500 hover:border-primary/40 hover:shadow-[0_30px_80px_-30px_oklch(0.58_0.222_264/0.55)]",
        p.featured ? "border-primary/40 ring-1 ring-primary/20" : "border-border/50",
      )}
    >
      {/* Imagem */}
      <div
        className={cn(
          "relative aspect-[16/10] overflow-hidden bg-gradient-to-br",
          p.gradient
        )}
      >
        {p.image && (
          <img
            src={p.image}
            alt={p.name}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
          />
        )}

        {p.featured && (
          <span className="absolute bottom-3 left-3 z-10 inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold text-primary-foreground shadow-glow">
            <Star className="h-3 w-3 fill-current" />
            Destaque
          </span>
        )}

        {/* Brilho que atravessa a imagem */}
        <div
          aria-hidden
          className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-all duration-1000 group-hover:left-[130%] group-hover:opacity-100"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />
      </div>

      {/* Conteúdo */}
      <div className="flex flex-1 flex-col p-6">

        {/* Categoria */}
        <span className="mb-4 inline-flex w-fit rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
          {p.category}
        </span>

        {/* Nome */}
        <h3 className="text-xl font-semibold tracking-tight">
          {p.name}
        </h3>

        {/* Descrição */}
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          {p.description}
        </p>

        {/* Destaques */}
        <div className="mt-6 space-y-2">
          {p.highlights.map((item) => (
            <div
              key={item}
              className="flex items-center gap-2 text-sm text-muted-foreground"
            >
              <CheckCircle2 className="h-4 w-4 text-primary" />

              <span>{item}</span>
            </div>
          ))}
        </div>

        {/* Tecnologias */}
        <div className="mt-6 border-t border-border/50 pt-5">

          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Tecnologias
          </p>

          <div className="flex flex-wrap gap-2">
            {p.tech.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border/60 bg-white/[0.03] px-3 py-1 text-xs text-muted-foreground transition-colors group-hover:border-primary/20"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Botão */}
        <div className="mt-auto pt-8">
          <a
            href={p.link || WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link relative inline-flex items-center gap-2 font-medium text-primary transition-all hover:gap-3"
          >
            {!p.link ? "Pedir demonstração" : isGithub ? "Ver código" : "Acessar projeto"}

            <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5" />
            <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover/link:w-full" />
          </a>
        </div>
      </div>
    </article>
    </TiltCard>
    </motion.div>
  );
}

type FilterId = (typeof PROJECT_FILTERS)[number]["id"];

export function Portfolio() {
  const [filter, setFilter] = useState<FilterId>("todos");

  const visible = PROJECTS.filter(
    (p) => filter === "todos" || p.filters.includes(filter),
  ).sort((a, b) => Number(b.featured) - Number(a.featured));

  // Quando a última linha do grid está cheia, o convite ocupa a largura toda
  const wideCta = visible.length % 3 === 0;

  const count = (id: FilterId) =>
    id === "todos" ? PROJECTS.length : PROJECTS.filter((p) => p.filters.includes(id)).length;

  return (
    <section
      id="portfolio"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Portfólio"
          title="Projetos que transformaram desafios em soluções digitais."
          description="Cada projeto foi desenvolvido para atender necessidades específicas, unindo estratégia, tecnologia e experiência do usuário."
        />

        <div
          role="tablist"
          aria-label="Filtrar projetos por categoria"
          className="mt-12 flex flex-wrap justify-center gap-2"
        >
          {PROJECT_FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "relative inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  active
                    ? "border-primary/60 text-primary-foreground"
                    : "border-border/60 text-muted-foreground hover:border-primary/40 hover:text-foreground",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="portfolio-filter"
                    className="absolute inset-0 -z-10 rounded-full bg-primary shadow-glow"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {f.label}
                <span
                  className={cn(
                    "rounded-full px-1.5 text-xs tabular-nums",
                    active ? "bg-white/20" : "bg-white/[0.06]",
                  )}
                >
                  {count(f.id)}
                </span>
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0, margin: "0px 0px -15% 0px" }}
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <ProjectCard
                key={project.name}
                p={project}
              />
            ))}
          </AnimatePresence>

          {/* CTA */}
          <motion.div
            layout
            variants={fadeUp}
            whileHover={{ y: -8 }}
            className={cn(
              "glass border-beam flex min-h-[520px] flex-col justify-between rounded-2xl border border-primary/20 p-8 shadow-card transition-all duration-300 hover:border-primary/40 hover:shadow-xl",
              wideCta && "lg:col-span-3 lg:min-h-0 lg:flex-row lg:items-center lg:gap-12",
            )}
          >
            <div>
              <motion.div
                className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 shadow-glow"
                animate={{ rotate: [0, -8, 8, 0], scale: [1, 1.08, 1] }}
                transition={{ duration: 3, repeat: Infinity, repeatDelay: 1.5 }}
              >
                <Zap className="h-6 w-6 text-primary" />
              </motion.div>

              <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                Novo Projeto
              </span>

              <h3 className="mt-6 text-2xl font-semibold tracking-tight">
                Vamos desenvolver a solução ideal para o seu negócio.
              </h3>

              <p className="mt-4 leading-7 text-muted-foreground">
                Sites profissionais, sistemas web e automações desenvolvidos sob
                medida para aumentar produtividade, fortalecer sua presença
                digital e otimizar processos.
              </p>

              <div className="mt-8 space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  ✓ Projeto personalizado
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  ✓ Desenvolvimento sob medida
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  ✓ Suporte durante todo o projeto
                </div>
              </div>
            </div>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine mt-10 inline-flex shrink-0 items-center justify-center rounded-xl bg-primary px-5 py-3 font-medium text-primary-foreground shadow-glow transition-all duration-300 hover:scale-[1.03]"
            >
              Solicitar orçamento

              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
