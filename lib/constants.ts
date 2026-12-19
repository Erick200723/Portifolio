import type { ElegantCarouselSlide } from "@/components/ui/elegant-carousel";

/* ---------- Stack Técnica ---------- */

export interface StackBadge {
  name: string;
  src: string;
}

export const STACK_BADGES: StackBadge[] = [
  {
    name: "Fastify",
    src: "https://img.shields.io/badge/Fastify-000000?style=flat-square&logo=fastify&logoColor=white",
  },
  {
    name: "Zod",
    src: "https://img.shields.io/badge/Zod-3E67B1?style=flat-square&logo=zod&logoColor=white",
  },
  {
    name: "Tauri",
    src: "https://img.shields.io/badge/Tauri-24C8DB?style=flat-square&logo=tauri&logoColor=white",
  },
  {
    name: "Nginx",
    src: "https://img.shields.io/badge/Nginx-009639?style=flat-square&logo=nginx&logoColor=white",
  },
  {
    name: "Vite",
    src: "https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white",
  },
  {
    name: "TailwindCSS",
    src: "https://img.shields.io/badge/TailwindCSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white",
  },
  {
    name: "AWS S3",
    src: "https://img.shields.io/badge/AWS_S3-569A31?style=flat-square&logo=amazons3&logoColor=white",
  },
];

export const CORE_STACK_IMG = {
  src: "https://skillicons.dev/icons?i=ts,nodejs,express,prisma,postgres,mysql,docker,react&theme=dark",
  alt: "Core Stack",
} as const;

/* ---------- Certificados ---------- */

export interface Certificate {
  shortTitle: string;
  title: string;
  institution: string;
  year: string;
  pdf?: string;
  thumb?: string;
}

export const CERTIFICATES: Certificate[] = [
  {
    shortTitle: "Cybersecurity",
    title: "Cibersegurança do Zero à Prática",
    institution: "Santander Open Academy",
    year: "2026",
    pdf: "/certificados/santander-ciberseguranca.png",
    thumb: "/certificados/thumbs/santander-ciberseguranca.png",
  },
  {
    shortTitle: "Linux RH104",
    title: "Getting Started with Linux Fundamentals (RH104)",
    institution: "Red Hat Training",
    year: "2026",
    pdf: "/certificados/RedHat_RH104_Linux_Fundamentals.pdf",
    thumb: "/certificados/thumbs/RedHat_RH104_Linux_Fundamentals.png",
  },
  {
    shortTitle: "Mobile Dev",
    title: "Mobile Developer Bootcamp",
    institution: "DIO · meutudo",
    year: "2025",
    pdf: "/certificados/CerificadoMobileDeveloper.pdf",
    thumb: "/certificados/thumbs/CerificadoMobileDeveloper.png",
  },
  {
    shortTitle: "HTML/CSS/JS",
    title: "MasterGeeks 01 · HTML, CSS e JavaScript",
    institution: "SuperGeeks",
    year: "2024",
    pdf: "/certificados/CertificadoMAstergeaks.pdf",
    thumb: "/certificados/thumbs/CertificadoMAstergeaks.png",
  },
  {
    shortTitle: "React",
    title: "Convenções e Qualidade de Código React",
    institution: "DIO",
    year: "2026",
    pdf: "/certificados/CertificadosDIO.pdf",
    thumb: "/certificados/thumbs/CertificadosDIO.png",
  },
  {
    shortTitle: "Python USP",
    title: "Python · Programa Paideia",
    institution: "USP · LASSU-USP",
    year: "2025",
    pdf: "/certificados/certificadoDigital.pdf",
    thumb: "/certificados/thumbs/certificadoDigital.png",
  },
  {
    shortTitle: "OpenStack",
    title: "O Mundo Open Source do OpenStack",
    institution: "Even3",
    year: "2026",
    pdf: "/certificados/cf3e5112-ac4f-420d-bb31-6fb7ff583c7f.pdf",
    thumb: "/certificados/thumbs/cf3e5112-ac4f-420d-bb31-6fb7ff583c7f.png",
  },
  {
    shortTitle: "Linux",
    title: "Linux Essentials",
    institution: "Cisco Networking Academy · NDG",
    year: "2026",
    pdf: "/certificados/Linux_Essentials_certificate_leandro-gabriel-academico-ifpb-edu-br_4aaebe9d-8624-46e0-9a20-0a1d22f5cb6b.pdf",
    thumb:
      "/certificados/thumbs/Linux_Essentials_certificate_leandro-gabriel-academico-ifpb-edu-br_4aaebe9d-8624-46e0-9a20-0a1d22f5cb6b.png",
  },
];

/* ---------- Slides dos carrosséis ---------- */

export const SOFIA_SLIDES: ElegantCarouselSlide[] = [
  {
    title: "Dashboard Administrativo",
    subtitle: "Visão multi-tenant",
    description:
      "Painel da rede com unidades, tokens e links de acesso por clínica.",
    accent: "#34d399",
    imageUrl: "/imgs/sofia/Captura%20de%20Tela%20(2529).png",
  },
  {
    title: "Relatórios em Tempo Real",
    subtitle: "Analytics da operação",
    description:
      "Senhas geradas, atendimentos finalizados e fluxo de pacientes por unidade.",
    accent: "#22d3ee",
    imageUrl: "/imgs/sofia/Captura%20de%20Tela%20(2530).png",
  },
  {
    title: "Totem de Autoatendimento",
    subtitle: "Edge na recepção",
    description:
      "Retirada de senhas no totem com impressão térmica local via agente Rust.",
    accent: "#a78bfa",
    imageUrl: "/imgs/sofia/Captura%20de%20Tela%20(2539).png",
  },
  {
    title: "Totem em Operação",
    subtitle: "Android / Tauri na recepção",
    description:
      "Seleção de serviços e retirada de senha no totem Android, sincronizado em tempo real com a API.",
    accent: "#a78bfa",
    imageUrl: "/imgs/sofia/sofiaBomile.jpeg",
    fit: "contain",
  },
  {
    title: "App Sofia Totem",
    subtitle: "APK instalado no dispositivo",
    description:
      "Aplicativo Android/Totem em Tauri instalado no aparelho, com CORS nativo e conexão direta à API.",
    accent: "#818cf8",
    imageUrl: "/imgs/sofia/sofiamobile.jpeg",
    fit: "contain",
  },
];

