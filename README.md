# DarcTem Ar-Condicionado — Site institucional

Site single-page (página única) com navegação por âncoras, construído em
**React + Vite + TypeScript + Tailwind CSS** (componentes no estilo shadcn/ui).

## Como rodar

```bash
npm install      # instala as dependências (já executado)
npm run dev      # ambiente de desenvolvimento (http://localhost:5173)
npm run build    # gera a versão de produção em /dist
npm run preview  # pré-visualiza o build de produção
```

## Estrutura

```
index.html                 SEO, Open Graph, favicon, JSON-LD (LocalBusiness) e Google Fonts
public/                    Imagens servidas na raiz (logo, mascote, fotos dos serviços…)
src/
  main.tsx · App.tsx       Entrada e composição das seções
  index.css                Tokens (CSS variables) + base + reveal + reduced-motion
  lib/utils.ts             helper cn()
  data/                    Dados centralizados — ponto único de manutenção
    contato.ts             WhatsApp (nº, mensagem e link), Instagram, área e horário
    empresa.ts             Quem somos, Missão/Visão/Valores, texto opcional do responsável
    servicos.ts            Os 5 serviços (descrição, benefícios, imagem, ícone)
    avaliacoes.ts          Depoimentos reais dos clientes
    navegacao.ts           Links das âncoras
  components/
    ui/                    Primitivos estilo shadcn (button, card)
    Navbar · Footer · WhatsAppFloat · WhatsAppButton · SectionHeading · Reveal · ReviewCard
    sections/              Hero · Sobre · Servicos · Avaliacoes · Contato
```

## Pontos de manutenção rápidos

- **WhatsApp / Instagram / horário**: edite `src/data/contato.ts`.
- **Serviços**: edite `src/data/servicos.ts` (sem preços/dados fictícios).
- **Depoimentos**: edite `src/data/avaliacoes.ts`. Se o array ficar vazio, a
  seção de avaliações é ocultada automaticamente.
- **Texto pessoal do responsável** (opcional): preencha `textoResponsavel`
  em `src/data/empresa.ts` e o bloco aparece sozinho na seção Sobre.

## Identidade

- Cores oficiais do Brand Kit como tokens no `tailwind.config.js` e em
  `src/index.css` (ciano `#00ACD3`, azul noite `#00253F`, azul médio `#0077A8`,
  grafite, branco e azul gelo).
- Tipografia: **Sora** (títulos) + **Inter** (texto), via Google Fonts.
- Ícones de traço com **lucide-react** (sem emojis).
- Acessibilidade: `alt` descritivo, foco visível, navegação por teclado,
  `aria-*` nos controles e respeito a `prefers-reduced-motion`.
