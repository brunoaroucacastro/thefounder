# The Founder · Manual de identidade visual

Leia este arquivo antes de criar ou mudar qualquer coisa que aparece na tela.
Se algo novo não passa no checklist do fim, não está pronto.

## 1. A ideia

- Desde a 2.04 o jogo é **low poly com cara de PS1**: poucos polígonos, textura pintada, luz quente, fundo azul-noite liso.
- A cidade é tropical: praia, palmeira, céu azul, cores vivas. O quarto fica num prédio e não tem praia na janela.
- Os menus são **objetos do mundo** (mural, planta azul, papel pautado, post-it, quadro branco, celular). Nada de botão ou cartão de interface solto na cena.
- Papéis e objetos da mesma tela seguem um estilo só.
- Nada com cara de idle game. Nada de visual de app real.

## 2. Como a cena é feita

- Modelos em `src/lowpoly`: `quarto.js` (base e quarto), `salas.js` (pessoas, escritório, Atlas), `cidade.js` (rua), `casas.js` (casa, bar, galeria), `fotos.js` (fundos, rostos e ícones). `scripts/build-lowpoly.cjs` gera `src/first-loop/lowpoly.js`.
- Textura pintada em 32 px por unidade, sem suavização. Resolução cheia, sem desfoque.
- Rosto e ícone de produto saem dos modelos 3D (`LowPoly.rosto`, `LowPoly.icone`), não de desenho separado.
- Peça de post-it sempre encaixa na grade 3 x 3, com as casas vazias à vista.
- Sem WebGL, a versão antiga em pixel art aparece no lugar. As regras de luz da seção 3.6 valem para ela.

## 3. Sistema de cores

O sistema completo, com amostras e o inventário de cada cor do código, está em `docs/paleta/index.html`.
Ele está sendo implantado por etapas: HUD e telas, quarto, cidade, personagens e objetos, e por último a luz.
Até cada etapa ser aprovada, o código daquela parte ainda usa as cores antigas. Feitas: interface (1.73), quarto (1.74), cidade (1.75), personagens, objetos e ícones (1.76) e luz (1.77). Ficam de fora só os minijogos da cidade e as cores dos atributos (paleta segura para daltonismo).

A paleta principal é a regra dominante, não uma prisão. Uma cor de fora só entra quando tem função clara e vai para a camada certa.

### 3.1 Paleta principal · 30 cores (identidade do universo)

| Família | Claro | Principal | Escuro | Para quê |
|---|---|---|---|---|
| Azul céu | `#9AD7FF` | `#41ADFB` | `#1676B9` | céu, água, informação |
| Verde folha | `#C3D65A` | `#88A51B` | `#526B0D` | vegetação e árvores |
| Verde limão | `#F2EE83` | `#DFDC21` | `#A7A51A` | grama, flores, detalhes vivos |
| Amarelo solar | `#FFD477` | `#F4AB2D` | `#C87516` | sol, luz, ação e alerta |
| Terracota | `#F49A70` | `#DD5D2D` | `#9F3C20` | telhados, tijolos, decoração |
| Creme | `#FFF5DF` | `#F3E3BD` | `#D2B98C` | paredes, papel, fundos claros |
| Madeira | `#B58A61` | `#7E5536` | `#4B3020` | móveis, cercas, estruturas |
| Turquesa | `#83C4D6` | `#3983A3` | `#20566F` | água, veículos, tecnologia |
| Verde musgo | `#84917A` | `#3F4C3A` | `#263027` | sombras de folhagem, estruturas |
| Areia | `#D7C79A` | `#AC9965` | `#75613D` | caminhos, terra, pedra quente |

Tom claro: luz e superfícies ao sol. Principal: objetos, personagens, construções. Escuro: sombra, profundidade, contorno.
Nada de preto puro nem branco puro. Terracota e amarelo são pontos de interesse, não fundo.

### 3.2 Complementares

