# GM HYBRID CLUB — Plano do site premium

> Memória do projeto entre sessões. Fluxo: skill `site-premium-animado` (MGLabs).
> **Fase atual: 6 — Crítica (ciclo 1 feito). Direção B aprovada em 16/12. AGUARDANDO aprovação do Miguel para o ciclo 2 e o preview.**
> Última atualização: 16/12/2026

---

## 0. Modo e escopo

| Item | Decisão |
|---|---|
| Modo | **Pitch/proposta** para mostrar ao cliente (confirmado pelo Miguel em 16/12). Homepage de impacto, CTAs demonstrativos, preview privado até o cliente aprovar e autorizar o uso dos assets |
| Tipo | Landing page única (one-page) com âncoras |
| Stack | React 19 + TypeScript + Vite + Tailwind 4 + GSAP (ScrollTrigger, SplitText) + Motion |
| Deploy | Preview privado (Netlify, URL não indexada) só quando o Miguel pedir. Não substitui `gmhybridclub.netlify.app` nesta fase |
| Domínio | Ainda não tem. Sugerir `gmhybridclub.com.br` `[CONFIRMAR disponibilidade e compra]` |
| Idioma | Português (Brasil) |
| Preços/orçamento | **Fora do site.** A seção "Planos" vira "Acompanhamento" sem valores; todo CTA leva ao WhatsApp |
| Conversão | WhatsApp: `https://wa.me/message/OOP23MHMHNQLD1` (link do site atual) |

---

## 1. Discovery

### 1.1 O que foi aberto de verdade
| Fonte | Como | Resultado |
|---|---|---|
| gmhybridclub.netlify.app | Firecrawl (HTML bruto + screenshot de página inteira). O proxy desta sessão bloqueia o host para curl | OK: textos, CSS e paleta lidos |
| joaocastro.fit | Firecrawl (markdown + branding + screenshot) | OK |

### 1.2 Conteúdo atual do cliente (aproveitável)
- **Nome:** GM HYBRID CLUB. **Tagline:** "Forte e rápido." / kicker "Musculação × Corrida"
- **Proposta:** consultoria online de treino híbrido (musculação + corrida) "para quem não quer escolher entre construir um físico forte e correr cada vez melhor".
- **Pilares:** 01 Força (Musculação), 02 Performance (Corrida), 03 Individual (Seu plano).
- **O que o acompanhamento inclui** (dos planos, sem preço): treino personalizado, musculação + corrida, estratégia híbrida completa, ajustes de treino durante o ciclo, acompanhamento online. Existem modalidades mensal e trimestral (citar só como "ciclos", sem valores).
- **Depoimentos reais:** Ariela Mel, Gabriel M, Thalita C (textos no site atual; usar como estão).
- **Manifesto:** "Não é só treinar. É aprender a treinar melhor. O objetivo é transformar força e velocidade em uma performance que você consegue sustentar."
- **CTA final:** "Pronto para ficar forte e correr rápido? Fale comigo e descubra qual estratégia faz mais sentido para o seu objetivo."

### 1.3 Identidade visual atual
| Token | Valor | Uso no site atual |
|---|---|---|
| Fundo | `#080808` | Quase preto |
| Card | `#111111` / `#0D0D0D` | Superfícies |
| Texto | `#F5F5F5` | Off-white |
| Muted | `#A5A5A5`, `#888` | Apoio e o "E" do título |
| Linha | `#252525` | Divisórias 1px |
| Seção invertida | `#F2F2F2` com texto `#090909` | CTA final |
| Tipografia | Arial 900, caixa alta, tracking −6px | Títulos gigantes |
| Raio | 0–4px | Cantos secos |

Leitura: marca **monocromática, preto e branco, seca e esportiva**. A logo (GM com "HYBRIDCLUB" embaixo, branca sobre preto) confirma. O redesign mantém o P&B como DNA e acrescenta temperatura e no máximo um acento (ver 2.4).

