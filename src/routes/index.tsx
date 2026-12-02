import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import type { ReactElement, ReactNode } from "react";
import {
  ArrowRight,
  BadgeCheck,
  ChevronDown,
  ClipboardList,
  Flame,
  Phone,
  Rocket,
  Search,
  TrendingDown,
  TrendingUp,
  Users,
  Waves,
} from "lucide-react";

import logo from "@/assets/blueocean-logo.png.asset.json";
import mockup from "@/assets/hero-sislav-mockup.png.asset.json";
import airticlesLogo from "@/assets/logo-airticles.png.asset.json";
import catajobLogo from "@/assets/logo-catajob.png.asset.json";
import doxaLogo from "@/assets/logo-doxa.png.asset.json";
import elevarLogo from "@/assets/logo-elevar-commerce.png.asset.json";
import koncluiLogo from "@/assets/logo-konclui.png.asset.json";
import licitanteLogo from "@/assets/logo-licitante-prime.png.asset.json";
import timeIsMoneyLogo from "@/assets/logo-time-is-money.png.asset.json";
import { LeadModal } from "@/components/landing/lead-modal";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Blue Ocean | Escale o MRR do seu software" },
      {
        name: "description",
        content: "Mídia paga e processo comercial para escalar o MRR com CAC controlado.",
      },
    ],
  }),
  component: Index,
});

const LOGOS = [
  { src: koncluiLogo.url, alt: "Koncluí" },
  { src: airticlesLogo.url, alt: "Airticles" },
  { src: licitanteLogo.url, alt: "Licitante Prime" },
  { src: catajobLogo.url, alt: "Catajob" },
  { src: elevarLogo.url, alt: "Elevar Commerce" },
  { src: timeIsMoneyLogo.url, alt: "Time is Money" },
  { src: doxaLogo.url, alt: "Doxa" },
];

const DORES = [
  { icon: TrendingDown, text: "Vendas novas inconstantes: mês bom, mês ruim." },
  { icon: Flame, text: "CAC subindo todo mês, mesmo tentando estratégias novas e/ou trocando de agências." },
  { icon: Users, text: "Reunião de venda que não fecha: o lead chega e esfria na reunião." },
];

const PASSOS = [
  {
    icon: Search,
    title: "Diagnóstico",
    text: "a gente diagnostica suas campanhas (caso já invista, se não, analisamos seu processo de geração de lead atual) e seu processo comercial sob o olhar da nossa metodologia para poder encontrar os gargalos.",
  },
  {
    icon: ClipboardList,
    title: "Plano",
    text: "oferta, funil de vendas, mídia paga e processo comercial desenhados de forma personalizada para o seu software.",
  },
  {
    icon: Rocket,
    title: "Execução e acompanhamento",
    text: "squad dedicado rodando e ajustando o plano com você toda semana. Além de um Diretor comercial as a service para treinar, capacitar e acompanhar o seu time que transforma lead em receita.",
  },
];

type Case = { name: string; logo: string; note?: string; value: string; desc: string };

const CASES: Array<Case> = [
  { name: "Koncluí", logo: koncluiLogo.url, value: "R$ 202 mil", desc: "de MRR em vendas vindas do tráfego" },
  { name: "Time is Money", logo: timeIsMoneyLogo.url, value: "R$ 1,4 milhão", desc: "de MRR" },
  { name: "Licitante Prime", logo: licitanteLogo.url, value: "ROAS 5x", desc: "" },
  {
    name: "Doxa",
    logo: doxaLogo.url,
    note: "(nosso software)",
    value: "+R$1MM",
    desc: "Já faturamos mais de R$1MM em 7 meses",
  },
];

const FAQ = [
  {
    q: "Vocês garantem o resultado?",
    a: "Garantimos método e execução de alto nível. O resultado vem disso: a maioria dos clientes vê o MRR crescer nos primeiros 3 a 6 meses.",
  },
  {
    q: "Já tenho time de marketing. Faz sentido?",
    a: "Sim. A gente entra como extensão do seu time, cuidando do que trava o crescimento.",
  },
];

function CTA({
  onClick,
  children,
  className,
}: {
  onClick: () => void;
  children?: ReactNode;
  className?: string;
}): ReactElement {
  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      <button
        type="button"
        onClick={onClick}
        className="btn-glow group inline-flex items-center gap-4 rounded-full bg-primary py-3 pl-8 pr-3 text-lg font-semibold text-primary-foreground transition-transform hover:scale-105"
      >
        Falar com consultor
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-primary-foreground/35 bg-primary-foreground/10">
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </button>
      {children}
    </div>
  );
}

