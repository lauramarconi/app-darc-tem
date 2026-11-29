import { Check } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { Card } from "@/components/ui/card";
import { SERVICOS } from "@/data/servicos";

export function Servicos() {
  return (
    <section id="servicos" className="bg-white py-20 md:py-28">
      <div className="container">
        <SectionHeading
          eyebrow="Nossos serviços"
          title="Soluções completas em climatização"
          description="Do projeto à manutenção, cuidamos de cada etapa com técnica, organização e transparência."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICOS.map((servico, i) => (
            <Reveal key={servico.id} delay={(i % 3) * 90}>
              <Card className="group flex h-full flex-col overflow-hidden p-0 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft">
                {/* Foto do serviço com selo de ícone */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={servico.imagem}
                    alt={servico.imagemAlt}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    loading="lazy"
                    width={480}
                    height={300}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent"
                  />
                  <span className="absolute bottom-3 left-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-secondary shadow-card">
                    <servico.icone
                      className="h-5 w-5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>
                </div>

                {/* Conteúdo */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold text-grafite">
                    {servico.titulo}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {servico.descricao}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-border pt-4">
                    {servico.beneficios.map((beneficio) => (
                      <li
                        key={beneficio}
                        className="flex items-start gap-2 text-sm text-grafite"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-ciano"
                          strokeWidth={2.25}
                          aria-hidden="true"
                        />
                        <span>{beneficio}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
