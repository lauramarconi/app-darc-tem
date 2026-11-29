import { MessageCircle, ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import type { VariantProps } from "class-variance-authority";
import { WHATSAPP_URL } from "@/data/contato";
import { cn } from "@/lib/utils";

interface WhatsAppButtonProps
  extends VariantProps<typeof buttonVariants> {
  label?: string;
  /** Mostra seta em vez do ícone de mensagem. */
  withArrow?: boolean;
  className?: string;
}

/**
 * CTA (link) que leva direto à conversa no WhatsApp com a mensagem
 * pré-preenchida. Reutilizado no hero, contato e footer.
 */
export function WhatsAppButton({
  label = "Solicite seu orçamento",
  withArrow = false,
  className,
  variant = "primary",
  size = "lg",
}: WhatsAppButtonProps) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(buttonVariants({ variant, size }), "group", className)}
    >
      {!withArrow && <MessageCircle className="h-5 w-5" aria-hidden="true" />}
      {label}
      {withArrow && (
        <ArrowRight
          className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </a>
  );
}
