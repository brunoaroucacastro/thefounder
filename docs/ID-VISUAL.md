# The Founder · Manual de identidade visual

Leia este arquivo antes de criar ou mudar qualquer coisa que aparece na tela.
Se algo novo não passa no checklist do fim, não está pronto.

## 1. A ideia

- O jogo é **pixel art 2D top-down**, aconchegante, com cara de jogo de fazendinha (Stardew Valley como sensação), mas com arte própria.
- Tudo o que aparece faz parte **do mesmo mundo pixelado**: o quarto, os objetos, as telas e os menus.
- Uma tela nova é um **objeto do mundo** (prancheta, caderno, quadro de cortiça, celular), não um site ou um app de verdade colado em cima do jogo.
- Inspiração de produto real (monday, WhatsApp, Instagram, iPhone) vale só para **o que a tela faz e como se organiza**. O visual é sempre o do jogo.

## 2. Pixel

- Tiles de 16 px. A cena é desenhada em baixa resolução e ampliada 3× (`K=3` em `world.js`).
- Nada de anti-aliasing: `image-rendering: pixelated` em imagens e canvas, `shape-rendering="crispEdges"` em SVG.
- Ícones novos são **pixel art 8×8 ou 16×16** desenhados com `pxArt([...])` e a paleta `PXPAL` (`play.js`).
- Emoji só como apoio pequeno dentro de texto. Nunca como ícone principal de um objeto, de um app ou de um botão novo.
- Personagens e retratos finais o Bruno desenha à mão. O código desenha só sprites pequenos, cenário e objetos.

## 3. Paleta

Use estes valores. Cor nova só se não houver uma parecida aqui.

| Papel | Cor |
|---|---|
| Tinta (contorno, texto forte) | `#241d33` · `#1d1b26` · `#2a2133` |
| Papel / cartão | `#fff7ea` · `#fffdf8` |
| Linha clara em papel | `#eadbc4` · `#d9c4a3` |
| Noite / fundo da interface | `#1b1d31` · `#24273f` · `#2f3352` |
| Amarelo de ação | `#f2a93b` (sombra `#c47d1f`, `#9c5f14`) · `#f0c33c` |
| Verde bom / dinheiro | `#2f8a5f` · `#7ccf9c` · `#1f6b55` |
| Vermelho ruim | `#c2453f` |
| Roxo produto | `#6b4fd8` |
| Cinza apagado | `#8b8fa6` · `#5b5470` |
| Madeira | `#c98f5a` · `#b47d4c` · `#8a5d3e` · `#5a3a28` |
| Pele / cabelo (sprites) | `#f0c39a` · `#4a3020` |

## 4. Formas

- **Canto reto.** `border-radius: 0`. Se precisar de canto "redondo", faça em degrau de pixel (`clip-path` em escada), nunca curva lisa.
- **Contorno de tinta** de 2 a 4 px (`#241d33`).
- **Sombra dura e deslocada**: `0 0 0 3px #2a2133, 6px 6px 0 rgba(10,8,25,.45)`. Nunca sombra com desfoque.
- **Sem brilho:** nada de gradiente lustroso, vidro, reflexo, gloss ou glassmorphism. Gradiente só em 2 ou 3 faixas sólidas, como pixel art faria.
- Barras de progresso são blocos ou quadradinhos, com contorno.

## 5. Tipografia

- **Oficina** (fonte pixel da casa) em títulos, botões, rótulos, números de destaque, relógio e etiquetas.
- **Nunito** (`--q-font`) em frases e textos longos.
- Letra de mão (Caveat) só quando é alguém escrevendo em papel dentro do mundo (prancheta, caderno, post-it), e com pouco texto.
- Nunca Helvetica, Arial, San Francisco, Georgia, Marker Felt ou outra fonte que lembre um sistema real.

## 6. Botões e interação

- Botão principal: amarelo `#f2a93b`, texto em tinta, borda 2 px de tinta, sombra `0 3px 0` de tinta. Ao apertar, desce 2 px.
- Botão secundário: papel com a mesma borda e sombra.
- Desabilitado: mesma forma, opacidade menor.
- Som curto em cada clique de objeto (`FX.play`), no estilo foley/8-bit que já existe.

## 7. Personagens e cena

- O boneco não olha para a câmera para "mostrar" algo ao jogador. Ações são discretas: um celular é **um pixelzinho preto na mão dele**, e ele continua de costas, sentado na mesa.
- Objetos clicáveis do quarto respondem no próprio mundo (gato mia, cortina fecha, boneco anda até a porta).
- Luz quente no quarto; a noite escurece a cena, não a interface.

## 8. O celular

- Aparelho em pixel art: corpo preto de tinta (`#1d1b26`) com contorno, cantos em degrau, um alto-falante de pixel e um botão quadrado embaixo. Nada que lembre iPhone ou outra marca.
- Ele ocupa a área livre ao lado do quarto, grande, quase da altura da tela.
- A interface dentro dele segue este manual: Oficina, paleta do jogo, cantos retos, contornos e sombra dura.
- Cada app tem um ícone em pixel art e uma cor da paleta como identidade. O cabeçalho de cada app é uma faixa sólida dessa cor com o nome em Oficina.

## 9. Texto

- Português, curto. Menos texto, menos telas, menos botões.
- Não usar travessão "—" em texto do jogo.

## Checklist antes de entregar

1. Está em pixel (sem curva lisa, sem desfoque, sem brilho)?
2. As cores saíram da paleta?
3. Títulos, botões e números estão em Oficina?
4. Tem contorno de tinta e sombra dura?
5. Os ícones novos são pixel art, não emoji?
6. Parece um objeto do mundo do jogo, e não um app real colado?
7. O personagem continua natural na cena?
