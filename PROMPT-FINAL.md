Crie um site institucional completo para a empresa DarcTem Ar-Condicionado.

CONCEITO VISUAL
Estética moderna, profissional e tecnológica, com identidade visual marcante e comunicação comercial. O site deve transmitir confiança, qualidade, eficiência e proximidade com o cliente. Combinar uma apresentação institucional com elementos de uma landing page voltada à conversão de visitantes em potenciais clientes. Evitar aparência de template genérico — o resultado deve ter personalidade própria e representar visualmente a DarcTem.

ARQUITETURA DA PÁGINA
Single-page (página única) com rolagem por âncoras. NÃO usar React Router — todas as seções ficam na home, com navegação por scroll suave até cada âncora (#inicio, #sobre, #servicos, #avaliacoes, #contato).

STACK TÉCNICA
- React + Vite + TypeScript
- Tailwind CSS + shadcn/ui
- Totalmente responsivo (mobile-first, breakpoints cuidadosos)
- Estrutura de pastas limpa: /components, /components/ui, /lib, /data, /assets

PALETA (definir como tokens no tailwind.config e CSS variables) — cores oficiais do Brand Kit
- Ciano principal: #00ACD3  (cor âncora: CTAs, ícones, destaques)
- Azul noite: #00253F  (fundos escuros, banners, seções institucionais)
- Azul médio: #0077A8  (hierarquia entre ciano e navy; subtítulos, botões em fundo escuro)
- Preto grafite: #1A1A1A  (base de textos e elementos estruturais)
- Grafite: #2D2D2D  (alternativa ao preto em textos corridos)
- Branco: #FFFFFF  (fundo padrão)
- Azul gelo: #E6F7FB  (fundos de seção e cards de apoio; NUNCA usar em textos)
Branco como fundo predominante. Equilíbrio entre as cores, sem excesso de elementos coloridos.

TIPOGRAFIA (carregar via Google Fonts)
- Fonte de títulos: Sora (pesos 600, 700, 800).
- Fonte de texto: Inter (pesos 400, 500, 600, 700).
- Títulos com letter-spacing levemente negativo (-0.02 a -0.035em) e text-wrap: balance.
- Hierarquia clara, com escala de tamanhos consistente; textos com espaçamento confortável.
- NÃO usar Montserrat. (Observação: o Brand Kit oficial indica Montserrat + Open Sans, mas a cliente optou por Sora + Inter para um visual mais moderno e menos "template".)

ÍCONES
- Usar biblioteca de ícones profissional de traço (line icons): lucide-react.
- NÃO usar emojis como ícones em nenhuma seção.
- Ícones finos e consistentes (stroke ~1.75px, cantos arredondados), na cor da marca (azul médio / ciano), em: diferenciais, cards de serviço, itens de contato, listas de benefícios, setas de CTA e controles do carrossel.
- Ícones decorativos com aria-hidden; ícones informativos com rótulo acessível.

TOM DE VOZ (do Brand Kit) — aplicar nos textos de apoio
Comercial, claro, objetivo e moderno. Frases curtas, sem rodeios, com foco no benefício para quem lê. Linguagem próxima e confiante, sem formalidade excessiva, mas sempre profissional. Destacar o benefício, não só o serviço. Não prometer o que não pode ser cumprido.

INTERAÇÕES
- Transições suaves (200–400ms, ease-out).
- Navbar fixa no topo (logo à esquerda, links à direita), com menu mobile funcional (hambúrguer).
- Rolagem suave até as seções.
- Botões de WhatsApp com redirecionamento direto para conversa com a empresa.
- Cards de serviço e diferenciais com efeitos sutis de hover.
- Animações discretas de entrada dos elementos durante a rolagem (a partir de um estado visível).
- Carrossel de avaliações de clientes.
- Ícone flutuante de WhatsApp disponível durante toda a navegação.
- Respeitar prefers-reduced-motion.

WHATSAPP
- Número oficial: (19) 99977-7253.
- Todos os botões e o ícone flutuante usam: https://wa.me/5519999777253
- Mensagem pré-preenchida (encodada na URL): "Olá! Gostaria de solicitar um orçamento."
  Ex.: https://wa.me/5519999777253?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento.
- Centralizar número, Instagram e mensagem em /data para fácil manutenção.

INSTAGRAM
- Perfil: @darctem_arcondicionado → https://instagram.com/darctem_arcondicionado
- Exibir no header e/ou footer e na seção de contato.

IMAGENS — já estão na pasta /assets com estes nomes (usar exatamente):
- logo.png            → logotipo colorido (usar em fundo claro: navbar, footer claro)
- logo-branco.png     → logotipo branco (usar em fundo escuro: hero, seções azul noite)
- mascote.png         → mascote "Técnico DarcTem" (usar em detalhes estratégicos, sobre fundo azul gelo, azul noite ou branco — sem excesso)
- hero-proprietario.png → CAPA: proprietário ao lado do veículo com a marca DarcTem
- proprietario.png    → foto individual do proprietário (seção Sobre)
- serv-instalacao.jpg
- serv-preventiva.jpg
- serv-corretiva.jpg
- serv-higienizacao.jpg
- serv-diagnostico.jpg
Todas as imagens com alt descritivo. Otimizar carregamento (lazy onde fizer sentido).

SEÇÕES (todas na página única)

1. HERO / INÍCIO (#inicio) — fundo azul noite
   - Fundo azul noite; usar logo-branco.png e a foto hero-proprietario.png.
   - Ícones e textos do hero em BRANCO (evitar excesso de ciano); botão principal em azul médio.
   - Headline: "Seu conforto é a nossa prioridade." (destacar "nossa prioridade" em ciano).
   - Subtítulo: "Instalação, manutenção e higienização de ar-condicionado com atendimento ágil, organizado e de confiança — soluções completas em climatização para sua casa ou empresa."
   - Tag/área de atendimento: "Climatização profissional em Piracicaba e região".
   - Botão principal (CTA): "Solicite seu orçamento" → WhatsApp. Botão secundário: "Ver serviços" (âncora).
   - Linha de destaques: Piracicaba e região · Instalação & manutenção · Serviço de confiança.

2. SOBRE A DARCTEM (#sobre) — fundo claro / azul gelo
   - Usar proprietario.png.
   - Título: "Experiência e compromisso em climatização".
   - Texto institucional (Quem Somos): "A DarcTem é especializada em soluções de climatização, oferecendo serviços de manutenção preventiva, corretiva e instalação de sistemas de ar-condicionado para residências e comércios. Com uma equipe técnica qualificada e compromisso com a excelência, garantimos eficiência, conforto e segurança em cada projeto. Atuamos com as principais marcas do mercado, sempre focados em oferecer atendimento ágil, personalizado e de alta qualidade."
   - (Opcional) Deixar um bloco // PREENCHER para um texto humanizado/pessoal do responsável, caso a empresa queira acrescentar depois.
   - Missão / Visão / Valores em cards com ícone de traço:
     • MISSÃO: "Oferecer soluções de climatização com excelência, proporcionando conforto, saúde e bem-estar aos nossos clientes, superando expectativas através de serviços especializados."
     • VISÃO: "Ser líder no segmento de climatização e refrigeração na região."
     • VALORES: "Trabalhamos com a verdade e responsabilidade, respeitando o investimento de nossos clientes."

3. NOSSOS SERVIÇOS (#servicos) — fundo branco
   - Título: "Soluções completas em climatização".
   - 5 serviços em cards (com ícone de traço + foto), cada um com descrição e benefícios. SEM botão de orçamento dentro dos cards (os CTAs ficam só no hero e no contato).
     • Instalação de ar-condicionado — Instalação completa e segura de equipamentos residenciais e comerciais. Benefícios: dimensionamento correto; acabamento organizado; teste de funcionamento. (serv-instalacao.jpg)
     • Manutenção preventiva — Revisões periódicas que prolongam a vida útil e evitam falhas. Benefícios: mais eficiência e economia; prevenção de defeitos; ar mais saudável. (serv-preventiva.jpg)
     • Manutenção corretiva — Diagnóstico e reparo de equipamentos que apresentam defeito. Benefícios: identificação da causa; reparo com qualidade; retorno ao funcionamento. (serv-corretiva.jpg)
     • Higienização — Limpeza profunda que elimina sujeira, fungos e odores do aparelho. Benefícios: ar mais puro; menos alergias; melhor desempenho. (serv-higienizacao.jpg)
     • Diagnóstico técnico — Avaliação especializada para identificar o melhor encaminhamento. Benefícios: análise detalhada; orientação transparente; melhor solução indicada. (serv-diagnostico.jpg)
   - NÃO inventar especificações, preços ou condições técnicas. Organizar os dados em /data/servicos.ts.

4. AVALIAÇÕES DE CLIENTES (#avaliacoes) — fundo azul noite
   - Título: "A confiança dos nossos clientes é o que nos move."
   - Carrossel de cards com nome, 5 estrelas (ícone de estrela preenchida) e comentário. Centralizar em /data/avaliacoes.ts com estes depoimentos REAIS (não alterar o texto):
     [
       { nome: "Denilson", estrelas: 5, comentario: "Soluções práticas, serviço de excelente qualidade, organizado, pontual. A empresa que deu todas as soluções para os enormes problemas que tinha, na minha instalação nova, prédio e máquinas novas." },
       { nome: "Katerine", estrelas: 5, comentario: "Contratei os serviços dessa empresa para a manutenção do meu ar-condicionado e fiquei extremamente satisfeita com o resultado. Desde o início, a equipe demonstrou profissionalismo e atenção aos detalhes. Um ponto que me chamou muita atenção foi o cuidado com os móveis e o ambiente ao redor: cobriram tudo antes de iniciar o serviço e, ao final, deixaram tudo limpo e organizado, como se nada tivesse acontecido. É raro encontrar empresas que se preocupam tanto com o bem-estar do cliente e com a preservação do ambiente onde trabalham. Além disso, o serviço foi rápido, eficiente e com explicações claras sobre o que estava sendo feito. Recomendo e, com certeza, voltarei a contratar quando precisar!" },
       { nome: "Thiago", estrelas: 5, comentario: "Recomendo 100% a DarcTem Ar Condicionado! O serviço foi excelente e a equipe é extremamente prestativa. Um agradecimento especial ao Felipe, que demonstrou grande conhecimento e foi fundamental ao propor a melhor solução para minha necessidade. Profissionalismo e eficiência de ponta!" }
     ]
   - O depoimento da Katerine é longo: no card, limitar a prévia (3–4 linhas) com um "Ler mais" que expande o texto completo.
   - Ocultar a seção automaticamente se o array estiver vazio. NÃO gerar comentários fictícios.

5. CONTATO (#contato) — fundo claro
   - Título: "Vamos cuidar do seu conforto?"
   - SEM formulário. Exibir as informações de atendimento + um bloco destacado com botão de WhatsApp.
   - Informações:
     • WhatsApp / Telefone: (19) 99977-7253
     • Área de atendimento: Piracicaba e região
     • Atendimento: Segunda a sexta, das 08h às 17h
     • Instagram: @darctem_arcondicionado (link)
   - Bloco de destaque (fundo azul noite): título "Fale com a nossa equipe", texto "Atendimento ágil e sem compromisso pelo WhatsApp. Tire suas dúvidas e solicite seu orçamento com a DarcTem." e botão "Falar no WhatsApp".

COMPONENTES COMPARTILHADOS
- Header/Navbar fixo com logotipo e navegação por âncoras (scroll suave) + menu mobile.
- Footer com logotipo (versão adequada ao fundo), links das seções, WhatsApp, Instagram e área de atendimento.
- Botão flutuante de WhatsApp.
- Hero Section, Card de serviço, Card de avaliação, Seção do proprietário, CTAs reutilizáveis.
- Dados centralizados em /data (serviços, avaliações, informações institucionais, contato/WhatsApp/Instagram).
- Mascote oficial aplicado em detalhes estratégicos, sem excesso.

QUALIDADE
- TypeScript tipado; design responsivo (desktop, tablet, celular).
- Acessibilidade: alt em imagens, contraste adequado, navegação por teclado, foco visível.
- Otimização de imagens e carregamento.
- SEO básico: <title>, meta description, Open Graph e favicon, estrutura semântica (header/main/section/footer) e JSON-LD LocalBusiness (nome, área de atendimento Piracicaba e região, WhatsApp, Instagram).
- Links de WhatsApp e Instagram funcionais.
- NÃO usar depoimentos, informações comerciais ou especificações técnicas fictícias.
- Manter consistência com a identidade da DarcTem (cores oficiais, logo, mascote).

ORDEM DE EXECUÇÃO
Comece pela estrutura do projeto, configurando Tailwind com os tokens da paleta e as fontes (Sora + Inter via Google Fonts). Depois construa os componentes compartilhados e, por fim, cada seção da página, consumindo os dados de /data. Garanta que todas as interações funcionem e que o resultado seja moderno, profissional, comercial e claramente identificado com a DarcTem Ar-Condicionado.
