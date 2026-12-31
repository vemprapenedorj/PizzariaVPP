---
version: alpha
name: La Divina — Trattoria Editorial Abundante
description: Sistema visual e identidade de movimento para a La Divina Pizza & Trattoria (Penedo - RJ), inspirado na tradição rica da Família Bráz e na energia tipográfica e cinética da Tripletta Pizza (Awwwards SOTD).
colors:
  cream: "#FBF6EC"
  sand: "#F2E8D5"
  linen: "#E7DAC2"
  olive-deep: "#173526"
  olive-tint: "#D8E2C8"
  tomato: "#C13622"
  tomato-hover: "#9E2A19"
  ember: "#1E1916"
  ink: "#1F1A17"
  muted: "#5D5248"
  rule: "#DFD3BE"
typography:
  headline-display:
    fontFamily: Newsreader
    fontSize: 68px
    fontWeight: 400
    lineHeight: 1.03
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Newsreader
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Newsreader
    fontSize: 26px
    fontWeight: 400
    lineHeight: 1.2
  poster-display:
    fontFamily: Oswald
    fontSize: 56px
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: 0.02em
  body-lg:
    fontFamily: DM Sans
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: DM Sans
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.55
  label-sm:
    fontFamily: Oswald
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0.16em
rounded:
  none: 0px
  xs: 4px
  sm: 8px
  md: 14px
  full: 9999px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 88px
components:
  button-primary:
    backgroundColor: "{colors.tomato}"
    textColor: "{colors.cream}"
    rounded: "{rounded.full}"
    padding: 14px
  button-secondary:
    backgroundColor: "{colors.olive-deep}"
    textColor: "{colors.cream}"
    rounded: "{rounded.full}"
    padding: 14px
---

# La Divina Pizza & Trattoria — Design System

## Overview
Site vitrine de alta conversão e presença editorial para a **La Divina Pizza & Trattoria** (Avenida das Mangueiras, Penedo - RJ), com foco principal em **experiência gastronômica, reserva de mesas (salão, deck e grupos)** e apresentação farta do cardápio completo.

**Direção aprovada (Etapa 2):**
- **Família Bráz (`familiabraz.com.br`):** tradição ítalo-brasileira calorosa, fartura de fotografias reais (20+ imagens únicas), seção dedicada de *Estrelas da Casa*, manifesto autoral, cardápio completo de cantina/pizzaria e atenção a grupos e eventos.
- **Tripletta Pizza (`triplettapizza.com`, Awwwards SOTD):** personalidade visual vibrante com banda verde-oliva profunda (`#173526`), faixa tipográfica cinética intercalada com fotografias de pratos/drinks, ritmo visual vivo e micro-interações GSAP de estúdio.

## Colors
- **Cream (`#FBF6EC`):** Fundo principal quente que remete a papel de cardápio artesanal e farinha fresca.
- **Sand (`#F2E8D5`):** Superfície secundária para o cardápio completo, abas e cartões de reserva.
- **Olive Deep (`#173526`) + Olive Tint (`#D8E2C8`):** Banda identitária de inspiração italiana/Tripletta para a faixa cinética e bloco de bastidores do forno.
- **Tomato (`#C13622` / Hover `#9E2A19`):** Cor primária de ação para CTAs de reserva no WhatsApp, selos de destaque e preços-chave.
- **Ember (`#1E1916`):** Carvão de lenha quente reservado para vinheta fotográfica do Hero, galeria noturna do salão/deck e rodapé.
- **Ink (`#1F1A17`) & Muted (`#5D5248`):** Alto contraste editorial (>14:1 e >6.5:1 sobre `#FBF6EC`).

## Typography
- **`Newsreader`:** Títulos principais, citações, manifesto e nomes dos pratos (misturando romano com *itálico óptico*).
- **`Oswald`:** Tipografia condensada de pôster italiano para a faixa cinética, selos de categoria, números de processo (`TIPO 00`, `48H`, `450 °C`) e rótulos em caixa alta.
- **`DM Sans`:** Descrições de pratos, controles de filtro, formulários e preços com `tabular-nums`.