### 1.4 Inventário de assets (recebidos em 16/12, zip do Miguel)
| Arquivo | O que mostra | Dimensões | Qualidade / uso |
|---|---|---|---|
| `public/brand/gm-hybridclub-logo.svg` | Logo GM + "HYBRIDCLUB", branca, vetor (sem script) | viewBox 628×346 | Excelente. Base para animar stroke → fill |
| `public/brand/gm-hybridclub-logo.png` | Mesma logo, fundo transparente | 1800×992 | Boa (fallback/OG) |
| `public/photos/original/forca-biceps-outdoor.jpg` | Duplo bíceps correndo na rua, óculos, manguito preto, luz de fim de tarde | 1023×1536 | Boa. Lado **FORÇA** da hero |
| `public/photos/original/corrida-perfil.jpg` | Correndo de perfil para a direita, passada aberta | 1021×1536 | Boa. Lado **VELOCIDADE** da hero |
| `public/photos/original/academia-espelho.jpg` | Selfie no espelho do vestiário, pose lateral | 437×588 | **Baixa resolução e selfie.** Só em tamanho pequeno (até ~300px de largura): "Sobre"/bastidores, cartão polaroid. Nunca em tela cheia |

Tratamento feito (`public/photos/bw/` e `public/photos/cutout/`):
- Gradação P&B própria: autocontraste + contraste 1,25 + grão leve, mapeada entre preto quente `#0A0A09` e off-white `#EDEBE6`. Une a luz das 3 fotos.
- Recorte do atleta com rembg (isnet-general-use): PNG transparente colorido e P&B das 3. Recortes limpos, inclusive mãos e tênis.
- Atenção: shorts pretos somem sobre fundo preto. Na hero, pôr o recorte sobre fundo de foto em P&B escurecida, raia clara ou meio-tom (`#141412`+), ou usar luz de recorte (rim light) via gradiente.
- Pendente na Fase 3: versões AVIF/WebP 640/1024/1600 com `sharp`.

Limite do material: 2 fotos boas (1536px de altura, suficiente para meia tela em retina, no limite em tela cheia) + 1 selfie pequena. O site não pode depender de muitas imagens; a tipografia e a raia carregam as outras seções. Mais fotos (treino de força na academia, prova, detalhes) subiriam o teto `[pedir ao cliente]`.

### 1.5 Referência de nicho: joaocastro.fit (o que levar e o que não copiar)
| Técnica | Leva? | Como fica no GM |
|---|---|---|
| Hero com foto do treinador sangrando à direita + título em caixa alta | Sim, a ideia | Composição própria: split força/velocidade, não foto única |
| Linha de "batimento" (ECG) como divisor de seção | Não copiar | Assinatura própria: **linha de pace/raia de pista** (ver conceito) |
| Método em etapas numeradas com foto fixa (sticky) que troca | Sim, a técnica | "Como funciona" com pin e troca de foto/estado |
| Antes e depois com slider | Só com material real | `[CONFIRMAR]` se o cliente tem fotos de alunos autorizadas |
| Fotos P&B com tratamento uniforme | Sim | Gradação P&B própria com grão |
| Azul `#1E5BFF` + Lexend Exa | Não | Paleta e tipografia próprias |
| Bloco "Sobre" com linha do tempo e fotos | Sim, a estrutura | Precisa da história do cliente `[CONFIRMAR]` |
| Preços/planilhas | Não | Fora do escopo por pedido |

Referências de nível alto a abrir na Fase 1 (pendente, com navegador): 2–4 sites da biblioteca (60fps.design, refero, directoryyy) focando em **pin de split-screen**, **tipografia variável em scroll** e **marquee editorial**. Registrar técnica específica por site.

### 1.6 Riscos
- **Assets:** só 2 fotos → teto visual limitado e repetição. Maior risco do projeto.
- **Conteúdo do treinador:** nome completo, formação, CREF, história, Instagram ainda desconhecidos → `[CONFIRMAR]`.
- **Domínio:** sem domínio próprio; SEO e credibilidade dependem dele.
- **Ambiente:** esta sessão não acessa `gmhybridclub.netlify.app` por curl (proxy). Firecrawl resolveu a leitura.

---

## 2. Conceito e direção de arte (proposta — aprovação na Fase 2)

### 2.1 Ideia central
**"Um atleta, duas velocidades."** O site inteiro é construído sobre a tensão entre **peso** (força: denso, pesado, parado) e **velocidade** (corrida: leve, inclinado, em movimento), que se fundem em uma coisa só: o híbrido.

