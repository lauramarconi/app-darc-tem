import { useEffect, useState } from "react";
import { Menu, X, Instagram } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "@/data/navegacao";
import { INSTAGRAM_URL, INSTAGRAM_HANDLE } from "@/data/contato";
import { EMPRESA } from "@/data/empresa";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Trava o scroll do body quando o menu mobile está aberto.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-out",
        solid
          ? "bg-white/95 shadow-soft backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <nav
        className="container flex h-16 items-center justify-between md:h-20"
        aria-label="Navegação principal"
      >
        {/* Logo */}
        <a
          href="#inicio"
          className="flex items-center"
          aria-label={`${EMPRESA.nomeCompleto} — ir para o início`}
          onClick={() => setOpen(false)}
        >
          <img
            src={solid ? "/logo.png" : "/logo-branco.png"}
            alt={EMPRESA.nomeCompleto}
            className="h-9 w-auto md:h-11"
            width={160}
            height={44}
          />
        </a>

        {/* Links desktop */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200",
                  solid
                    ? "text-grafite hover:bg-muted hover:text-secondary"
                    : "text-white/90 hover:bg-white/10 hover:text-white"
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Ações desktop */}
        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram ${INSTAGRAM_HANDLE}`}
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-200",
              solid
                ? "text-secondary hover:bg-muted"
                : "text-white hover:bg-white/10"
            )}
          >
            <Instagram className="h-5 w-5" aria-hidden="true" />
          </a>
          <WhatsAppButton
            label="Orçamento"
            size="default"
            variant={solid ? "primary" : "secondary"}
          />
        </div>

        {/* Botão hamburguer (mobile) */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-200 lg:hidden",
            solid ? "text-grafite hover:bg-muted" : "text-white hover:bg-white/10"
          )}
        >
          {open ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Painel do menu mobile */}
      <div
        id="mobile-menu"
        className={cn(
          "overflow-hidden border-t border-border bg-white transition-[max-height] duration-300 ease-out lg:hidden",
          open ? "max-h-[80vh]" : "max-h-0 border-t-0"
        )}
      >
        <ul className="container flex flex-col gap-1 py-4">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-base font-medium text-grafite transition-colors hover:bg-muted hover:text-secondary"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="mt-2 flex items-center gap-3 px-4">
            <WhatsAppButton label="Solicite seu orçamento" size="default" className="flex-1" />
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${INSTAGRAM_HANDLE}`}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-muted text-secondary"
            >
              <Instagram className="h-5 w-5" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
