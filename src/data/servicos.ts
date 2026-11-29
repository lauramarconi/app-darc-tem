import type { LucideIcon } from "lucide-react";
import { Wrench, ShieldCheck, Hammer, Wind, Stethoscope } from "lucide-react";

export interface Servico {
  id: string;
  titulo: string;
  descricao: string;
  beneficios: string[];
  imagem: string;
  imagemAlt: string;
  icone: LucideIcon;
}

/**
 * Serviços oferecidos. Sem preços ou especificações técnicas inventadas —
 * apenas o que foi definido pela empresa.
 */
export const SERVICOS: Servico[] = [
  {
    id: "instalacao",
    titulo: "Instalação de ar-condicionado",
    descricao:
      "Instalação completa e segura de equipamentos residenciais e comerciais.",
    beneficios: [
      "Dimensionamento correto",
      "Acabamento organizado",
      "Teste de funcionamento",
    ],
    imagem: "/serv-instalacao.jpg",
    imagemAlt:
      "Técnico da DarcTem instalando uma unidade de ar-condicionado em uma parede",
    icone: Wrench,
  },
  {
    id: "preventiva",
    titulo: "Manutenção preventiva",
    descricao:
      "Revisões periódicas que prolongam a vida útil e evitam falhas.",
    beneficios: [
      "Mais eficiência e economia",
      "Prevenção de defeitos",
      "Ar mais saudável",
    ],
    imagem: "/serv-preventiva.jpg",
    imagemAlt:
      "Manutenção preventiva sendo realizada em um aparelho de ar-condicionado",
    icone: ShieldCheck,
  },
  {
    id: "corretiva",
    titulo: "Manutenção corretiva",
    descricao:
      "Diagnóstico e reparo de equipamentos que apresentam defeito.",
    beneficios: [
      "Identificação da causa",
      "Reparo com qualidade",
      "Retorno ao funcionamento",
    ],
    imagem: "/serv-corretiva.jpg",
    imagemAlt:
      "Técnico realizando reparo corretivo em um equipamento de ar-condicionado",
    icone: Hammer,
  },
  {
    id: "higienizacao",
    titulo: "Higienização",
    descricao:
      "Limpeza profunda que elimina sujeira, fungos e odores do aparelho.",
    beneficios: ["Ar mais puro", "Menos alergias", "Melhor desempenho"],
    imagem: "/serv-higienizacao.jpg",
    imagemAlt:
      "Processo de higienização e limpeza profunda de um ar-condicionado",
    icone: Wind,
  },
  {
    id: "diagnostico",
    titulo: "Diagnóstico técnico",
    descricao:
      "Avaliação especializada para identificar o melhor encaminhamento.",
    beneficios: [
      "Análise detalhada",
      "Orientação transparente",
      "Melhor solução indicada",
    ],
    imagem: "/serv-diagnostico.jpg",
    imagemAlt:
      "Técnico da DarcTem avaliando e diagnosticando um sistema de climatização",
    icone: Stethoscope,
  },
];
