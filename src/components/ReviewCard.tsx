import { useState } from "react";
import { Star, Quote } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Avaliacao } from "@/data/avaliacoes";

/** Acima deste número de caracteres, mostramos "Ler mais". */
const LIMITE_PREVIA = 220;

export function ReviewCard({ avaliacao }: { avaliacao: Avaliacao }) {
  const [expandido, setExpandido] = useState(false);
  const longo = avaliacao.comentario.length > LIMITE_PREVIA;

  return (
    <article className="flex h-full flex-col rounded-2xl bg-white p-7 shadow-card">
      <div className="flex items-center justify-between">
        <div
          className="flex items-center gap-0.5"
          role="img"
          aria-label={`${avaliacao.estrelas} de 5 estrelas`}
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={cn(
                "h-4 w-4",
                i < avaliacao.estrelas
                  ? "fill-ciano text-ciano"
                  : "fill-gelo text-gelo"
              )}
              aria-hidden="true"
            />
          ))}
        </div>
        <Quote
          className="h-8 w-8 text-gelo"
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </div>

      <p
        className={cn(
          "mt-4 flex-1 text-sm leading-relaxed text-muted-foreground",
          longo && !expandido && "line-clamp-4"
        )}
      >
        {avaliacao.comentario}
      </p>

      {longo && (
        <button
          type="button"
          onClick={() => setExpandido((v) => !v)}
          className="mt-3 self-start text-sm font-semibold text-secondary transition-colors hover:text-ciano"
          aria-expanded={expandido}
        >
          {expandido ? "Ler menos" : "Ler mais"}
        </button>
      )}

      <div className="mt-5 flex items-center gap-3 border-t border-border pt-4">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">
          {avaliacao.nome.charAt(0)}
        </span>
        <div>
          <p className="text-sm font-semibold text-grafite">
            {avaliacao.nome}
          </p>
          <p className="text-xs text-muted-foreground">Cliente DarcTem</p>
        </div>
      </div>
    </article>
  );
}
