import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/SectionHeading";
import { ReviewCard } from "@/components/ReviewCard";
import { AVALIACOES } from "@/data/avaliacoes";

export function Avaliacoes() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [ativo, setAtivo] = useState(0);
  const [podeVoltar, setPodeVoltar] = useState(false);
  const [podeAvancar, setPodeAvancar] = useState(true);

  const atualizarEstado = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setPodeVoltar(scrollLeft > 4);
    setPodeAvancar(scrollLeft < scrollWidth - clientWidth - 4);

    // índice aproximado do card mais à esquerda visível
    const primeiro = el.querySelector<HTMLElement>("[data-slide]");
    const largura = primeiro?.offsetWidth ?? 1;
    const gap = 24;
    setAtivo(Math.round(scrollLeft / (largura + gap)));
  }, []);

  useEffect(() => {
    atualizarEstado();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", atualizarEstado, { passive: true });
    window.addEventListener("resize", atualizarEstado);
    return () => {
      el.removeEventListener("scroll", atualizarEstado);
      window.removeEventListener("resize", atualizarEstado);
    };
  }, [atualizarEstado]);

  const mover = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const primeiro = el.querySelector<HTMLElement>("[data-slide]");
    const largura = primeiro?.offsetWidth ?? el.clientWidth;
    el.scrollBy({ left: dir * (largura + 24), behavior: "smooth" });
  };

  const irPara = (i: number) => {
    const el = trackRef.current;
    if (!el) return;
    const primeiro = el.querySelector<HTMLElement>("[data-slide]");
    const largura = primeiro?.offsetWidth ?? el.clientWidth;
    el.scrollTo({ left: i * (largura + 24), behavior: "smooth" });
  };

  // Oculta a seção automaticamente se não houver depoimentos.
  if (AVALIACOES.length === 0) return null;

  return (
    <section id="avaliacoes" className="relative overflow-hidden bg-navy py-20 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-ciano/10 blur-3xl"
      />
      <div className="container relative">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            dark
            align="left"
            eyebrow="Avaliações"
            title="A confiança dos nossos clientes é o que nos move."
            className="md:mx-0"
          />

          {/* Controles do carrossel */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => mover(-1)}
              disabled={!podeVoltar}
              aria-label="Avaliação anterior"
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-200",
                podeVoltar
                  ? "hover:border-ciano hover:bg-white/10"
                  : "cursor-not-allowed opacity-40"
              )}
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => mover(1)}
              disabled={!podeAvancar}
              aria-label="Próxima avaliação"
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-200",
                podeAvancar
                  ? "hover:border-ciano hover:bg-white/10"
                  : "cursor-not-allowed opacity-40"
              )}
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Trilho */}
        <ul
          ref={trackRef}
          className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {AVALIACOES.map((avaliacao) => (
            <li
              key={avaliacao.nome}
              data-slide
              className="w-[85%] min-w-[85%] snap-start sm:w-[48%] sm:min-w-[48%] lg:w-[31.5%] lg:min-w-[31.5%]"
            >
              <ReviewCard avaliacao={avaliacao} />
            </li>
          ))}
        </ul>

        {/* Indicadores (dots) */}
        {AVALIACOES.length > 1 && (
          <div className="mt-6 flex justify-center gap-2">
            {AVALIACOES.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => irPara(i)}
                aria-label={`Ir para a avaliação ${i + 1}`}
                aria-current={ativo === i}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  ativo === i ? "w-6 bg-ciano" : "w-2 bg-white/30 hover:bg-white/50"
                )}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