Tradução visual:
- Tipografia com eixo variável: **FORTE** em peso máximo e condensado; **RÁPIDO** em itálico/oblíquo, largo, com rastro de movimento. No scroll, as duas viram uma palavra só.
- A foto de **bíceps** representa o lado força; a foto **de perfil correndo** representa o lado velocidade.
- Um elemento gráfico próprio: **a raia** (linhas de pista de atletismo) que corre pelo site como divisor, barra de progresso de scroll e marcador de seção, no lugar de cards e bordas genéricas.

### 2.2 Momento de assinatura: "O Split"
Hero com a tela **dividida na diagonal** (ângulo de inclinação de um corredor). Esquerda: atleta recortado na pose de bíceps, "FORTE" pesado e imóvel. Direita: atleta de perfil, "RÁPIDO" inclinado com motion blur horizontal.
No scroll (pin, scrub), a diagonal se fecha, as duas fotos se sobrepõem em camadas com parallax de velocidades diferentes, as palavras colidem e se fundem em **HYBRID**; a logo GM se desenha por cima (stroke → fill). É o trecho que alguém gravaria a tela para mostrar.

### 2.3 Ritmo (impacto ↔ calma)
1. **Impacto:** Hero "O Split" (pin + scrub)
2. Calma: manifesto em texto ("Não é só treinar.") com revelação palavra a palavra no scroll
3. **Impacto:** "Um treino. Dois mundos." como **pin horizontal** de 3 painéis em tela cheia (Força → Performance → Individual) correndo como raias de pista
4. Calma: "Como funciona" (etapas com foto sticky)
5. Calma: "Para quem é" (lista editorial assimétrica)
6. **Impacto médio:** depoimentos em marquee tipográfico grande, com pausa no hover
7. Calma: sobre o treinador
8. **Impacto final:** CTA invertido (fundo claro), "Forte e rápido." em escala gigante, botão WhatsApp magnético

### 2.4 Paleta (evolução da atual)
| Papel | Proposta | Origem |
|---|---|---|
| Fundo dominante | `#0A0A09` (preto quente) | `#080808` atual com temperatura |
| Superfície | `#141412` | `#111` atual |
| Texto | `#EDEBE6` (off-white quente) | `#F5F5F5` atual |
| Muted | `#8C8A84` | `#888`/`#A5A5A5` atual |
| Linha/raia | `#2A2926` | `#252525` atual |
| Seção invertida | `#EDEBE6` com texto `#0A0A09` | CTA atual |
| Acento (parcimônia) | **Explorar as duas na Fase 2 e escolher pela estética** (Miguel delegou): **A** P&B puro, fiel à logo; **B** laranja-pista `#FF4A1C` só na raia, no cursor e no foco. Cada direção da Fase 2 é mostrada nas duas variantes (toggle na página de comparação), com recomendação justificada | Decisão delegada |

### 2.5 Tipografia
- Display com eixo de largura/peso para o efeito FORTE↔RÁPIDO. Candidatas: **Unbounded**, **Anybody** (eixo `wdth` 50–150 + itálico), **Big Shoulders Display**. Favorita: **Anybody** (o eixo de largura sozinho conta a história "condensado/pesado → largo/veloz").
- Texto: **Inter Tight** ou **Geist** (só corpo, nunca título).
- Mono para numeração de seção e dados ("01 / FORÇA"): **JetBrains Mono** ou **Geist Mono**. Mantém o código "01 / FORÇA" do site atual.
- Fontes self-hosted, subset latin, `font-display: swap`.

### 2.6 Três direções para a Fase 2 (página local de comparação)
| | A — Matéria viva | B — Narrativa por scroll | C — Tipografia como imagem |
|---|---|---|---|
| Ideia | Fundo WebGL de "asfalto/pista" com shader de linhas que acelera com o scroll | "O Split" completo: pin, diagonal, fusão das fotos | Fotos dentro das letras de FORTE / RÁPIDO (máscara), escala gigante, cursor deforma o eixo `wdth` |
| Peso técnico | Alto (shader + fallback mobile) | Médio | Baixo/médio |
| Dependência de fotos | Baixa | Alta (recorte bom) | Média |
| Favorita | | **Sim**, com elementos de C no manifesto | |

