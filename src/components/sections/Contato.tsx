import { MessageCircle, MapPin, Clock, Instagram } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import {
  WHATSAPP_URL,
  WHATSAPP_NUMERO_EXIBICAO,
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
  AREA_ATENDIMENTO,
  HORARIO_ATENDIMENTO,
} from "@/data/contato";

interface InfoItem {
  icone: LucideIcon;
  rotulo: string;
  valor: string;
  href?: string;
}

const infos: InfoItem[] = [
  {
    icone: MessageCircle,
    rotulo: "WhatsApp / Telefone",
    valor: WHATSAPP_NUMERO_EXIBICAO,
    href: WHATSAPP_URL,
  },
  {
    icone: MapPin,
    rotulo: "Área de atendimento",
    valor: AREA_ATENDIMENTO,
  },
  {
    icone: Clock,
    rotulo: "Atendimento",
    valor: HORARIO_ATENDIMENTO,
  },
  {
    icone: Instagram,
    rotulo: "Instagram",
    valor: INSTAGRAM_HANDLE,
    href: INSTAGRAM_URL,
  },
];

export function Contato() {
  return (
    <section id="contato" className="bg-white py-20 md:py-28">
      <div className="container">
        <SectionHeading
          eyebrow="Contato"
          title="Vamos cuidar do seu conforto?"
          description="Fale com a DarcTem pelo WhatsApp e receba um atendimento ágil, direto e sem compromisso."
        />

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-2">
          {/* Informações de atendimento */}
          <Reveal className="grid gap-4 sm:grid-cols-2">
            {infos.map((info) => {
              const conteudo = (
                <>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gelo text-secondary">
                    <info.icone
                      className="h-5 w-5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {info.rotulo}
                    </span>
                    <span className="mt-0.5 block break-words text-[15px] font-semibold leading-snug text-grafite">
                      {info.valor}
                    </span>
                  </span>
                </>
              );

              return info.href ? (
                <a
                  key={info.rotulo}
                  href={info.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-border bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-ciano/40 hover:shadow-soft"
                >
                  {conteudo}
                </a>
              ) : (
                <div
                  key={info.rotulo}
                  className="flex items-center gap-4 rounded-2xl border border-border bg-white p-5 shadow-card"
                >
                  {conteudo}
                </div>
              );
            })}
          </Reveal>

          {/* Bloco de destaque */}
          <Reveal delay={120}>
            <div className="relative flex h-full flex-col justify-center overflow-hidden rounded-3xl bg-navy p-8 text-white shadow-soft sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-ciano/20 blur-3xl"
              />
              <img
                src="/mascote.png"
                alt=""
                aria-hidden="true"
                className="absolute -bottom-4 right-4 hidden h-28 w-auto opacity-90 drop-shadow-xl sm:block"
                width={112}
                height={112}
                loading="lazy"
              />
              <div className="relative max-w-sm">
                <h3 className="text-2xl font-bold sm:text-3xl">
                  Fale com a nossa equipe
                </h3>
                <p className="mt-3 text-white/80">
                  Atendimento ágil e sem compromisso pelo WhatsApp. Tire suas
                  dúvidas e solicite seu orçamento com a DarcTem.
                </p>
                <div className="mt-7">
                  <WhatsAppButton label="Falar no WhatsApp" size="lg" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
