import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Compare } from "@/components/ui/compare";
import {
  ElegantCarousel,
  type ElegantCarouselSlide,
} from "@/components/ui/elegant-carousel";
import {
  CINTEDI_SLIDES,
  LABPROSANGUE_SLIDES,
  MEDICALAB_SLIDES,
  SOFIA_SLIDES,
} from "@/lib/constants";
import {
  CalendarCheck,
  ExternalLink,
  FlaskConical,
  KeyRound,
  MessagesSquare,
  Package,
  Printer,
  Radio,
  ReceiptText,
  Server,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Tv,
  Workflow,
} from "lucide-react";

const THEMES = {
  emerald: {
    badge: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
    dot: "bg-emerald-400",
    icon: "text-emerald-300",
    button:
      "border-emerald-400/30 bg-emerald-400/10 text-emerald-200 hover:border-emerald-400/60 hover:bg-emerald-400/20 hover:text-white",
  },
  amber: {
    badge: "border-amber-400/20 bg-amber-400/10 text-amber-300",
    dot: "bg-amber-400",
    icon: "text-amber-300",
    button:
      "border-amber-400/30 bg-amber-400/10 text-amber-200 hover:border-amber-400/60 hover:bg-amber-400/20 hover:text-white",
  },
  rose: {
    badge: "border-rose-400/20 bg-rose-400/10 text-rose-300",
    dot: "bg-rose-400",
    icon: "text-rose-300",
    button:
      "border-rose-400/30 bg-rose-400/10 text-rose-200 hover:border-rose-400/60 hover:bg-rose-400/20 hover:text-white",
  },
  red: {
    badge: "border-red-400/20 bg-red-400/10 text-red-300",
    dot: "bg-red-400",
    icon: "text-red-300",
    button:
      "border-red-400/30 bg-red-400/10 text-red-200 hover:border-red-400/60 hover:bg-red-400/20 hover:text-white",
  },
} as const;

interface ShowcaseBullet {
  icon: LucideIcon;
  text: string;
}

interface ShowcaseCardProps {
  badge: string;
  accent: keyof typeof THEMES;
  title: string;
  description: string;
  bullets: ShowcaseBullet[];
  tags: string[];
  href: string;
  linkLabel: string;
  slides: ElegantCarouselSlide[];
  footer?: ReactNode;
  className?: string;
}

