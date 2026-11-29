import { MapPin, Wrench, ShieldCheck, ArrowDown } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { buttonVariants } from "@/components/ui/button";
import { EMPRESA } from "@/data/empresa";

const destaques = [
  { icone: MapPin, texto: "Piracicaba e região" },
  { icone: Wrench, texto: "Instalação & manutenção" },
  { icone: ShieldCheck, texto: "Serviço de confiança" },
];

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-navy pt-24 md:pt-28"
    >
      {/* Brilhos de fundo sutis */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-ciano/20 blur-3xl" />
        <div className="absolute -bottom-32 left-1/4 h-96 w-96 rounded-full bg-azul/20 blur-3xl" />
      </div>

      <div className="container relative grid items-center gap-10 pb-16 md:pb-20 lg:grid-cols-2 lg:gap-8">
        {/* Texto */}
        <div className="max-w-xl">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-white/85">
              <MapPin className="h-4 w-4 text-ciano" aria-hidden="true" />
              Climatização profissional em {EMPRESA.area}
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 text-balance text-4xl font-extrabold leading-[1.08] tracking-tighter2 text-white sm:text-5xl lg:text-6xl">
              Seu conforto é a{" "}
              <span className="text-ciano">nossa prioridade.</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 text-lg leading-relaxed text-white/80">
              Instalação, manutenção e higienização de ar-condicionado com
              atendimento ágil, organizado e de confiança — soluções completas
              em climatização para sua casa ou empresa.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {/* Botão principal em azul médio */}
              <WhatsAppButton
                label="Solicite seu orçamento"
                variant="secondary"
                size="lg"
              />
              <a
                href="#servicos"
                className={buttonVariants({
                  variant: "outlineLight",
                  size: "lg",
                })}
              >
                Ver serviços
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <ul className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/75">
              {destaques.map(({ icone: Icone, texto }) => (
                <li key={texto} className="flex items-center gap-2">
                  <Icone className="h-4 w-4 text-ciano" aria-hidden="true" />
                  {texto}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Imagem do proprietário com a marca */}
        <Reveal delay={200} className="relative">
          <div className="relative mx-auto max-w-lg lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-4 translate-y-4 rounded-3xl border border-white/10 bg-white/5"
            />
            <img
              src="/hero-proprietario.png"
              alt="Proprietário da DarcTem ao lado do veículo com a identidade visual da empresa"
              className="relative w-full rounded-3xl object-cover shadow-glow"
              width={720}
              height={560}
            />
          </div>
        </Reveal>
      </div>

      {/* Transição suave para a próxima seção */}
      <a
        href="#sobre"
        aria-label="Ir para a seção Sobre"
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-white/50 transition-colors hover:text-white md:flex"
      >
        <span className="text-[11px] uppercase tracking-[0.2em]">Role</span>
        <ArrowDown
          className="h-5 w-5 animate-bounce motion-reduce:animate-none"
          aria-hidden="true"
        />
      </a>
    </section>
  );
}
