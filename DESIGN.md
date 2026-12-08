# DESIGN.md — Clínica Innovant Detailing

## Conceito: "Prontuário do carro"
A Innovant se chama de **clínica**. O site leva isso a sério: cada carro chega como um paciente, ganha uma ficha (modelo, ano, estado) e sai com tratamento sob medida. A linguagem visual mistura **box de detailing à noite** (grafite profundo, reflexo de verniz, luz de LED) com **ficha técnica de clínica** (numeração, linhas finas, rótulos condensados em caixa alta).

- **Público:** donos de carro em Jundiaí e região que tratam o carro como patrimônio. Querem confiança, capricho e alguém que pergunte "qual é o seu carro?".
- **Personalidade:** precisa, calma, premium sem ostentação. Fala direto, sem exagero.
- **Ação principal:** chamar no WhatsApp para agendar/pedir orçamento, já informando modelo e ano.

Referência de inspiração (sem copiar marca, cor ou texto): sistema BMW M (awesome-design-md) — fundo quase preto, fotografia em tela cheia, títulos em caixa alta e um único acento de cor usado com parcimônia.

## Paleta (papel de cada cor)
| Variável | Cor | Papel |
|---|---|---|
| `--c-ink` | `#0E0F10` | Fundo principal (grafite de box à noite) |
| `--c-ink-2` | `#17191B` | Superfícies elevadas, faixas alternadas |
| `--c-line` | `#2C3033` | Linhas finas da "ficha" e bordas |
| `--c-text` | `#F2F0EB` | Texto principal sobre escuro (contraste 17:1) |
| `--c-text-2` | `#B4B8BB` | Texto de apoio sobre escuro (9:1) |
| `--c-paper` | `#ECE9E2` | Fundo claro da seção "Para o seu carro" (quebra de ritmo) |
| `--c-paper-ink` | `#131415` | Texto sobre o claro |
| `--c-paper-2` | `#55595C` | Texto de apoio sobre o claro (6:1) |
| `--c-signal` | `#FF6B1F` | Acento único: botões, números da ficha, estrelas. Texto escuro sobre ele (7:1) |
| `--c-signal-dark` | `#C4480A` | Acento sobre fundo claro e hover |
| `--c-wa` | `#1FA855` | Só no ícone do WhatsApp, nunca em grandes áreas |

Sem degradê colorido. Únicos degradês: escurecimento preto sobre fotos para legibilidade.

## Tipografia
Duas famílias do Google Fonts, licença OFL (uso comercial livre), com os acentos do português.

- **Barlow Condensed 600/700:** títulos, números e rótulos da ficha. Tem desenho de sinalização rodoviária e placa, e a largura estreita permite títulos grandes no celular.
- **Manrope 400/500/700:** texto, botões, menu e campos. Aberta e legível em fundo escuro, com ar preciso e calmo.

| Token | Tamanho (375 → 1280px) | Uso | Peso / entrelinha |
|---|---|---|---|
| `--t-h1` | 48 → 96px | Título do topo | 700 / 1.05 |
| `--t-h2` | 36 → 64px | Títulos de seção | 700 / 1.05 |
| `--t-stat` | 40 → 56px | Números | 700 / 1.05 |
| `--t-statement` | 32 → 44px | Frase da galeria | 700 / 1.05 |
| `--t-h3` | 24 → 28px | Serviços e etapas | 600 / 1.15 |
| `--t-lead` | 18 → 20px | Textos de abertura, endereço | 400 / 1.55–1.6 |
| `--t-body` | 16 → 17px | Texto corrido | 400 / 1.6 |
| `--t-label` | 19px | Rótulos em caixa alta (`.mono`) | 700 / 1.3 |
| `--t-small` | 16px | Assinatura da marca, faixa de demonstração | 500–600 |

Regras:
- Nada abaixo de 16px.
- Parágrafos com no máximo `--measure` (60ch, cerca de 70 caracteres). No celular a linha fica naturalmente mais curta.
- `text-wrap: balance` nos títulos e `pretty` em parágrafos e listas.
- Rótulos têm 19px em negrito para o laranja escuro sobre o fundo claro passar no AA como texto grande (cerca de 4:1). Não reduzir.
- O nome da classe `.mono` foi mantido no HTML, mas não há mais fonte monoespaçada. Números usam `tabular-nums`.

## Espaçamento
Escala única (CSS): `--s-1` 4 · `--s-2` 8 · `--s-3` 12 · `--s-4` 16 · `--s-5` 24 · `--s-6` 32 · `--s-7` 48 · `--s-8` 64 · `--s-9` 96 px.
- Seções: `--s-8` vertical no celular, `--s-9` no computador.
- Laterais: `--s-5` no celular, `--s-7` no computador; conteúdo máx. 1200px.
- Caixas/botões com fundo ou borda: padding mínimo `--s-4` no celular, `--s-5` no computador.
- Itens iguais sempre com `gap` da escala.

## Cantos
- `--r-sm` 4px: rótulos e selos.
- `--r-md` 8px: botões, campos, fotos.
- Nada arredondado demais: precisão, não "app fofo".

## Componentes
- **Botão primário:** fundo laranja-sinal, texto grafite, 48px de altura mínima, ícone SVG do WhatsApp.
- **Botão secundário:** borda de 1px clara, texto claro.
- **Selo Google:** estrelas SVG + "4,8 · 202 avaliações no Google".
- **Linha de prontuário:** número condensado (01, 02…), nome do serviço em condensada, descrição, linha fina separando. Substitui o batido "cartão com ícone".
- **Ficha "Para o seu carro":** formulário curto (modelo, ano, serviço) que monta a mensagem do WhatsApp.
- **Etapas:** linha do tempo numerada horizontal no computador, vertical no celular.
- **Mapa:** Google Maps real em iframe, com endereço ao lado.
- **Barra fixa no celular:** botão "Agendar pelo WhatsApp" sempre ao alcance do polegar.

## O que deixa o site único
1. A metáfora de clínica virou estrutura: serviços como prontuário numerado e uma ficha do carro que preenche a mensagem do WhatsApp.
2. Um único acento laranja sobre grafite, como luz de inspeção num box escuro.
3. Ritmo variado: foto cheia → faixa de números → split → lista → seção clara → linha do tempo → mosaico → mapa.

## Fotos (Pexels, licença livre)
Todas em ambiente interno, luz baixa e reflexo — o mesmo clima de box de detailing.
- Topo: carro preto com espuma — Tima Miroshnichenko (6872609)
- Limpeza completa: interior de carro sendo limpo — Caio Renato de Campos (17029940)
- Polimento: politriz em pintura — Dextar Studio (14615262)
- Lavagem: carro preto com espuma — Tima Miroshnichenko (6872162)
- Rodas: roda durante a lavagem — Anil Chandran (32667420)
- Espaço: produtos de detailing no box — WAVYVISUALS (20042048)

Quando o Igor enviar as fotos do @clinica.innovant, elas substituem estas mantendo os mesmos enquadramentos.

## Movimento
Só transições de hover (150–200ms). Animações ficam com o Animador (GSAP por CDN).