export const CINTEDI_SLIDES: ElegantCarouselSlide[] = [
  {
    title: "Portal do Evento",
    subtitle: "VI CINTEDI 2027",
    description:
      "Homepage do congresso internacional de educação inclusiva.",
    accent: "#fbbf24",
    imageUrl: "/imgs/cintedi/Captura%20de%20Tela%20(2522).png",
  },
  {
    title: "Inscrições e Pagamentos",
    subtitle: "Checkout por lotes",
    description:
      "Valores online e presencial com processamento de pagamentos por lote.",
    accent: "#fb923c",
    imageUrl: "/imgs/cintedi/Captura%20de%20Tela%20(2523).png",
  },
  {
    title: "Painel Administrativo",
    subtitle: "Gestão do evento",
    description:
      "Visão geral de inscrições, modalidades e exportação de relatórios.",
    accent: "#f87171",
    imageUrl: "/imgs/cintedi/Captura%20de%20Tela%20(2525).png",
  },
];

export const LABPROSANGUE_SLIDES: ElegantCarouselSlide[] = [
  {
    title: "Laboratório e Centro Médico",
    subtitle: "Portal público",
    description:
      "Homepage com atalho para resultados de exames e solicitação de agendamento online.",
    accent: "#fb7185",
    imageUrl: "/imgs/Labprosangue/Captura%20de%20Tela%20(3198).png",
  },
  {
    title: "Unidades e localização",
    subtitle: "Campina Grande e Catolé",
    description:
      "Cards de unidades com endereço, telefone e acesso direto ao mapa.",
    accent: "#fb7185",
    imageUrl: "/imgs/Labprosangue/Captura%20de%20Tela%20(3199).png",
  },
  {
    title: "Catálogo de exames",
    subtitle: "195 exames pesquisáveis",
    description:
      "Busca por nome, filtro alfabético e orientações de preparo para cada exame.",
    accent: "#f43f5e",
    imageUrl: "/imgs/Labprosangue/Captura%20de%20Tela%20(3200).png",
  },
  {
    title: "Agendamento de consultas",
    subtitle: "Centro médico",
    description:
      "Especialidades disponíveis com solicitação de agendamento direto pelo site.",
    accent: "#f43f5e",
    imageUrl: "/imgs/Labprosangue/Captura%20de%20Tela%20(3202).png",
  },
  {
    title: "Institucional",
    subtitle: "Quem Somos",
    description:
      "História, credibilidade e estrutura do laboratório com foco no atendimento humanizado.",
    accent: "#fb7185",
    imageUrl: "/imgs/Labprosangue/Captura%20de%20Tela%20(3201).png",
  },
  {
    title: "Painel administrativo",
    subtitle: "Acesso restrito",
    description:
      "Autenticação da equipe para gerenciar conteúdo, exames e unidades do sistema.",
    accent: "#e11d48",
    imageUrl: "/imgs/Labprosangue/Captura%20de%20Tela%20(3203).png",
  },
];

export const MEDICALAB_SLIDES: ElegantCarouselSlide[] = [
  {
    title: "Distribuidora B2B",
    subtitle: "Landing de impacto",
    description:
      "Homepage com navegação completa, área do cliente e acesso rápido ao orçamento.",
    accent: "#f87171",
    imageUrl: "/imgs/Medicalab/Captura%20de%20Tela%20(3193).png",
  },
  {
    title: "Uma marca, três frentes",
    subtitle: "Diferenciais",
    description:
      "Catálogo, qualidade, atendimento e logística apresentados em carrossel interativo.",
    accent: "#f87171",
    imageUrl: "/imgs/Medicalab/Captura%20de%20Tela%20(3194).png",
  },
  {
    title: "Catálogo de produtos",
    subtitle: "Itens com SKU e ANVISA",
    description:
      "Grade de produtos com registro ANVISA e adição ao orçamento em um clique.",
    accent: "#ef4444",
    imageUrl: "/imgs/Medicalab/Captura%20de%20Tela%20(3195).png",
  },
  {
    title: "Filtros e vitrine",
    subtitle: "Catálogo inteligente",
    description:
      "Busca por nome ou SKU, filtros por categoria e marca, ordenação e vitrine de destaque.",
    accent: "#ef4444",
    imageUrl: "/imgs/Medicalab/Captura%20de%20Tela%20(3196).png",
  },
  {
    title: "Marcas que representamos",
    subtitle: "Fabricantes parceiras",
    description:
      "Vitrine das marcas homologadas com produtos organizados por segmento.",
    accent: "#f87171",
    imageUrl: "/imgs/Medicalab/Captura%20de%20Tela%20(3197).png",
  },
  {
    title: "Gestão de catálogo",
    subtitle: "Painel administrativo",
    description:
      "Área restrita para administradores gerenciarem produtos, conteúdo e orçamentos.",
    accent: "#dc2626",
    imageUrl: "/imgs/Medicalab/Captura%20de%20Tela%20(3204).png",
  },
];