Cada direção: hero + seção "Um treino. Dois mundos.", com as fotos reais, GIF/vídeo curto, screenshots desktop e mobile, notas da rubrica. **Parar para aprovação.**

---

## 3. Arquitetura de conteúdo (sem preços)

| # | Seção | Conteúdo | Fonte |
|---|---|---|---|
| — | Header | Logo GM (SVG), âncoras: Método · Como funciona · Alunos · Sobre · botão "Começar" (WhatsApp) | Atual |
| 1 | Hero "O Split" | Kicker "Musculação × Corrida", H1 "Forte e rápido.", subtítulo atual, CTAs "Falar no WhatsApp" + "Conhecer o método" | Atual |
| 2 | Manifesto | "Não é só treinar. É aprender a treinar melhor…" | Atual |
| 3 | Método | "Um treino. Dois mundos." 01 Força / 02 Performance / 03 Individual | Atual |
| 4 | Como funciona | Etapas: conversa inicial → plano individual musculação + corrida → acompanhamento online → ajustes durante o ciclo. Ciclos mensal ou trimestral, **sem valores** | Atual + `[CONFIRMAR etapas reais e se usa app]` |
| 5 | Para quem é | Quem corre e quer ficar forte; quem treina musculação e quer correr melhor; quem tem pouco tempo e precisa encaixar os dois | Derivado do texto atual `[CONFIRMAR com o cliente]` |
| 6 | Alunos | 3 depoimentos reais (Ariela Mel, Gabriel M, Thalita C). Antes/depois só se houver material autorizado | Atual + `[CONFIRMAR]` |
| 7 | Sobre o treinador | Nome, foto, história, formação/CREF, provas que já correu | **Tudo `[CONFIRMAR]`** |
| 8 | CTA final | "Pronto para ficar forte e correr rápido?" + WhatsApp | Atual |
| — | Footer | Logo, "Forte e rápido.", Instagram `[CONFIRMAR]`, WhatsApp, © 2026 | Atual |

Regras: nada inventado (números de alunos, km, anos de experiência viram `[CONFIRMAR]` visível); nenhum R$ no site; copy curta, tom direto e de treinador ("fala comigo").

---

## 4. Partitura de movimento (rascunho — fechar na Fase 5)

| Seção | Gatilho | O que se move | Duração / easing | Função |
|---|---|---|---|---|
| Intro | Load | Logo GM desenha (stroke → fill), raia corre da esquerda para a direita, H1 entra por linha em máscara | ≤ 2,2 s, `expo.out`, stagger 60 ms | Marca + abrir o palco, sem bloquear scroll |
| Hero | Scroll scrub (pin ~150vh) | Diagonal fecha, fotos em parallax com velocidades diferentes, FORTE/RÁPIDO colidem → HYBRID (eixo `wdth`/`wght` animado) | Scrub 1 | **Momento de assinatura** |
| Manifesto | Scroll scrub | Palavras acendem de muted → texto | Scrub | Ritmo de leitura |
| Método | Pin horizontal | 3 painéis atravessam como raias; número gigante "01/02/03" em parallax | Scrub | Mostrar sequência |
| Como funciona | Entrar na viewport | Foto sticky troca com clip-path; etapa ativa realça | 600 ms `power3.out` | Guiar o olhar |
| Alunos | Ambiente | Marquee de citações; pausa no hover | Linear só no marquee contínuo | Prova social |
| CTA | Entrar na viewport | Fundo inverte (preto → off-white) por clip circular a partir do botão; botão magnético (Motion, mola) | 800 ms `expo.out` | Fechamento |
| Global | Scroll | Barra de progresso em forma de raia no topo | — | Orientação |

Regras: só `transform`/`opacity` (exceto eixo de fonte, testado em fps); `prefers-reduced-motion` desliga pins e scrubs e mostra o estado final; GSAP e Motion nunca na mesma propriedade; Lenis opcional.

---

## 5. Fases e entregáveis