| Família | Claro | Principal | Escuro | Para quê |
|---|---|---|---|---|
| Azul-noite | `#46516F` | `#252D49` | `#151B30` | HUD, celular, computadores, painéis, texto forte |
| Vermelho | `#F29A91` | `#D6534F` | `#913735` | erro, prejuízo, perigo |
| Roxo | `#C9ACDD` | `#9876B7` | `#60456F` | tecidos e decoração |
| Cinza | `#D5D9D8` | `#929C9D` | `#505C60` | metal, pedra fria, texto apagado |
| Dourado | `#F5D99A` | `#C99B4B` | `#805C2D` | ouro, troféus, cabelo |
| Rosa | `#F5C1C4` | `#D98596` | `#934E65` | flores, tecidos, pôr do sol |

O azul-noite é parte da identidade: interface escura contra um mundo vibrante.

### 3.3 Funcionais (significado na interface, nunca decoração)

| Significado | Cor |
|---|---|
| Sucesso, dinheiro, confirmação | Verde funcional `#A5E6B5` · `#48B875` · `#267347` |
| Produto e categorias especiais | Roxo funcional `#C4AEFF` · `#8969DB` · `#513A9B` |
| Erro, prejuízo, perigo | Vermelho `#D6534F` |
| Atenção, alerta e ação | Amarelo solar `#F4AB2D` |
| Informação | Azul céu `#41ADFB` |

As cores da natureza e as funcionais não se misturam: o verde do dinheiro não é o verde da árvore, e terracota (identidade) não substitui vermelho (significado).

### 3.4 Peles (base, não limite)

Clara `#F6D9BD` · `#E8B991` · `#BC8662`. Média `#DFA77E` · `#BB805A` · `#865337`. Escura `#A96F50` · `#754630` · `#492D25`.
Um personagem pode ganhar um tom extra quando precisar. Cabelo usa principalmente madeira, terracota e dourado.

### 3.5 Contornos por material (nunca preto)

| Contorno | Onde |
|---|---|
| Madeira escuro `#4B3020` | madeira, coisas quentes, pele e cabelo dos personagens |
| Musgo escuro `#263027` | vegetação |
| Azul-noite escuro `#151B30` | interface e tecnologia |
| Areia escuro `#75613D` | pedra quente, terra, caminhos |
| Cinza escuro `#505C60` | pedra fria, metal, óculos |

O contorno separa e dá profundidade; não é obrigatório em cada pixel. Em área iluminada, contorno seletivo ou nenhum.
Num personagem cada parte segue o próprio material (a roupa pode usar o tom escuro do próprio tecido).

### 3.6 Luz e sombra

Quarto: `LightingSystem.Grid` em lighting.js (1.79, aprovado). A luz se espalha por células a partir das fontes reais (luminária, tela, janela, varal). Móveis altos seguram parte da luz e paredes seguram tudo. O nível de luz vira degraus do material, nunca um círculo pintado por cima, e telas e lâmpadas mantêm a cor própria.

Sol (1.80): `LightingSystem.Sun` em lighting.js. O sol anda numa linha de 0° (nasce à esquerda) a -90° (alto, meio-dia) e -180° (se põe à direita).
1. Interior com janela: a luz entra no chão como faixa reta no desenho da janela, com a cruz do caixilho. Manhã para a direita, meio-dia reta para baixo, fim da tarde para a esquerda, mais comprida e mais quente. É uma fonte da grade, não um filtro.
2. Rua: tudo que é alto faz sombra sólida na direção oposta ao sol, comprida com o sol baixo e curta ao meio-dia. Sem desfoque.

Escritório: mesma grade do quarto desde a 1.80. Interiores da cidade: `LUZ` em town.js (1.77), mais a faixa de sol da janela.
1. Forma: cada material usa claro, principal e escuro da própria família (topo, face, sombra). Nada de misturar com preto ou branco.
2. Sombra projetada no chão com o tom escuro do material do chão; ela se alonga no fim da tarde.
3. Noite: cada material desce um degrau e esfria com azul-noite; luz artificial em anéis que devolvem os tons de dia.