function Index(): ReactElement {
  const [open, setOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const openForm = (): void => {
    setOpen(true);
  };

  return (
    <div className="bg-ocean min-h-screen overflow-x-hidden text-foreground">
      {/* Topo */}
      <section className="relative px-4 pb-12 pt-6">
        <div className="pointer-events-none absolute -right-40 -top-40 size-[36rem] rounded-full border border-primary/10 animate-spin-slow" />
        <div className="pointer-events-none absolute -right-20 -top-20 size-[26rem] rounded-full border border-dashed border-primary/15 animate-spin-slow" />
        <header className="mx-auto flex max-w-6xl justify-center">
          <img src={logo.url} alt="Blue Ocean" width={85} height={45} className="h-12 w-auto" />
        </header>
        <div className="mx-auto mt-8 grid max-w-6xl items-center gap-10 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          <div className="animate-fade-up text-center md:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              <BadgeCheck className="size-4 animate-wiggle" />
              Para donos de softwares que já faturam
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Em 2027, saia de <span className="text-gradient-cyan">R$10mil de MRR</span> para mais de{" "}
              <span className="text-gradient-cyan">R$500mil</span> assim como a Sislav
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl md:mx-0">
              Mídia paga e processo comercial para escalar o MRR com CAC controlado.
            </p>
            <div className="mt-8">
              <CTA className="md:items-start" onClick={openForm}>
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="size-4 text-primary animate-wiggle" />
                  Você recebe uma ligação do nosso time em até 5 minutos.
                </p>
              </CTA>
            </div>
          </div>
          <div className="animate-fade-up relative mx-auto w-full max-w-sm sm:max-w-md md:max-w-none">
            <div className="card-glass absolute -left-4 -top-8 hidden w-36 -rotate-6 rounded-2xl p-4 shadow-elegant md:block lg:-left-6 lg:w-40">
              <div className="space-y-2">
                <span className="block h-3 w-4/5 rounded-full bg-primary/45 blur-[2px]" />
                <span className="block h-3 w-3/5 rounded-full bg-accent/60 blur-[2px]" />
                <span className="block h-3 w-2/3 rounded-full bg-glow-blue/50 blur-[2px]" />
              </div>
            </div>
            <div className="card-glass relative rounded-[2rem] p-3 shadow-elegant sm:p-4">
              <img
                src={mockup.url}
                alt="Telas e peças de marketing da Sislav"
                className="mx-auto max-h-[26rem] w-full object-contain md:max-h-[30rem] lg:max-h-[34rem]"
              />
            </div>
            <div className="card-glass absolute -bottom-6 -right-2 hidden w-36 rotate-6 rounded-2xl p-4 shadow-elegant md:block lg:-bottom-8 lg:-right-4 lg:w-44">
              <div className="space-y-2">
                <span className="block h-3 w-3/5 rounded-full bg-primary/45 blur-[2px]" />
                <span className="block h-3 w-4/5 rounded-full bg-accent/60 blur-[2px]" />
                <span className="block h-3 w-1/2 rounded-full bg-glow-blue/50 blur-[2px]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Barra de prova */}
      <section className="border-y border-border bg-background/40 py-10">
        <div className="mx-auto grid max-w-4xl gap-8 px-4 text-center sm:grid-cols-2">
          <div>
            <p className="text-gradient-cyan text-5xl font-extrabold sm:text-6xl">+1.000</p>
            <p className="mt-2 text-muted-foreground">softwares atendidos</p>
          </div>
          <div>
            <p className="text-gradient-cyan text-5xl font-extrabold sm:text-6xl">6 anos</p>
            <p className="mt-2 text-muted-foreground">só com software</p>
          </div>
        </div>
        <div className="relative mt-12 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
          <div className="flex w-max animate-marquee items-center gap-16">
            {[...LOGOS, ...LOGOS].map((l, i) => (
              <img
                key={`${l.alt}-${String(i)}`}
                src={l.src}
                alt={l.alt}
                loading="lazy"
                className="h-10 w-auto shrink-0 opacity-75 sm:h-12"
              />
            ))}
          </div>
        </div>
      </section>

      {/* O que trava */}
      <section className="px-4 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-3xl font-bold sm:text-5xl">O que trava</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {DORES.map(({ icon: Icon, text }) => (
              <div key={text} className="card-glass rounded-3xl p-6">
                <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-destructive/15">
                  <Icon className="size-6 text-destructive" />
                </div>
                <p className="text-lg">{text}</p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-12 max-w-3xl text-center text-xl font-medium sm:text-2xl">
            Não é falta de lead.{" "}
            <span className="text-gradient-cyan">É falta de qualificação, processo comercial e contenção do CAC.</span>
          </p>
        </div>
      </section>

      {/* Como funciona */}
      <section className="relative px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold sm:text-5xl">Como funciona</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {PASSOS.map(({ icon: Icon, title, text }, i) => (
              <div key={title} className="card-glass group relative rounded-3xl p-8 transition-transform hover:-translate-y-2">
                <span className="absolute right-6 top-6 text-5xl font-extrabold text-primary/15">{i + 1}</span>
                <div className="animate-pulse-ring mb-6 flex size-14 items-center justify-center rounded-2xl bg-primary/15">
                  <Icon className="size-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold">
                  {i + 1}. {title}
                </h3>
                <p className="mt-3 text-muted-foreground">
                  {title}: {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resultados */}
      <section className="px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold sm:text-5xl">Resultados</h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CASES.map((c) => (
              <div
                key={c.name}
                className="relative overflow-hidden rounded-3xl border border-primary/20 bg-linear-to-br from-accent/40 to-card p-6"
              >
                <TrendingUp className="absolute right-3 top-3 size-16 text-primary/10" />
                <div className="mr-16 flex h-8 items-center gap-2">
                  <img src={c.logo} alt={c.name} className="h-7 w-auto" />
                  {c.note !== undefined && (
                    <span className="text-xs font-semibold uppercase tracking-wider text-primary">{c.note}</span>
                  )}
                </div>
                <p className="mt-4 text-3xl font-extrabold">{c.value}</p>
                {c.desc !== "" && <p className="mt-2 text-muted-foreground">{c.desc}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pra quem é */}
      <section className="px-4 py-14">
        <div className="card-glass mx-auto max-w-4xl rounded-[2rem] p-10 text-center sm:p-14">
          <Waves className="mx-auto size-12 text-primary animate-wiggle" />
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Pra quem é</h2>
          <p className="mt-6 text-xl text-muted-foreground">
            Pra empresas de software B2B que já validaram o produto, possuem receita e querem aumentar
            as vendas com previsibilidade.
          </p>
        </div>
      </section>

      {/* Daqui para baixo: superfície clara com azul #003cff */}
      <div className="on-light bg-background text-foreground">
        {/* Formulário */}
        <section className="px-4 py-10 text-center">
          <h2 className="mx-auto max-w-3xl text-3xl font-bold sm:text-4xl">
            Preencha o formulário para falar com um consultor nosso
          </h2>
          <p className="mt-3 text-muted-foreground">Em até 5 minutos entramos em contato.</p>
          <div className="mt-8">
            <CTA onClick={openForm} />
          </div>
        </section>

        {/* FAQ */}
        <section className="px-4 py-14">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center text-3xl font-bold sm:text-4xl">Perguntas frequentes</h2>
            <div className="mt-10 space-y-4">
              {FAQ.map((f, i) => {
                const isOpen = faqOpen === i;
                return (
                  <div key={f.q} className="card-glass rounded-2xl">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => {
                        setFaqOpen(isOpen ? null : i);
                      }}
                      className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-4 p-6 text-left text-lg font-semibold"
                    >
                      <span className="min-w-0">{f.q}</span>
                      <ChevronDown className={`size-5 shrink-0 text-primary transition-transform ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    {isOpen && <p className="px-6 pb-6 text-muted-foreground">{f.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Fechamento */}
        <section className="relative px-4 pb-16 pt-6">
          <div className="mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-primary/20 bg-linear-to-br from-accent/60 via-card to-background p-10 text-center sm:p-16">
            <Rocket className="mx-auto size-12 text-primary" />
            <h2 className="mt-6 text-3xl font-bold sm:text-5xl">
              O próximo software que a gente escala pode ser o seu.
            </h2>
            <div className="mt-10">
              <CTA onClick={openForm} />
            </div>
          </div>
        </section>

        <footer className="border-t border-border py-8 text-center">
          <img
            src={logo.url}
            alt="Blue Ocean"
            width={85}
            height={45}
            className="mx-auto h-8 w-auto opacity-70 brightness-0"
          />
        </footer>
      </div>

      <LeadModal
        open={open}
        onClose={() => {
          setOpen(false);
        }}
      />
    </div>
  );
}
