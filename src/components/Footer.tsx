import { Instagram, MessageCircle, MapPin, Clock } from "lucide-react";
import { NAV_LINKS } from "@/data/navegacao";
import { EMPRESA } from "@/data/empresa";
import {
  WHATSAPP_URL,
  WHATSAPP_NUMERO_EXIBICAO,
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
  AREA_ATENDIMENTO,
  HORARIO_ATENDIMENTO,
} from "@/data/contato";

export function Footer() {
  const ano = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white">
      <div className="container py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Marca */}
          <div className="lg:col-span-1">
            <img
              src="/logo-branco.png"
              alt={EMPRESA.nomeCompleto}
              className="h-16 w-auto md:h-20"
              width={240}
              height={80}
            />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              Climatização profissional em {AREA_ATENDIMENTO}. Instalação,
              manutenção e higienização de ar-condicionado com atendimento de
              confiança.
            </p>
          </div>

          {/* Navegação */}
          <nav aria-label="Rodapé — seções">
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-ciano">
              Navegação
            </h3>
            <ul className="mt-4 space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/75 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contato */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-ciano">
              Contato
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 transition-colors hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-ciano" aria-hidden="true" />
                  {WHATSAPP_NUMERO_EXIBICAO}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-ciano" aria-hidden="true" />
                {AREA_ATENDIMENTO}
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-ciano" aria-hidden="true" />
                {HORARIO_ATENDIMENTO}
              </li>
            </ul>
          </div>

          {/* Redes */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-ciano">
              Redes
            </h3>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white/90 transition-colors hover:bg-white/20"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              {INSTAGRAM_HANDLE}
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs text-white/50 sm:flex-row sm:text-left">
          <p>
            © {ano} {EMPRESA.nomeCompleto}. Todos os direitos reservados.
          </p>
          <p>{AREA_ATENDIMENTO} · Climatização profissional</p>
        </div>
      </div>
    </footer>
  );
}