Rua da cidade: `LightingSystem` em lighting.js (1.78, protótipo em aprovação).
1. O ambiente noturno é azul-acinzentado e de baixa saturação. O escurecimento é moderado e a leitura dos sprites se mantém.
2. A luz artificial é amarelo quente e âmbar. Ela cai com a distância sem borda e é quantizada com dithering de pixel, nunca com gradiente liso, halo, bloom ou blur.
3. Prédios e árvores bloqueiam a luz por polígono de visibilidade. Objetos baixos fazem sombra na direção da luz, com comprimento pela altura.
4. Cada sprite em pé recebe a luz do próprio pé. As fachadas recebem só a luz que vem da frente.
5. Janelas, vitrines e lâmpadas acesas são emissivas e não escurecem.

## 4. Formas

- **Canto reto.** `border-radius: 0`. Se precisar de canto "redondo", faça em degrau de pixel (`clip-path` em escada), nunca curva lisa.
- **Contorno** de 2 a 4 px escolhido pelo material (ver 3.5). Na interface, azul-noite escuro `#151B30`.
- **Sombra dura e deslocada**: `0 0 0 3px #151B30, 6px 6px 0 rgba(21,27,48,.55)`. Nunca sombra com desfoque.
- **Sem brilho:** nada de gradiente lustroso, vidro, reflexo, gloss ou glassmorphism. Gradiente só em 2 ou 3 faixas sólidas, como pixel art faria.
- Barras de progresso são blocos ou quadradinhos, com contorno.

## 5. Tipografia

- **Press Start 2P** (chamada de Oficina no CSS) em títulos, botões curtos, relógio e números de destaque.
- **Galmuri9** (`--q-font`) em todos os outros textos.
- Nenhuma terceira fonte.

## 6. Botões e interação

- Botão principal: amarelo solar `#F4AB2D`, texto em azul-noite `#252D49`, borda 2 px azul-noite escuro, sombra `0 3px 0` azul-noite escuro. Ao apertar, desce 2 px.
- Botão secundário: creme claro `#FFF5DF` com a mesma borda e sombra.
- Desabilitado: mesma forma, opacidade menor.
- Som curto em cada clique de objeto (`FX.play`), no estilo foley/8-bit que já existe.

## 7. Personagens e cena

- O boneco não olha para a câmera para "mostrar" algo ao jogador. Ações são discretas: um celular é **um pixelzinho escuro (azul-noite) na mão dele**, e ele continua de costas, sentado na mesa.
- Objetos clicáveis do quarto respondem no próprio mundo (gato mia, cortina fecha, boneco anda até a porta).
- Luz quente no quarto; a noite muda os tons da cena (ver 3.6), não a interface.

## 8. O celular

- Aparelho em pixel art: corpo azul-noite escuro (`#151B30`) com contorno, cantos em degrau, um alto-falante de pixel e um botão quadrado embaixo. Nada que lembre iPhone ou outra marca.
- Ele ocupa a área livre ao lado do quarto, grande, quase da altura da tela.
- A interface dentro dele segue este manual: Oficina, paleta do jogo, cantos retos, contornos e sombra dura.
- Cada app tem um ícone em pixel art e uma cor da paleta como identidade. O cabeçalho de cada app é uma faixa sólida dessa cor com o nome em Oficina.

## 9. Texto

- Português, curto. Menos texto, menos telas, menos botões.
- Não usar travessão "—" em texto do jogo.

## Checklist antes de entregar

1. Está em low poly com textura pintada (sem curva lisa, sem desfoque, sem brilho)?
2. As cores saíram do sistema de cores (3.1 a 3.4), na camada certa (identidade, complementar, funcional ou pele)?
3. Títulos, botões e números estão em Oficina?
4. O contorno segue o material (3.5), nunca preto, e a sombra é dura?
5. Os ícones de produto e rostos saem dos modelos 3D?
6. Parece um objeto do mundo do jogo, e não um app real colado?
7. O personagem continua natural na cena?
8. A luz respeita a arte: sem círculo visível, halo, bloom ou blur, com oclusão coerente e emissivos acesos?

## Aplicativos de celular e PC (regra do Bruno, 29/12/2026)

Tudo que aparece dentro da tela do celular ou do computador é em 2D, pixel art chapado. O 3D low poly fica só no mundo: quarto, cidade, mesa, objetos.