| Fase | O quê | Para? |
|---|---|---|
| 0 Preparar | Instalar o conjunto de skills (taste-skill, animation-vocabulary, review-animations, web-design-guidelines, agent-browser, impeccable), `/impeccable init`, Playwright para screenshot/vídeo | — |
| 1 Discovery | **Receber logo + fotos**, tratar (recorte, gradação P&B), abrir 2–4 referências de alto nível com navegador e anotar técnicas | — |
| 2 Conceito | Página local com as 3 direções (A/B/C) + rubrica + GIFs | **Parar: Miguel escolhe** |
| 3 Fundação | Vite + React 19 + TS + Tailwind 4, tokens (cores, `clamp()`, easing), fontes locais, pipeline `sharp`, header/footer | — |
| 4 Seções | Construir as 8 seções com conteúdo em `src/data/` | — |
| 5 Movimento | Partitura final + implementação GSAP/Motion | — |
| 6 Crítica | ≥ 2 ciclos: screenshots 1440/1280/768/390/360 + gravação, rubrica, `/impeccable polish`, review-animations, web-design-guidelines, Lighthouse mobile (Perf 90+, A11y 95+, LCP ≤ 2,5 s, CLS ≤ 0,1, INP ≤ 200 ms) | **Parar: aprovação** |
| Entrega | Deploy Netlify (só quando o Miguel pedir), SEO (title, OG image, JSON-LD `Person`/`LocalBusiness`), domínio | — |

---

## 6. Pendências (dependem do Miguel/cliente)

- [x] Arquivo da logo (SVG) — recebido 16/12
- [x] Fotos originais (bíceps, corrida, selfie academia) — recebidas 16/12
- [ ] Fotos extras (ou @ do Instagram para `find-photos-instagram`)
- [x] Modo: pitch/proposta para o cliente (16/12)
- [x] Acento de cor: delegado, decidir pela estética na Fase 2 (16/12)
- [ ] Nome completo do treinador, formação/CREF, história curta
- [ ] Instagram e outras redes
- [ ] Etapas reais do acompanhamento (usa app? avaliação inicial? frequência de ajustes?)
- [ ] Fotos de antes/depois de alunos com autorização (opcional)
- [ ] Domínio

## 7. Fase 2 — três direções (16/12)

Como ver: `cd prototypes/fase2 && npm i`, depois servir a raiz do repo (`python3 -m http.server 8765`) e abrir `http://localhost:8765/prototypes/fase2/`. A barra embaixo troca entre A, B e C e entre P&B e laranja. `?cor=laranja` força o laranja; `?limpo=1` esconde a barra.

| Critério | A · A Pista | **B · O Split** | C · Letra e Músculo |
|---|---|---|---|
| Ideia | 3 | **4** | 4 |
| Momento de assinatura | 3 | **4** | 3 |
| Fidelidade à marca | 4 | **5** | 3 |
| Tipografia e composição | 3 | **4** | 5 |
| Qualidade do movimento | 3 | **4** | 3 |
| Acabamento | 3 | **3** | 3 |
| Performance e acessibilidade | 3* | **3*** | 4* |

\* Não medido ainda (Lighthouse fica para a Fase 6). Console sem erros nas 4 páginas.

**Recomendação:** base B. Da C, as letras com foto em uma seção calma (manifesto). Da A, a lista em raias com a foto seguindo o cursor (Como funciona / Para quem é). **Cor:** laranja-pista `#FF4A1C` com parcimônia (costura, botão principal, uma palavra de destaque por seção, progresso); a logo continua branca.

O que mais limita agora:
- Acabamento (3) nas três: no mobile a 1ª tela fica apertada; na B, o "&" solto e o trecho intermediário da abertura das portas ainda embolam um pouco.
- Material: com 2 fotos boas, B e C repetem as mesmas imagens em cada seção.

Skills: `design-taste-frontend` e `animation-vocabulary` instaladas em `.claude/skills` e lidas diretamente; ainda não carregadas como skill nesta sessão (precisa reiniciar). Conflito anotado: a taste-skill proíbe grão, shader e movimento ligado ao scroll em páginas de serviço. Prevalece a `site-premium-animado` (o movimento ligado ao scroll é o momento de assinatura), mas sigo as regras dela de legenda, bordas iguais, hover e nada inventado. Impeccable, review-animations, web-design-guidelines e agent-browser ficam para a Fase 6.

