import { Reveal } from "@/components/Reveal";
import { Card, CardContent } from "@/components/ui/card";
import { EMPRESA, PILARES } from "@/data/empresa";

export function Sobre() {
  return (
    <section id="sobre" className="overflow-hidden bg-white py-20 md:py-28">
      <div className="container">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Foto do proprietário */}
          <Reveal className="order-1">
            <div className="relative mx-auto max-w-md lg:mx-0">
              <div
                aria-hidden="true"
                className="absolute -left-4 -top-4 h-28 w-28 rounded-2xl bg-gelo"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 h-24 w-24 rounded-2xl border-2 border-ciano/30"
              />
              <img
                src="/proprietario.png"
                alt="Responsável técnico da DarcTem Ar-Condicionado"
                className="relative w-full rounded-3xl object-cover shadow-soft"
                width={520}
                height={620}
                loading="lazy"
              />
              {/* Mascote como detalhe estratégico */}
              <img
                src="/mascote.png"
                alt=""
                aria-hidden="true"
                className="absolute -bottom-6 -left-6 hidden h-24 w-auto drop-shadow-xl sm:block"
                width={96}
                height={96}
                loading="lazy"
              />
            </div>
          </Reveal>

          {/* Texto institucional */}
          <div className="order-2">
            <Reveal>
              <span className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
                <span className="h-px w-6 bg-secondary" aria-hidden="true" />
                Quem somos
              </span>
              <h2 className="text-3xl font-bold leading-tight text-grafite sm:text-4xl">
                Experiência e compromisso em climatização
              </h2>
            </Reveal>

            <Reveal delay={80}>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                {EMPRESA.quemSomos}
              </p>
            </Reveal>

            {/* Texto humanizado opcional do responsável */}
            {EMPRESA.textoResponsavel && (
              <Reveal delay={120}>
                <blockquote className="mt-6 border-l-4 border-ciano bg-gelo/60 p-5 text-base italic leading-relaxed text-grafite">
                  {EMPRESA.textoResponsavel}
                </blockquote>
              </Reveal>
            )}
          </div>
        </div>

        {/* Missão / Visão / Valores */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {PILARES.map((pilar, i) => (
            <Reveal key={pilar.titulo} delay={i * 100}>
              <Card className="h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
                <CardContent className="flex h-full flex-col p-7">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gelo text-secondary">
                    <pilar.icone
                      className="h-6 w-6"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-lg font-bold text-grafite">
                    {pilar.titulo}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {pilar.texto}
                  </p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