function ShowcaseCard({
  badge,
  accent,
  title,
  description,
  bullets,
  tags,
  href,
  linkLabel,
  slides,
  footer,
  className = "mt-12",
}: ShowcaseCardProps) {
  const theme = THEMES[accent];

  return (
    <article
      className={`${className} overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] shadow-2xl`}
    >
      <div className="grid gap-0 lg:grid-cols-2">
        <div className="flex flex-col justify-center p-8 sm:p-12">
          <span
            className={`mb-4 inline-flex w-fit items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] ${theme.badge}`}
          >
            <span className={`h-1.5 w-1.5 animate-pulse rounded-full ${theme.dot}`} />
            {badge}
          </span>
          <h3 className="text-2xl font-bold tracking-tight text-white sm:text-4xl">
            {title}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-neutral-300">
            {description}
          </p>
          <ul className="mt-6 space-y-3 text-sm text-neutral-300">
            {bullets.map((bullet) => (
              <li key={bullet.text} className="flex items-start gap-3">
                <bullet.icon className={`mt-0.5 h-4 w-4 shrink-0 ${theme.icon}`} />
                {bullet.text}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-neutral-300"
              >
                {tag}
              </span>
            ))}
          </div>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-8 inline-flex w-fit items-center gap-2 rounded-2xl border px-6 py-3.5 text-sm font-semibold transition-colors ${theme.button}`}
          >
            <ExternalLink className="h-4 w-4" />
            {linkLabel}
          </a>
        </div>

        <div className="flex items-center bg-black/40 p-6 sm:p-10">
          <ElegantCarousel slides={slides} className="w-full" />
        </div>
      </div>

      {footer ? (
        <div className="border-t border-white/10 bg-black/40 px-6 pb-8 pt-8 sm:px-10 sm:pb-10">
          {footer}
        </div>
      ) : null}
    </article>
  );
}

export function ProjectsSection() {
  return (
    <section id="projetos" className="mx-auto w-full max-w-6xl px-6 pb-24 sm:pb-32">
      <span className="mb-4 inline-flex w-fit items-center rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-neutral-300">
        Projetos
      </span>
      <h2 className="max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
        Projetos de Alta Complexidade
      </h2>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
        Não faço apenas telas — projeto arquiteturas distribuídas que
        resolvem problemas reais de escala, tempo real e borda.
      </p>

      <ShowcaseCard
        badge="Projeto principal"
        accent="emerald"
        title="Sofia IA - Gestão Distribuída Cloud-to-Edge"
        description="Plataforma multi-tenant com WebSockets em tempo real, agente local em Rust (Tauri) para integração com impressoras térmicas e otimização extrema de CPU/RAM para Smart TVs legadas (Tizen/WebOS)."
        bullets={[
          {
            icon: Radio,
            text: "WebSockets em tempo real com reconexão e fallback por tenant.",
          },
          {
            icon: Printer,
            text: "Agente local em Rust (Tauri) para impressão térmica sem depender da nuvem.",
          },
          {
            icon: Tv,
            text: "Otimização extrema de CPU/RAM para Smart TVs legadas (Tizen/WebOS).",
          },
          {
            icon: Workflow,
            text: "Pipeline ouro: GitHub Actions + GHCR + Ansible em job único (build-and-deploy) com preservação de .env e volume do PostgreSQL.",
          },
          {
            icon: Server,
            text: "VPS com Nginx roteando três serviços (api, telas e site), PostgreSQL 15 e prisma migrate deploy no boot da API.",
          },
          {
            icon: Smartphone,
            text: "Aplicativo Android/Totem em Tauri com APK próprio, CORS nativo, priorização de logo e sessão de impressão roteada.",
          },
          {
            icon: ReceiptText,
            text: "Módulo de recibos em Next.js (standalone) exclusivo para ADMIN_GERAL, com numeração sequencial idempotente, cancelamento auditado e PDF A4 em duas vias.",
          },
          {
            icon: MessagesSquare,
            text: "Chat interno com canal geral e salas 1:1 via sockets, além de governança por bot (!feature, auditoria de CI/CD e relatórios no #dev-agents).",
          },
        ]}
        tags={[
          "Multi-tenant",
          "WebSockets",
          "Rust / Tauri",
          "Tizen / WebOS",
          "Edge",
          "GitHub Actions",
          "GHCR",
          "Ansible",
          "Nginx",
          "PostgreSQL",
          "Next.js",
          "Android / APK",
        ]}
        href="https://sofiaapp.com.br/"
        linkLabel="Visitar sofiaapp.com.br"
        slides={SOFIA_SLIDES}
        footer={
          <>
            <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.25em] text-neutral-400">
              Antes × Depois — painel legado vs SOFIA
            </p>
            <Compare
              firstImage="/imgs/chamadorFeio.jpg"
              secondImage="/imgs/Chamas.png"
              slideMode="drag"
              className="aspect-[16/9] w-full"
            />
          </>
        }
      />

      <ShowcaseCard
        badge="Projeto em produção"
        accent="amber"
        title="CINTEDI - Plataforma de Congresso Internacional"
        description="Desenvolvimento e deploy de uma plataforma Fullstack para gestão de eventos acadêmicos, incluindo autenticação OTP, processamento de pagamentos, submissão e avaliação de artigos científicos."
        bullets={[
          {
            icon: Server,
            text: "Gestão de infraestrutura com painéis, DNS e serviços de e-mail corporativo.",
          },
          {
            icon: ShieldCheck,
            text: "Arquitetura segura para transações e dados acadêmicos.",
          },
        ]}
        tags={["Fullstack", "OTP", "Pagamentos", "DNS", "Infra"]}
        href="https://cintedi.com/"
        linkLabel="Visitar cintedi.com"
        slides={CINTEDI_SLIDES}
        className="mt-6"
      />

      <ShowcaseCard
        badge="Sistema em produção"
        accent="rose"
        title="Prosangue Diagnóstico - Portal e Sistema Clínico"
        description="Plataforma completa para laboratório de análises clínicas e centro médico: portal público com catálogo de exames, unidades e agendamento, além de painel administrativo autenticado."
        bullets={[
          {
            icon: FlaskConical,
            text: "Catálogo com 195 exames, filtro alfabético e orientações de preparo.",
          },
          {
            icon: CalendarCheck,
            text: "Solicitação de consultas por especialidade direto pelo site.",
          },
          {
            icon: KeyRound,
            text: "Painel administrativo autenticado para gestão de conteúdo e unidades.",
          },
        ]}
        tags={["React", "Vite", "SPA", "Saúde", "Admin"]}
        href="https://labprosangue.com.br/"
        linkLabel="Visitar labprosangue.com.br"
        slides={LABPROSANGUE_SLIDES}
        className="mt-6"
      />

      <ShowcaseCard
        badge="Sistema em produção"
        accent="red"
        title="MedicaLab - Catálogo e Orçamento B2B"
        description="Plataforma B2B para distribuidora de produtos médicos, hospitalares e laboratoriais: catálogo com filtros e vitrine, montagem de orçamento e área administrativa."
        bullets={[
          {
            icon: Package,
            text: "Catálogo com SKUs, registro ANVISA e filtros por categoria e marca.",
          },
          {
            icon: ShoppingCart,
            text: "Montagem de orçamento direto da vitrine de produtos.",
          },
          {
            icon: KeyRound,
            text: "Painel administrativo para gestão de catálogo e conteúdo.",
          },
        ]}
        tags={["React", "Vite", "B2B", "Catálogo", "Admin"]}
        href="https://medicalabsolucoes.com/"
        linkLabel="Visitar medicalabsolucoes.com"
        slides={MEDICALAB_SLIDES}
        className="mt-6"
      />
    </section>
  );
}