## 8. Decisão da Fase 2
- **Direção B, "O Split", aprovada pelo Miguel (16/12).**
- Cor: laranja-pista com parcimônia (costura, botão principal, uma palavra de destaque por seção, progresso). Sobre fundo claro usa `#c9380d` (contraste). Logo sempre branca. `?cor=pb` mostra a variante P&B.
- As seções que a B não tinha (manifesto, como funciona, para quem é, alunos, sobre) foram desenhadas na linguagem da B.

## 9. Fases 3–5 — site (16/12)

Stack: React 19 + TypeScript + Vite 8 + Tailwind 4 + GSAP 3.15 (ScrollTrigger, SplitText, @gsap/react) + Motion (LazyMotion). Pré-renderização no build (`scripts/prerender.mjs`): HTML pronto + CSS embutido.

Estrutura: `src/data/content.ts` (todo o texto, sem preços) · `src/components/*` · `src/index.css` (tokens em `@theme`, escala fluida com `clamp()`) · `public/photos/web` (WebP 480/768/1023) · `assets-src/` (originais, P&B e recortes; fora do build).

Rodar: `npm i && npm run dev` · build: `npm run build && npx vite preview`.

### Partitura de movimento (implementada)
| Seção | Gatilho | O que se move | Duração / easing | Função |
|---|---|---|---|---|
| Hero | Load | Metades deslizam para o lugar, FORTE sobe, RÁPIDO entra inclinado, atletas sobem (só transform, sem opacidade: não atrasa o LCP) | 1,1–1,4 s `expo.out`, stagger 80 ms | Abrir o palco |
| Hero | Scroll scrub (pin 200%) | Palavras se afastam e somem → metades abrem como portas → HYBRID estica (`font-stretch` 50→100%) → atletas juntos → logo desenha (traço → preenchimento) | scrub 0,6 | **Momento de assinatura** |
| Manifesto | Scroll scrub | Palavras acendem na ordem de leitura; FORÇA (condensada) e VELOCIDADE (itálico largo) em laranja | scrub | Ritmo de leitura |
| Método | Pin horizontal (desktop) | 4 painéis passam como raias; foto revela por clip-path; número gigante em parallax; bolinha laranja corre na raia | scrub 0,5 / 1 s `expo.out` | Sequência |
| Títulos de seção | Entrar na tela | Linha a linha em máscara (SplitText) | 0,9 s `expo.out`, stagger 70 ms | Hierarquia |
| Como funciona | Hover | Raia desenha em laranja, título desliza 12 px | 0,5–0,7 s `expo.out` | Feedback |
| Contato | Hover | Botão magnético (mola Motion) | stiffness 220 / damping 18 | Convite final |
| Menu mobile | Toque | Abre por clip-path, links entram em mola | 0,5 s | Navegação |
| Global | — | Hover em botões (sobe 2 px, pressiona 0,98), sublinhado que desenha, zoom 1,03 nas fotos | 220 ms | Microinterações |

Movimento reduzido: sem pin, sem scrub, manifesto aceso, pilares empilhados; todo o conteúdo visível (testado).

## 10. Fase 6 — ciclo 1 (16/12)

| Critério | Nota | Por quê |
|---|---|---|
| Ideia | 4 | "Um atleta, duas velocidades" aparece na abertura, no manifesto (força/velocidade) e nas raias |
| Momento de assinatura | 4 | Portas + HYBRID + logo funcionam; o trecho entre as portas e o HYBRID ainda é rápido demais |
| Fidelidade à marca | 5 | P&B, logo protagonista, laranja só como sinal |
| Tipografia e composição | 4 | Contraste forte de escala/eixo; "Sobre" ainda é a seção mais fraca (falta conteúdo real) |
| Qualidade do movimento | 4 | Easing e ritmo consistentes; falta revisar com review-animations |
| Acabamento | 3 | Selos [CONFIRMAR] à vista (proposital); primeira tela no celular apertada; "Sobre" depende do cliente |
| Performance e acessibilidade | 4 | Ver números abaixo |

