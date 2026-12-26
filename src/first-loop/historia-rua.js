/* 2.61 · ROTEIRO: o que acontece na rua sem você pedir (RU) e as conversas dos outros que você pega no caminho (PP).
   RU: alguém corre até você. Dá para ignorar. Algumas viram uma corrida com tempo, e várias voltam semanas depois.
   PP: dois conhecidos conversando. Você só ouve. Muda com o que você já viveu. */
const HistoriaRua=String.raw`
# ==================== NA RUA ====================
@RU-01 rua | A pizza do décimo quinto
quem: juca
chama: Ei! Minha corrente quebrou!
juca: Essa pizza tem que chegar na igreja em um minuto. É para o padre. Ele é um doce, mas com fome não.
* Deixa comigo! <<ir:igreja:50:RU-01S:RU-01N>>
  juca: Não vira a caixa! NÃO VIRA A CAIXA!
* Hoje não consigo. <<af+0>>
  juca: Tranquilo. Vou correndo. Tomara que ele esteja no meio de uma missa.
@RU-01S fim
~ O padre abre a porta de guardanapo no pescoço.
~ "Quatro queijos. Deus é bom." Ele me dá dez reais e uma fatia.
<<caixa+10 af.juca+3>>
penso: Eu vou ficar três dias sem sentir as pernas.
@RU-01N fim
~ A pizza chegou fria. O padre me perdoa. É o trabalho dele.
<<af.juca+1>>

@RU-02 rua | A noiva
quem: noiva
chama: Moç{o|a}! Para que lado é a rodoviária?
~ Ela está de vestido de noiva e tênis. Segura o buquê como um microfone.
noiva: Eu não estou fugindo. Eu estou dando uma volta. Uma volta comprida.
* Senta aqui comigo. Cinco minutos. <<f:noiva_senta>>
  noiva: Ele é ótimo. O problema é que todo mundo fala isso com cara de quem está vendendo carro.
  eu: E você, compraria?
  ~ Ela ri. Depois para de rir e pensa.
  noiva: Eu queria alugar primeiro.
* A rodoviária é por ali. <<f:noiva_foi>>
  noiva: Obrigada. Você quer o buquê?
  ~ Você fica com o buquê.
* A igreja é por ali. <<f:noiva_volta>>
  noiva: ...É. Era para lá mesmo.
@RU-02B rua | A noiva, parte dois
quem: noiva
pede: RU-02 pausa:4
chama: Olha quem é! {O moço|A moça} da praça!
[[f:noiva_senta]] noiva: A gente adiou. Moramos juntos faz um mês. Ele ronca. Estou alugando com opção de compra.
[[f:noiva_foi]] noiva: Peguei o primeiro ônibus que saiu. Fui parar numa cidade que só tem queijo. Abri uma loja de queijo.
[[f:noiva_volta]] noiva: Casei! Cheguei atrasada, suada e de tênis. Foi a melhor parte da festa.
noiva: Toma. Eu ando com um desses para o caso de te encontrar.
~ É um bem-casado. Está um pouco amassado.
<<seg+5>>

@RU-03 rua | O pastel e a gaivota
quem: menino
chama: ELA LEVOU! ELA LEVOU O MEU PASTEL!
~ No alto do poste, uma gaivota come um pastel de queijo com muita calma.
menino: Era o último dinheiro da minha mesada.
* Eu compro outro pastel para você. R$ 8. <<[caixa>=8] caixa-8>>
  ~ Ele come virado para a parede, protegendo com o corpo. Aprendeu.
* Vamos negociar com a gaivota. <<af+0>>
  ~ A gente oferece uma batata. A gaivota leva a batata. O pastel continua com ela.
  menino: Ela é muito boa nisso.
* A vida é assim. <<af+0>>
  menino: Eu tenho sete anos.
penso: Nunca mais eu como pastel na praia.

@RU-04 rua | O sofá
quem: mudanca1 mudanca2
chama: Você! Tem dois braços?
mudanca1: Esse sofá passou na ida. Tem que passar na volta.
mudanca2: Na ida ele estava desmontado, Jorge.
mudanca1: Você podia ter falado isso há uma hora, Cláudia.
* Eu empurro junto. <<f:sofa>>
  ~ Nós três empurramos. O sofá passa. O batente, não.
  mudanca2: Aluguel novo, batente novo. Obrigada. Aparece para sentar nele.
* E se virar de lado? <<f:sofa>>
  ~ O sofá passa em quatro segundos.
  mudanca2: Uma hora, Jorge. UMA HORA.
* Vou fingir que não ouvi. <<af+0>>
  mudanca1: Tinha dois braços, sim. Eu vi.
@RU-04B rua | O sofá, parte dois
quem: mudanca2
pede: f:sofa pausa:4
chama: Ei! Vem ver o sofá!
mudanca2: O Jorge dormiu nele três noites. Não por briga. É que é muito bom.
mudanca2: Leva esse vaso. Não coube. E a gente já sabe que você não vira a cara.
<<af.lia+0 seg+5>>

@RU-05 rua | O cartaz de ponta-cabeça
quem: nervoso
chama: Segura isso! Pelo amor de Deus!
~ É uma cartolina escrita CASA COMIGO, LÚCIA.
nervoso: Ela vem vindo. Fica atrás da árvore. Quando eu levantar a mão, você levanta a placa.
* Eu levanto a placa. <<af+0>>
  ~ Ele levanta a mão. Eu levanto a placa. Ela lê, inclina a cabeça e inclina mais.
  ~ Está de ponta-cabeça.
  nervoso: E então?
  ~ "Eu li AICÚL, OGIMOC ASAC. Mas eu aceito."
* Você não precisa de placa. <<af+0>>
  nervoso: Você acha?
  ~ Ele vai sem nada. Fala por dois minutos. Ela chora em um. Ele volta correndo e abraça você.

@RU-06 rua | Cadê o Presidente?
quem: antonio
chama: O Presidente sumiu!
antonio: Pombo cinza, peito estufado, jeito de quem manda. Ele nunca perdeu o milho das onze.
* Eu procuro no coreto! <<ir:coreto:45:RU-06S:RU-06N>>
  antonio: Chama pelo cargo. Ele não atende por nome.
* Seu Antônio, são todos iguais. <<af-1>>
  antonio: Você fala isso na frente deles?
@RU-06S fim
~ O Presidente está no telhado do coreto, com outros nove. Parece uma reunião.
~ Você fala "Presidente?". Um deles olha.
<<af.antonio+3 lemb:pena>>
@RU-06N fim
~ Quando você chega, a reunião já acabou. O Presidente voltou sozinho para o milho.
<<af.antonio+1>>

@RU-07 rua | Cliente
quem: cliente_bravo
pede: vendeu
chama: Ei! É você que faz o {p}!
cliente_bravo: Comprei faz dez dias. Parou de funcionar ontem. No meio do aniversário da minha filha.
* Troco agora. Não precisa explicar. <<caixa-60 vendas:Boca_a_boca:1.05:1>>
  cliente_bravo: Assim? Sem nota?
  eu: Assim.
  ~ Ele guarda o celular. Já estava com a avaliação pronta. Uma estrela. Ele apaga.
* O que aconteceu com ele? <<vendas:Boca_a_boca:1.03:1>>
  ~ Caiu na piscina de bolinhas. Tinha refrigerante na piscina de bolinhas.
  cliente_bravo: Falando em voz alta, a culpa parece menos sua.
* Isso é com o suporte. <<vendas:Boca_a_boca:0.96:1>>
  cliente_bravo: Você é o suporte. Está escrito no site. Tem a sua foto.
penso: Bravo, mas veio falar comigo. A maioria só some.

@RU-08 rua | FERNANDO!
quem: sosia
chama: FERNANDO! É VOCÊ!
~ Uma pessoa me abraça. Eu não faço ideia de quem é.
sosia: Quinze anos, Fernando! Você não mudou nada!
* Sou eu! Quanto tempo! <<f:fernando>>
  eu: ...E você? E a família?
  sosia: Todo mundo bem! A Marta perguntou de você no velório do papagaio.
  eu: Que Deus o tenha.
  sosia: Você sempre foi sensível, Fernando.
* Eu não sou o Fernando. <<f:nao_fernando>>
  sosia: Ah. Desculpa.
  ~ A pessoa vai embora. Vira para trás duas vezes. "Tem certeza?"
penso: Espero que o Fernando seja uma pessoa legal.
@RU-08B rua | O Fernando de verdade
quem: fernando
pede: RU-08 pausa:3
chama: Então é você que anda sendo eu.
~ Ele não parece nada com você. Nada.
[[f:fernando]] fernando: Me mandaram condolências pelo papagaio. E um convite de churrasco. Eu fazia quinze anos que não falava com eles.
[[f:fernando]] fernando: Fui. Foi ótimo. Obrigado, eu acho.
[[f:nao_fernando]] fernando: Falaram que você tem a minha cara. Eu vim ver.
[[f:nao_fernando]] ~ A gente se olha.
[[f:nao_fernando]] fernando: Não, né?
[[f:nao_fernando]] eu: Não.

@RU-09 rua | O curso do milhão
quem: guru
chama: Você tem cara de quem quer FATURAR!
guru: Eu saí do zero e fiz um milhão vendendo um curso sobre como fazer um milhão.
eu: E quem fez um milhão com o curso?
guru: Eu.
* Esse curso tem nota fiscal? <<seg+3>>
  ~ Ele lembra de um compromisso.
* Eu tenho uma empresa de verdade. <<af+0>>
  guru: E ela dá dinheiro?
  eu: Às vezes.
  guru: Isso eu não posso pôr no slide.
* Quero o e-book. R$ 30. <<[caixa>=30] caixa-30 f:guru>>
  ~ São nove páginas. Em sete delas ele está encostado num carro.

@RU-10 rua | Até a areia
quem: kaique
chama: Duvido você chegar na quadra antes de mim!
kaique: Eu de skate, você do jeito que quiser. Patinete vale. Quarenta e cinco segundos.
* Valendo! <<ir:quadra:45:RU-10S:RU-10N>>
  kaique: JÁ!
* Meu joelho falou que não. <<af+1>>
  kaique: Respeito o joelho.
@RU-10S fim
~ Você chega primeiro. O Kaique caiu numa lixeira. Ele diz que foi de propósito.
<<af.kaique+3 seg+12>>
@RU-10N fim
~ O Kaique já está sentado na areia, comendo um milho. Metade do milho.
<<af.kaique+2>>

@RU-11 rua | Que música você é
quem: violeiro
chama: Me dá um assunto que eu faço uma música!
* Minha empresa. <<seg+8>>
  ~ "O {p} caiu no chão / e eu caí de amor também..."
  ~ Junta gente. Uma senhora pergunta onde compra.
* A minha mãe. <<af.mae+1>>
  ~ Ele canta uma música triste sobre lasanha. É muito boa.
* Aquele pombo. <<af.antonio+1>>
  ~ "Ele não voa, ele preside..." O Seu Antônio, de longe, tira o chapéu.

@RU-12 rua | Perdida
quem: menina
chama: Eu não estou perdida. Minha mãe que está.
menina: Ela tem um vestido amarelo e fica nervosa quando eu ganho.
eu: Ganha o quê?
menina: Esconde-esconde.
* Vamos procurar na sorveteria. <<ir:sorvete:55:RU-12S:RU-12N>>
  menina: Boa. Ela se esconde sempre em lugar óbvio.
* Eu fico com você até a sua mãe chegar. <<af+0>>
  ~ Três minutos depois chega um vestido amarelo, correndo e chorando. A menina suspira: "Achei você".
@RU-12S fim
~ A mãe está na porta da sorveteria, falando com três guardas e um sorveteiro.
~ "GANHEI", grita a menina. A mãe abraça a gente de uma vez.
<<seg+6>>
@RU-12N fim
~ A mãe achou a gente primeiro. "Assim não vale", diz a menina.

@RU-13 rua | A festa da outra marca
quem: promotor
pede: vendeu
chama: Pega um brinde! É da concorrência, mas pega!
promotor: Eu tenho que distribuir trezentos hoje. Cada um que me devolve, eles descontam.
* Eu ajudo a distribuir. <<f:promotor>>
  ~ Em dez minutos acabou. Ninguém sabe o que ganhou.
  promotor: Você é {o cara|a moça} do {p}, né? Por que você fez isso?
  eu: Porque você está no sol.
* Te troco um brinde seu por um meu. <<seg+6 f:promotor>>
  ~ Ele experimenta. Olha para os lados.
  promotor: Eu nunca falei isso, mas o seu é melhor.
* Hoje não. Estou com pressa. <<af+0>>
  promotor: Tranquilo. Faltam duzentos e noventa e nove.
penso: A concorrência também derrete debaixo do sol.
@RU-13B rua | Sem crachá
quem: promotor
pede: f:promotor pausa:3
chama: Ei! Lembra de mim?
promotor: Larguei a concorrência. Vendo milho agora. Falo de você para todo mundo que compra.
~ Ele me dá um milho. Tem manteiga até o cotovelo.
<<vendas:Boca_a_boca:1.04:1>>

@RU-14 rua | O chinelo
quem: descalco
chama: PEGA ESSE CACHORRO!
~ O Caramelo passa com um chinelo na boca. Um homem passa com o outro no pé.
descalco: É o terceiro este mês! Ele só leva o esquerdo!
* Caramelo, olha o biscoito! <<seg+4>>
  ~ Ele larga o chinelo, pega o biscoito e vai embora com os dois.
* Corre que eu vou junto! <<af+0>>
  ~ A gente dá a volta na praça. O Caramelo já estava sentado no ponto de partida.
* O cachorro tem bom gosto. <<af+0>>
  descalco: Ele tem uma COLEÇÃO.

@RU-15 rua | Uma pergunta para a televisão
quem: reporter
pede: vendeu semana>=6
chama: Uma pergunta rápida para o jornal!
reporter: Estamos perguntando para quem abriu negócio no bairro: valeu a pena?
* Vou contar uma coisa que deu errado. <<seg+20 vendas:Apareceu_na_TV:1.05:1>>
  ~ Eu conto do primeiro lote. O câmera ri. Vai ao ar inteiro.
* Posso falar do meu produto? <<seg+10 vendas:Apareceu_na_TV:1.03:1>>
  reporter: E em uma palavra?
  eu: Comprem.
* Um beijo para a minha mãe! <<seg+12 af.mae+4>>
  ~ O Zap da família não para por dois dias.

@RU-16 rua | Caiu a luz
quem: juca lia
chama: Acabou a força na rua toda!
lia: Eu tenho doze velas aromáticas e nenhum fósforo.
juca: Eu tenho um fósforo e nenhum medo.
* Vou acender as velas na calçada. <<af.lia+2 af.juca+2>>
  ~ Em vinte minutos tem cadeira na rua, um violão e alguém fritando alguma coisa. A luz volta. Ouve-se um "aaah" de decepção.
* Quantas pessoas aqui ainda usam o meu {p}? <<af.lia+1 seg+5>>
  ~ No escuro, dá para ver as luzinhas. São mais do que eu achava.
penso: Devia faltar luz mais vezes.

# ==================== CONVERSAS QUE VOCÊ PEGA NO CAMINHO ====================
@PP-01 papo praca | Conta de luz
quem: clara theo
pede: CL-01 TH-01
theo: Quem deixou a luz do banheiro acesa?
clara: O fantasma.
theo: O fantasma paga trinta por cento?
clara: O fantasma é freelancer.
@PP-02 papo torre | Só mais essa
quem: marina rafael
pede: MA-01 !f:ra_nao
marina: Você disse sim para quem agora?
rafael: Para ninguém.
marina: Rafael.
rafael: Para o canil.
@PP-03 papo torre | Diz de novo
quem: marina rafael
pede: f:ra_nao
rafael: Hoje eu falei três nãos.
marina: Um deles foi para mim.
rafael: Foi o mais gostoso.
@PP-04 papo quadra | O áudio
quem: breno duda
pede: BR-01
duda: Seu áudio tem sete minutos.
breno: Tem começo, meio e fim.
duda: Tem três fins, Breno.
@PP-05 papo bar | Cláusula
quem: nina daniel
pede: NI-04 DA-02
daniel: "Prazo razoável" não é um prazo.
nina: Você fala isso para todas?
daniel: Só para quem tem contrato de uma página.
@PP-06 papo estudio | Grampeador
quem: nina daniel
pede: NI-05 f:da_time
nina: Você esqueceu o grampeador aqui de novo.
daniel: Eu não esqueci.
nina: Ah.
@PP-07 papo padaria | Prumo
quem: rafael theo
pede: RA-04
theo: A prateleira está torta?
rafael: Está. Mas eu não vou falar nada.
theo: Quanto você cobra para falar?
rafael: Olha! Duzentos.
@PP-08 papo praca | Boleto
quem: clara nina
pede: CL-05
nina: Você pagou a internet antes do vencimento.
clara: Fala baixo. Tenho uma reputação.
@PP-09 papo galeria | Dona Neide
quem: marina ze
pede: MA-A1
ze: Ela tossiu ontem. Eu juro.
marina: Tossiu como?
ze: Com vontade de viver.
@PP-10 papo orla | Quinze minutos
quem: marina duda
pede: MA-06
duda: Você corre todo dia mesmo?
marina: Todo dia.
duda: Está fugindo de quê?
marina: De e-mail.
@PP-11 papo banca | Terça
quem: clara juca
pede: est.clara:namoro
juca: Ouvi dizer que você está namorando.
clara: Ouviu de quem?
juca: De você. Você contou para a rua inteira.
@PP-12 papo padaria | A sacola
quem: marina nina
pede: est.marina:namoro
nina: Você deixou alguém carregar a sua sacola.
marina: Só a do pão.
nina: Marina. Eu vi.
@PP-13 papo restaurante | O namorado
quem: theo clara
pede: est.theo:namoro
clara: Você falou "meu namorado" nove vezes hoje.
theo: Dez. Falei para o moço do gás.
@PP-14 papo parque | Coco
quem: rafael marina
pede: est.rafael:namoro
rafael: Você sabia que o sorvete tem coco?
marina: É sorvete de coco, Rafael.
@PP-15 papo praca | O recorte
quem: antonio bene
pede: revelado vendeu !f:luto
bene: Aquele senhor da mancha azul comprou três jornais iguais.
antonio: Um para ler, um para guardar.
bene: E o terceiro?
antonio: Para o caso de chover.
@PP-16 papo quadra | O troféu
quem: breno duda
pede: f:br_fim
duda: O troféu dorme na sua cama?
breno: Do lado. Ele tem o travesseiro dele.
@PP-17 papo coreto | Discurso
quem: breno nina
pede: est:noivado
breno: "Quando eu conheci essa pessoa, chovia."
nina: Não chovia.
breno: É emoção, Nina. Emoção chove.
@PP-18 papo banca | O tamanho do pé
quem: mae lia
pede: gravidez
mae: Vou levar esse. E esse. E o amarelo.
lia: São todos para recém-nascido.
mae: Ele vai ter muitos compromissos.
@PP-19 papo sorvete | Ex
quem: clara marina
pede: CL-03 MA-03
clara: Sua mãe te ligou no aniversário?
marina: Mandou figurinha.
clara: De quê?
marina: De um gato de chapéu. É a melhor coisa que ela já me mandou.
@PP-20 papo praca | Onde ele senta
quem: theo ro
pede: f:caixa TH-Q
ro: Um cliente quis sentar no lugar da quinta.
theo: E você?
ro: Falei que estava reservado até dois mil e oitenta.
`;
if(typeof module!=='undefined')module.exports=HistoriaRua;