## Layout
- Container principal `max-w-7xl` com margens iguais (`px-5 sm:px-8 lg:px-10`).
- Alternância rítmica entre seções claras (`#FBF6EC` / `#F2E8D5`), banda verde-oliva (`#173526`) e galeria noturna (`#1E1916`).
- Mobile-first real (`390px`), com barra fixa inferior discreta de acesso rápido (*Cardápio* + *Reservar mesa*) em telas móveis.

## Elevation & Depth
- Profundidade construída por camadas de cor, fotografia em sangria controlada, molduras finas (`1px solid #DFD3BE`) e sombras quentes sutis apenas em superfícies flutuantes (header fixo e barra mobile).

## Shapes
- Botões primários em pílula (`9999px`), fotografias editoriais com cantos limpos (`4px`–`8px`), miniaturas da faixa cinética em cápsula/círculo para contraste orgânico.

## Motion Identity (GSAP)
- **Personalidade:** *Hospitality Editorial Kinetic* — fluida, calorosa e precisa (sem bounce infantil e sem scroll-jacking).
- **Curva assinatura:** `power3.out` para entradas; `power2.inOut` para trocas de estado.
- **Camadas obrigatórias:**
  1. **Hero Entrance (1x no load, ~0.95s):** revelação escalonada da headline, subtítulo, CTAs e assentamento suave da foto principal (`scale 1.06 -> 1`).
  2. **Faixa Cinética Tripletta + Vitrine "Estrelas da Casa" + Narrativa Sticky 4 Tempos (`ScrollTrigger`):** marquee fotográfico-tipográfico contínuo com pausa no hover, galeria horizontal de pratos `4:5` com controles suaves e seção de bastidores do forno sincronizada ao scroll (adaptada no mobile via `gsap.matchMedia()`).
  3. **Micro-interações táteis:** transição fluida ao trocar abas do cardápio, zoom `1.04` em fotos no hover, resposta imediata de clique.
- **Acessibilidade:** 100% encapsulado em `useGSAP` + `gsap.matchMedia()` respeitando `(prefers-reduced-motion: reduce)`.

## Components
- `Navbar`: transparente sobre o Hero → papel creme sólido com linha inferior ao rolar + menu mobile em gaveta cheia.
- `Hero`: fotografia cheia de vida do forno/pizza + headline editorial + 2 ações claras + barra de endereço, horário e nota do Google ancorada na base da dobra.
- `TriplettaMarquee`: faixa `#173526` com tipografia condensada `Oswald` + fotos circulares de pizzas, massas e drinks.
- `HouseStarsShowcase`: vitrine fotográfica horizontal de 8 pratos-estrela em retratos `4:5` (estilo Bráz + Pink Mamma).
- `CraftStorySection`: narrativa em 4 etapas com fotografia grande *sticky* (Farinha 00, 48h, Forno 450°C, Trattoria & Adega) + mosaico de bastidores.
- `FullTrattoriaMenu`: cardápio completo (~34 itens em 6 categorias + busca rápida + filtro vegetariano + painel de Bordas Recheadas) com fotos reais em todos os destaques e preços tabulares.
- `AtmosphereAndEvents`: mosaico fotográfico rico do salão & deck (5 fotos) + 3 modalidades de reserva (*Jantar a Dois ou Família*, *Grupos & Aniversários*, *Eventos no Deck*).
- `ReviewsAndFaq`: prova social editorial (4,9 no Google) + acordeão FAQ anti-objeção.
- `ReservationSection`: formulário interativo completo que gera mensagem personalizada em `https://api.whatsapp.com/send?phone=5524992087767&text=...`.
- `Footer` + `MobileStickyBar`.

## Do's and Don'ts
- **Do:** manter 20+ fotografias reais e distintas carregando com `object-cover`, zero imagens quebradas ou repetidas em blocos vizinhos.
- **Do:** usar sempre `https://api.whatsapp.com/send?phone=5524992087767&text=...` em todos os botões de WhatsApp com contexto específico da seção.
- **Don't:** usar estética dark + dourado genérico, clichês de IA (*"eleve sua experiência"*, *"jornada inesquecível"*) ou animar `fade-up` genérico em todas as caixas.