Medições (Lighthouse 12, celular, `vite preview` local):
- Throttling simulado: Performance 80 · Acessibilidade 100 · Boas práticas 100 · SEO 66 (o `noindex` + `robots.txt Disallow` são propositais: é proposta) · FCP 3,0 s · LCP 4,2 s · CLS 0,002 · TBT 110 ms. O simulado conta o JS (162 KB gzip) no caminho da 1ª pintura mesmo com HTML pré-renderizado.
- Throttling devtools (real): Performance 85 · FCP 1,0 s · LCP 1,9 s · CLS 0,002 · TBT 570 ms.
- Alvos: LCP ✅ (real) · CLS ✅ · Acessibilidade ✅ · Performance 90+ ❌ (85–80). Próximo ganho: reduzir JS/hidratação (TBT) e adiar a criação dos ScrollTriggers abaixo da dobra.
- Teclado: 1º Tab = "Pular para o conteúdo". Console sem erros. Sem rolagem lateral (390 px).
- Vídeos da revisão: `docs/review/site-desktop.mp4`, `docs/review/site-mobile.mp4`.

Não rodado ainda (honestidade): Impeccable (`polish` + detector), review-animations e web-design-guidelines não estão instalados nesta sessão; agent-browser substituído por Playwright. Ficam para o ciclo 2.

### Ciclo 2 (proposto)
1. Segurar mais o estado HYBRID + logo no scroll (pin 200% → 260%) e suavizar a passagem portas → híbrido.
2. Primeira tela no celular: menos texto sobre a foto, botões mais baixos.
3. Reduzir TBT: dividir o JS (Motion só no menu/CTA), criar os ScrollTriggers abaixo da dobra sob demanda.
4. Rodar Impeccable, review-animations e web-design-guidelines e corrigir o que apontarem.
5. Gerar `share.jpg` (OG) a partir da abertura.

## 11. [CONFIRMAR] visíveis no site
- Como funciona: etapas (ordem e texto deduzidos do site atual)
- Para quem é: os 3 perfis
- Sobre: nome completo, formação/CREF, história curta, Instagram
- Rodapé: Instagram

## 12. Notas da rubrica (próximos ciclos)
_(preencher)_

## Deploy (16/12)
- Produção na Netlify: https://gm-hybridclub-proposta.netlify.app (projeto novo `gm-hybridclub-proposta`, separado do site atual do cliente).
- Mantido `noindex` + robots `Disallow` (é proposta). Tirar antes de virar o site oficial.
- Deploy manual (sem Git CD): repetir com o comando do MCP da Netlify a cada mudança.

## Fotos novas (18/12)
- Antes/depois de aluno (cortina = antes, vestiário = depois) na seção Alunos, rostos cortados, sem nome; [CONFIRMAR] tempo de acompanhamento e autorização de uso das fotos.
- Pose de peitoral lateral do treinador na seção Sobre (no lugar da selfie do espelho, que segue no Método 03).
- Originais em assets-src/original; tratamento P&B igual ao resto (depois com sombras levantadas, foto contra a luz).
- 18/12: nomes dos alunos removidos dos depoimentos (pedido do Miguel).
- 18/12: antes/depois virou comparador interativo (arrastar com mouse/toque, setas no teclado, dica animada ao entrar na tela).
- 18/12: seção Alunos renomeada para 'Antes e depois' (título, nav); removidos o subtítulo e o depoimento em destaque (Gabriel); mantidos 2 depoimentos menores.
- 18/12: removidos também os 2 depoimentos menores; seção Antes e depois só tem o comparador.
- 23/12: nome (Gustavo Mota Lima) e história na seção Sobre, texto do próprio treinador com ajuste de pontuação. Pendentes em Sobre: formação/CREF e Instagram.
- 23/12: Instagrams @gustavomotafit e @gm.hybridclub em Sobre e no rodapé; campo formação/CREF removido a pedido do Miguel.
- 23/12: a pedido do Miguel, retirados os 3 selos [CONFIRMAR] (etapas, perfis, antes/depois). Autorização escrita das fotos do aluno segue como pendência fora do site.
- 23/12: a pedido do Miguel, redesenhada a tela "Antes e depois": fotos alinhadas pelo corpo (só escala, rotação e posição, sem deformar), mesmo fundo de estúdio e exposição de pele igualada; comparador grande com rótulos, botões Antes / Comparar / Depois e chamada para o WhatsApp.
