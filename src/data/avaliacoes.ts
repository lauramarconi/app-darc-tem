export interface Avaliacao {
  nome: string;
  estrelas: number;
  comentario: string;
}

/**
 * Depoimentos REAIS de clientes. Não alterar os textos e não gerar
 * comentários fictícios. Se o array ficar vazio, a seção é ocultada.
 */
export const AVALIACOES: Avaliacao[] = [
  {
    nome: "Denilson",
    estrelas: 5,
    comentario:
      "Soluções práticas, serviço de excelente qualidade, organizado, pontual. A empresa que deu todas as soluções para os enormes problemas que tinha, na minha instalação nova, prédio e máquinas novas.",
  },
  {
    nome: "Katerine",
    estrelas: 5,
    comentario:
      "Contratei os serviços dessa empresa para a manutenção do meu ar-condicionado e fiquei extremamente satisfeita com o resultado. Desde o início, a equipe demonstrou profissionalismo e atenção aos detalhes. Um ponto que me chamou muita atenção foi o cuidado com os móveis e o ambiente ao redor: cobriram tudo antes de iniciar o serviço e, ao final, deixaram tudo limpo e organizado, como se nada tivesse acontecido. É raro encontrar empresas que se preocupam tanto com o bem-estar do cliente e com a preservação do ambiente onde trabalham. Além disso, o serviço foi rápido, eficiente e com explicações claras sobre o que estava sendo feito. Recomendo e, com certeza, voltarei a contratar quando precisar!",
  },
  {
    nome: "Thiago",
    estrelas: 5,
    comentario:
      "Recomendo 100% a DarcTem Ar Condicionado! O serviço foi excelente e a equipe é extremamente prestativa. Um agradecimento especial ao Felipe, que demonstrou grande conhecimento e foi fundamental ao propor a melhor solução para minha necessidade. Profissionalismo e eficiência de ponta!",
  },
];
