import type { LucideIcon } from "lucide-react";
import { Target, Eye, HeartHandshake } from "lucide-react";

/** Identidade e textos institucionais da DarcTem. */
export const EMPRESA = {
  nome: "DarcTem",
  nomeCompleto: "DarcTem Ar-Condicionado",
  slogan: "Seu conforto é a nossa prioridade.",
  area: "Piracicaba e região",

  /** Texto institucional "Quem Somos". */
  quemSomos:
    "A DarcTem é especializada em soluções de climatização, oferecendo serviços de manutenção preventiva, corretiva e instalação de sistemas de ar-condicionado para residências e comércios. Com uma equipe técnica qualificada e compromisso com a excelência, garantimos eficiência, conforto e segurança em cada projeto. Atuamos com as principais marcas do mercado, sempre focados em oferecer atendimento ágil, personalizado e de alta qualidade.",

  // PREENCHER: espaço para um texto humanizado/pessoal do responsável,
  // caso a empresa queira acrescentar depois.
  textoResponsavel: "" as string,
} as const;

export interface Pilar {
  titulo: string;
  texto: string;
  icone: LucideIcon;
}

/** Missão, Visão e Valores. */
export const PILARES: Pilar[] = [
  {
    titulo: "Missão",
    icone: Target,
    texto:
      "Oferecer soluções de climatização com excelência, proporcionando conforto, saúde e bem-estar aos nossos clientes, superando expectativas através de serviços especializados.",
  },
  {
    titulo: "Visão",
    icone: Eye,
    texto:
      "Ser líder no segmento de climatização e refrigeração na região.",
  },
  {
    titulo: "Valores",
    icone: HeartHandshake,
    texto:
      "Trabalhamos com a verdade e responsabilidade, respeitando o investimento de nossos clientes.",
  },
];
