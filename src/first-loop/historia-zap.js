/* 2.61 · ROTEIRO DO ZAP: conversas da Clara, da Marina, do Theo, do Rafael, dos amigos, da família e dos grupos.
   Formato de texto corrido (igual ao dos outros roteiros). A Mãe, o Seu Nilton e os vizinhos antigos continuam em zap-historias.js.
   prio = entra na frente das outras · prazo = dias úteis · some = o que a pessoa faz se você não responder · +3d = chega três dias depois */
const HistoriaZap=String.raw`
# ==================== FAMÍLIA: O COMEÇO ====================
@Z-MAE0 mae prio
pede: !genero
mae: [foto:casa] Arrumei a gaveta de fotos. Achei você com seis anos, de astronauta. O capacete era uma panela.
mae: A vizinha viu e perguntou quem era.
* Fala que era o astronauta mais bonito da rua. <<g:m af+1>>
  mae: Falei. Ela disse que o menino tinha cara de levado.
  mae: Eu disse que ainda tem.
* Fala que era a astronauta mais bonita da rua. <<g:f af+1>>
  mae: Falei. Ela disse que a menina tinha cara de levada.
  mae: Eu disse que ainda tem.

@Z-PAI0 pai prio
pede: genero !f:demitiu
prazo: 3
pai: Recebi a sua carta de demissão.
pai: Está bem escrita. Tem uma vírgula errada.
* Qual vírgula, Tinta? <<af+2 f:demitiu>>
  pai: A do "infelizmente".
  pai: Você não parece infeliz.
  pai: Deixa o crachá na portaria. E come alguma coisa antes de ir.
* Você leu inteira? <<af+2 f:demitiu>>
  pai: Duas vezes.
  pai: Deixa o crachá na portaria. E come alguma coisa antes de ir.
* Achei que você ia gritar. <<af+1 f:demitiu>>
  pai: Eu não grito com funcionário. O Otávio grita por mim.
  pai: Deixa o crachá na portaria. E come alguma coisa antes de ir.
some: <<f:demitiu>>
  pai: Você não respondeu. Então está aceito.
  pai: Deixa o crachá na portaria.

@Z-PAI1 pai prio
pede: Z-PAI0 f:demitiu
pai: O crachá ficou comigo. A portaria perde tudo.

@Z-MAE1 mae prio
pede: Z-PAI1 pausad:1
mae: Seu pai chegou quieto hoje. Jantou em pé.
mae: Acho que ele está sentido porque você pediu demissão para ele. <<f:revelado f:reconhece>>
* Ele falou alguma coisa? <<af+2 af.pai+1>>
  mae: Falou que a firma perdeu {o melhor estagiário|a melhor estagiária} que já teve.
  mae: Falou para a panela. Mas falou.
* Ele me tratou como funcionári{o|a}. <<af+1>>
  mae: E você chamou ele de Tinta o estágio inteiro.
  mae: Vocês dois são iguais. Ninguém começa.
* Pai de todo mundo janta em pé. <<af+1>>
  mae: Não, meu amor. É só o seu.

@Z-PAI2 pai prio
pede: Z-MAE1 revelado pausad:1
pai: Sua mãe comentou que você vai abrir uma empresa.
pai: Com o dinheiro que tem?
* Com o que tenho e com o que vou conseguir. <<af+2>>
  pai: É bom fazer conta antes.
  pai: Não estou dizendo para não fazer. Só quero que você saiba onde está pisando.
* Estou com medo, pai. <<af+6>>
  pai: Que bom. Quem não tem medo não fez a conta.
  pai: Se precisar conferir a conta, eu confiro.
* Você acha que eu consigo? <<af+4>>
  pai: Acho que você precisa tentar sabendo o tamanho do risco.
  pai: Mas eu guardei o crachá. Não joguei fora. Só para constar.

@Z-MAE2 mae
pede: revelado pausad:3 lote
mae: [foto:casa] Passei aí e você não ouviu a campainha. Você está trabalhando ou morando dentro de uma loja?
mae: Tem prato na sua mesa que não é de comida.
* Está tudo organizado. <<af+1>>
  mae: Claro. Eu só não achei a organização em lugar nenhum.
* Vem ver os produtos domingo! <<af+3>>
  mae: Vou. E levo pano.

# ==================== PAI ====================
@Z-PAI3 mae
pede: vendeu revelado
mae: Seu pai comprou um.
mae: Disse que precisava ver de perto. Mandou foto para o grupo dos amigos.
* Ele falou alguma coisa? <<af+1 af.pai+3>>
  mae: Que a caixa podia ser melhor. É o jeito dele.
* Ele podia ter falado comigo. <<af+2>>
  mae: Podia. Eu também queria que fosse diferente.
  mae: Só não confunde o jeito dele com falta de amor.

@Z-PAI4 pai
pede: Z-PAI3 pausad:2
pai: O produto é bom. A caixa amassa fácil.
* Obrigad{o|a}, pai. <<af+5>>
  pai: Vou comprar outro para o seu tio.
* Você amassou para testar? <<af+4>>
  pai: ...
  pai: Precisava saber.
* A caixa está ótima. <<af+0>>
  pai: Deixei cair da altura da mesa. Uma vez só.

@Z-PAI5 pai
pede: Z-PAI4 semana>=5 pausad:5
pai: Vi uma empresa vendendo uma coisa parecida com a sua. Mais barata.
* Você acompanha isso? <<af+3>>
  pai: Apareceu na internet.
  +2d
  pai: Baixaram de novo. Só estou dizendo.
* Você está preocupado comigo? <<af+6>>
  pai: Estou falando do concorrente. Não muda de assunto.
  pai: Estou.
* Obrigad{o|a} por avisar. <<af+4>>
  pai: Presta atenção no prazo deles também. Quem vende barato atrasa.

@Z-PAI6 pai
pede: revelado escritorio pausad:4 !f:luto
pai: Passei em frente ao seu escritório. A lâmpada da entrada está queimada.
* Você podia ter subido! <<af+3>>
  pai: Estava de passagem.
  +2d
  pai: A lâmpada eu troquei.
* Vou trocar. <<af+1>>
  pai: Já troquei.

@Z-PAI7 pai
pede: BR-01 revelado af>=12 !f:luto !FA-04
prazo: 2
pai: Sua mãe falou que você joga vôlei no sábado.
pai: Eu jogava. Faz tempo.
* Vem jogar sábado! <<af+3 comb:5:FA-04:vôlei_com_o_seu_pai:bola>>
  pai: Não prometo jogar muito.
  pai: Vou ver.
* A quadra está lá, se quiser aparecer. <<af+2 f:pai_talvez>>
  pai: Vou ver.
some: <<f:pai_talvez>>
  pai: Era só curiosidade.

@Z-PAI7B pai
pede: f:pai_talvez !FA-04 pausad:8 !f:luto
prazo: 2
pai: Achei meu tênis de vôlei. Está com a sola solta. Colei.
* Então sábado você vai. <<af+4 comb:5:FA-04:vôlei_com_o_seu_pai:bola>>
  pai: A cola seca na sexta.
* Que bom, pai. Guarda ele. <<af+1>>
  pai: Vou guardar perto da porta.
some: <<af+0>>
  pai: Deixei perto da porta.

@Z-PAI7C pai
pede: f:fa4_faltou !FA-04 !f:luto pausad:3
prazo: 2
pai: Fui na quadra sábado. Você deve ter tido trabalho.
* Desculpa, pai. Sábado eu vou. <<af+3 comb:5:FA-04:vôlei_com_o_seu_pai:bola>>
  pai: Não precisa pedir desculpa. Eu fiquei vendo o mar.
* Tive. Muito. <<af-2>>
  pai: Eu sei como é.
some: <<af-1>>
  pai: O tênis está perto da porta.

@Z-PAI8 pai
pede: f:gravidez !f:luto
pai: Sua mãe me contou.
pai: Eu já sabia. Ela contou para a vizinha primeiro e a parede é fina.
* Você vai ser avô, pai. <<af+5>>
  pai: Vou.
  pai: Medi a janela do quarto. Não tem trava. Vou aí pôr.
* Ficou feliz? <<af+5>>
  pai: Fiquei.
  pai: Comprei uma trava para a janela.

@Z-LUTO mae prio
pede: FA-06 pausad:4 !f:luto
mae: Meu amor.
mae: Vem para casa.
mae: É o seu pai. <<f:luto>>

@Z-MAE3 mae
pede: f:mae_pinta
mae: [foto:mesa] Fiz a mesa da cozinha. Está torta.
* Está linda. <<af+2>>
  mae: Está torta. Mas eu gostei de fazer torta.
* A mesa é torta mesmo, mãe. <<af+3>>
  mae: É VERDADE. Então está ótima.

@Z-MAE4 mae
pede: par revelado
mae: A vizinha viu você na praça de mão dada.
mae: Eu não perguntei nada. Só estou avisando que eu sei.
* O nome é {par}. <<af+4>>
  mae: Come de tudo?
* Mãe. <<af+2>>
  mae: Eu não perguntei NADA.
  mae: Traz no domingo.

# ==================== CLARA ====================
@Z-CL1 clara
pede: CL-01
clara: [foto:rua] Olha quem estava dormindo atrás do carrinho de pipoca.
* O Seu Bené sabe que virou arte? <<af+2>>
  clara: Pediu uma cópia. E cinco por cento.
* Ele parece feliz. <<af+2>>
  clara: Ele falou que sonhou com milho.

@Z-CL2 clara
pede: CL-02
clara: Pergunta séria. Se eu abrir um envelope do banco e for ruim, eu posso fechar de novo?
* Pode. Mas anota o valor antes. <<af+3>>
  clara: Era propaganda.
  clara: Eu suei por uma propaganda.
* Não. Agora ele te viu. <<af+3>>
  clara: PARA.

@Z-CL3 clara
pede: CL-03 f:cl_empresta pausad:5
clara: O cliente pagou. Olha a sua conta.
clara: Com data e tudo. Viu? Eu sou uma pessoa séria. <<caixa+150>>

@Z-CL4 clara prio
pede: CL-03 CL-A2 NI-01 !CL-04 !f:cl_faltou !f:cl_avisou diautil<=2
prazo: 2
clara: Aconteceu. Me deram a parede da galeria. Uma parede INTEIRA.
clara: [local:gallery:Galeria do Bairro] Abre sábado. Você vem? Me fala até {dia}, que eu tenho que contar biscoito.
* Vou! Guarda biscoito. <<af+2 comb:5:CL-04:exposição_da_Clara:estrela>>
  clara: Vou guardar dois. Um é meu.
* Sábado não consigo. <<af+0 f:cl_avisou>>
  clara: Tá. Obrigada por falar.
some: <<f:cl_avisou af-1>>
  clara: Contei biscoito sem você. Sobrou.

@Z-CL5 clara
pede: CL-05
clara: Primeiro salário fixo da minha vida. Fiquei olhando o extrato igual quadro.
* Compra uma coisa inútil. <<af+3>>
  clara: Comprei uma lata de tinta dourada. Não tenho o que pintar.
  +3d
  clara: Pintei o interruptor. O Theo está sem falar comigo.
* Guarda um pouco. <<af+2>>
  clara: Já guardei. Numa caixa de sapato NOVA.

@Z-CL6 clara
pede: est.clara:namoro CL-N2 !CL-N3 pausad:2
clara: [foto:rua] Cidade 3 de 12. Aqui tem um bar chamado Bar.
* Estou com saudade. <<af+4>>
  clara: Eu também. Vi um chafariz e quis perguntar quanto custou.
* E o que você pediu no Bar? <<af+3>>
  clara: Um copo. Veio cheio de uma coisa. Não perguntei.

@Z-CL7 clara
pede: CL-F
clara: Revelei a foto que você tirou de mim.
clara: Está fora de foco e eu estou de boca aberta.
clara: É a única que eu tenho. Pendurei.

# ==================== MARINA ====================
@Z-MA1 marina
pede: MA-01
prazo: 2
marina: Café quinta, às sete da manhã? Preciso de uma opinião de fora. Confirma até {dia}, por favor.
* Confirmado. <<af+3>>
  marina: Bloqueei. Trinta minutos. Com cinco de tolerância.
* Quinta aperta. Te aviso? <<af+1>>
  marina: "Te aviso" é um não com educação. Tudo bem. Semana que vem.
some: <<af-1>>
  marina: Tomei o café. Tomei o seu também. Não dormi.

@Z-MA2 marina
pede: MA-02
marina: Te mandei um convite de calendário chamado "conversar sobre nada".
* Tem pauta? <<af+3>>
  marina: Eu escrevi três vezes e apaguei.
* Aceitei. <<af+3>>
  marina: Agora eu estou nervosa. Isso é ridículo.

@Z-MA3 marina
pede: MA-03 pausad:4
marina: Minha mãe pediu a planilha do casamento do meu irmão. Uma prima vai casar.
* Cobra. <<af+3>>
  marina: Mandei com marca d'água. É o meu jeito de gritar.
* Você quer mandar? <<af+5>>
  marina: Ninguém me perguntou isso ainda. Nem eu.
  +2d
  marina: Não mandei. Falei que estava ocupada. Eu estava, sim. Estava deitada.

@Z-MA4 marina
pede: MA-A1
marina: [foto:fabrica] A Dona Neide ganhou uma vela nova.
marina: De ignição. O Zé acendeu uma normal também. Por garantia.

@Z-MA5 marina
pede: MA-04
marina: Estou doente. Estou avisando. Olha eu avisando.
* Estou levando sopa. <<af+5>>
  marina: Eu ia dizer que não precisa. Apaguei. Pode trazer.
* Orgulho de você. <<af+3>>
  marina: É só uma gripe.
  marina: Mas obrigada. Foi difícil de digitar.

@Z-MA6 marina
pede: MA-F
marina: Dei quatro voltas na praça com a Dona Neide.
marina: Eu ia dar uma. Não consegui parar de ir.

@Z-MA7 marina
pede: est.marina:namoro MA-N2 pausad:4
marina: Minha mãe perguntou se você gosta de doce de leite.
* Fala que eu amo. <<af+4>>
  marina: Chegaram seis potes. Pelo correio. Com o seu nome.
* O que você respondeu? <<af+4>>
  marina: Que você é minha namorada e que gosta.
  marina: Ela mandou um joinha. Eu fiquei olhando o joinha uma hora.

# ==================== THEO ====================
@Z-TH1 theo
pede: TH-01
theo: Sobrou bolinho de feijão. O Rô não pode saber que sobrou.
* Eu não sei de nada. Passo aí. <<af+3>>
  theo: Porta dos fundos. Bate duas vezes.
* Dá para a Clara. <<af+2>>
  theo: Ela já comeu onze. Está fotografando o décimo segundo.

@Z-TH2 theo
pede: TH-02
theo: Fui ver um curso de gestão. O professor falou "sangrar o caixa" e eu fiquei tonto.
* Quer que eu explique com comida? <<af+4>>
  theo: Quero.
  theo: ...Então lucro é a sobra que ninguém comeu? AGORA EU ENTENDI.
* Continua indo. <<af+2>>
  theo: Vou. Levei um lanche. Fiquei popular.

@Z-TH3 theo
pede: f:th_tinta pausad:3
theo: O senhor da quinta veio. Deixou metade do pão.
theo: Será que eu fiz alguma coisa?
* Às vezes ele só estava sem fome. <<af+2>>
  theo: Guardei o pão. Vai que ele volta.
* [[revelado]] Era o dia em que eu fechei o meu mês no vermelho. <<af+3 af.pai+2>>
  theo: O que uma coisa tem a ver com a outra?
  theo: Você conhece ele?

@Z-TH4 theo
pede: TH-03
theo: Estou avisando que hoje eu estou triste. Sem motivo. Não precisa fazer nada.
* Obrigad{o|a} por avisar. Estou aqui. <<af+5>>
  theo: Só de escrever já melhorou uns vinte por cento.
* Quer companhia ou silêncio? <<af+5>>
  theo: Silêncio com companhia. Existe isso?
  theo: Existe. A Clara está aqui desenhando a geladeira.

@Z-TH5 theo prio
pede: TH-05 CL-01 RA-04 f:th_numeros !TH-06 !f:th_faltou !f:th_avisou diautil<=2
prazo: 2
theo: Marquei a inauguração. Sábado. Já avisei o gás, a minha mãe e o cano.
theo: Vou guardar uma cadeira. Você vem? Preciso saber até {dia}.
* Vou. Pode pôr meu nome na cadeira. <<af+3 comb:5:TH-06:inauguração_do_Cida:garfo>>
  theo: Já escrevi. A lápis. Agora vou passar caneta.
* Não vou conseguir no sábado. <<f:th_avisou>>
  theo: Puxa. Fiquei triste. Olha eu falando.
  theo: Mas obrigado por avisar.
some: <<f:th_avisou af-2>>
  theo: Tirei a cadeira. Sentou o fiscal.

@Z-TH6 theo
pede: f:cida
theo: Trinta e quatro pratos. EXATOS. Hoje eu paguei a conta com comida.
* Eu falei! <<af+3>>
  theo: Foi o papel de pão que falou. Está emoldurado.
* E amanhã? <<af+2>>
  theo: Amanhã eu quero trinta e cinco. Estou perdido.

@Z-TH7 theo
pede: est.theo:namoro TH-N3
theo: Minha mãe te adicionou. Ela manda bom dia com flor.
* Já recebi três. <<af+3>>
  theo: Três é pouco. Ela está te estudando.

# ==================== RAFAEL ====================
@Z-RA1 rafael
pede: RA-01
rafael: Você viu a minha trena? Já procurei na igreja, no canil e na geladeira.
* Na geladeira? <<af+3>>
  rafael: Achei a chave de casa lá na semana passada.
* Compra outra. <<af+1>>
  rafael: É a quinta. Elas estão indo para algum lugar.

@Z-RA2 rafael
pede: RA-02
prazo: 1
rafael: Me ajuda. A dona do 402 pediu uma piscina. Na cobertura. Eu já digitei "claro". Apago?
* APAGA. <<af+4>>
  rafael: Apaguei. Escrevi "vou ver". Isso conta?
* Pergunta quanto ela paga. <<af+3>>
  rafael: Ela mandou um áudio rindo.
some: <<af+0>>
  rafael: Eu mandei o "claro".

@Z-RA3 rafael
pede: RA-A1
rafael: [foto:rua] A Malu fez um projeto. É uma casa com catorze portas e nenhuma parede.
* Aprovado. <<af+3>>
  rafael: Ela pediu a sua assinatura. E o seu carimbo.
* E se chover? <<af+3>>
  rafael: Ela falou que aí fecha as portas.

@Z-RA4 rafael
pede: f:ra_porta|f:ra_porta2 pausad:3
rafael: Tomei banho de porta fechada. Cantei.

@Z-RA5 rafael
pede: RA-05
rafael: Hoje me pediram um favor e eu falei "me manda por e-mail".
rafael: A Marina bateu palma sozinha no escritório.
* E o e-mail chegou? <<af+4>>
  rafael: Não. NINGUÉM MANDA. Era só isso esse tempo todo?

@Z-RA6 rafael
pede: RA-F
rafael: [foto:casa] Meu pai rebocou o fundo. Levou um sábado.
rafael: Ele pôs a janela da pia no lugar antes de tudo. Minha mãe lava louça que já está limpa.

@Z-RA7 rafael
pede: est.rafael:namoro RA-N2 pausad:3
rafael: O rejunte continua pela metade. Mandei foto para a minha terapeuta.
* E ela? <<af+4>>
  rafael: Pediu para enquadrar.

# ==================== AMIGOS ====================
@Z-DA1 daniel prio
pede: Z-PAI0 f:demitiu
daniel: Você pediu demissão mesmo?
daniel: Sem outro emprego?
* Tenho uma ideia. <<af+3>>
  daniel: Isso não é um emprego.
  daniel: Você é oficialmente a pessoa mais irresponsável que eu conheço. Parabéns.
* Estou com medo. <<af+5>>
  daniel: Eu estaria embaixo da mesa. Então você está indo bem.
* Eu não aguentava mais. <<af+3>>
  daniel: Eu entendo. Só não sei se eu conseguiria fazer o mesmo.

@Z-DA2 daniel
pede: f:demitiu semana>=2 !DA-04B
daniel: Relatório da Atlas: trocaram a sua mesa de lugar. O Otávio chama de "espaço de memória".
* Tem vela? <<af+3>>
  daniel: Tem um cacto. Ele deu o seu nome para o cacto.

@Z-DA3 daniel
pede: DA-04B pausad:4
daniel: Mudei a ordem das prateleiras. Agora dá para achar as coisas.
daniel: Achei três trenas. De quem são?
* Do Rafael. <<af+3 af.rafael+2>>
  daniel: Ele tem que assinar para retirar.

@Z-BR1 breno
pede: BR-02
breno: Ideia número oito: bola que apita quando cai fora.
* E quem apita que a bola quebrou? <<af+3>>
  breno: Ideia número nove.
* E o torneio? <<af+4>>
  breno: ...Você é muito chat{o|a} e muito cert{o|a}.

@Z-BR2 breno prio
pede: BR-04 RA-01 !BR-05 !f:br_faltou !f:br_avisou diautil<=2 pausad:3
prazo: 2
breno: SÁBADO. Está marcado. Está impresso. Não dá mais para eu desistir porque a Nina cobrou o cartaz.
breno: Você vem? Fecho a tabela {dia}.
* Vou jogar! <<af+3 comb:5:BR-05:Torneio_do_Breno:bola>>
  breno: Te pus no meu time. Desculpa ou de nada.
* Não consigo no sábado. <<f:br_avisou f:br_faltou>>
  breno: Poxa. Vou narrar tudo depois. Você vai se arrepender em dobro.
some: <<f:br_avisou f:br_faltou af-2>>
  breno: Te pus na reserva. Do lado do cone.

@Z-NI1 nina
pede: NI-02
nina: Vi a sua embalagem nova na farmácia do bairro. Do lado do remédio para gado.
* Você falou isso de propósito. <<af+3>>
  nina: Eu mudei ela de prateleira. De nada.

@Z-NI2 nina
pede: NI-04
nina: O Sérgio aprovou. A PRIMEIRA VERSÃO.
nina: E pagou as seis extras.
* E o Daniel? <<af+4>>
  nina: O que tem o Daniel?
  nina: Por quê? Ele falou alguma coisa?
* Comemora! <<af+2>>
  nina: Comprei um queijo. Dos que ficam trancados.

# ==================== GRUPO: VÔLEI DE SÁBADO ====================
@G-V1 g_volei prio
pede: BR-01
breno: Gente, {ele joga|ela joga} mal mas {ele tem|ela tem} humildade. Bem-vind{o|a}!
duda: Regra 1: sem áudio de mais de um minuto.
breno: [Áudio de 4 minutos]
duda: Breno.
@G-V2 g_volei
pede: G-V1
juca: Alguém achou meu boné na areia?
duda: Qual?
juca: O azul.
breno: Estou usando.
@G-V3 g_volei
pede: f:torneio
breno: Reunião do torneio às 20h.
duda: Onde?
breno: Aqui. É esta. Já começou.
duda: E qual é a pauta?
breno: Alguém sabe o que é pauta?
* É o que falta fazer. <<af.breno+2>>
  breno: Ah. Então é tudo.
* Pergunta para a Marina. <<af.breno+1 af.marina+1>>
  duda: BOA.
@G-V4 g_volei
pede: f:torneio_marina
marina: Bom dia. Criei uma folha. Uma. Quem é responsável pela água?
breno: Eu.
marina: E pela rede?
breno: Eu.
marina: E pela chave do depósito?
duda: NÃO.
@G-V5 g_volei
pede: BR-05
clara: [foto:rua] Escolhi 40 fotos. Em 31 o Breno está gritando.
rafael: A arquibancada aguentou. Vou dormir.
breno: Eu li a inscrição de novo. Tem o meu nome mesmo.
duda: A gente sabe, primo.
* Manda a do troféu. <<af.breno+2>>
  breno: Essa é a minha foto de perfil. E a de fundo.
@G-V6 g_volei
pede: FA-04
breno: QUEM É AQUELE SENHOR DO SAQUE?
duda: Ele vem sábado?
juca: Ele me ensinou a amarrar o tênis para não soltar na areia. Tenho 28 anos.
* É meu pai. <<af.pai+2 af.breno+1>>
  breno: O TIO TINTA? Contratado.

# ==================== GRUPO: MESA DO FUNDO ====================
@G-B1 g_bar prio
pede: NI-01 TH-01
ro: Criei o grupo para avisar o prato do dia.
nina: O prato do dia é o que o Theo quiser.
theo: Hoje é feijão.
ro: Era para ser peixe.
theo: Hoje é feijão.
@G-B2 g_bar
pede: G-B1
nina: Alguém pediu "um suco surpresa". O que eu faço?
juca: Põe pimenta.
ro: NÃO põe pimenta.
nina: Pus.
nina: A pessoa pediu outro.
@G-B3 g_bar
pede: G-B1 TH-A1
theo: Votação. O arroz está bom?
ro: Está.
nina: Está.
clara: Está ótimo.
juca: Está.
theo: Então por que ele fala que dá para melhorar?
* Porque ele quer voltar na quinta. <<af.theo+3>>
  theo: ...Eu nunca tinha pensado nisso.
* Põe alho. <<af.theo+1>>
  theo: SAI DO GRUPO.
@G-B4 g_bar
pede: f:cida
ro: Contratei um cozinheiro novo.
theo: E aí?
ro: O arroz dá para melhorar.
@G-B5 g_bar
pede: NI-05
nina: Aviso: sábado é meu último turno.
ro: Não aceito.
nina: Rô, você assinou.
ro: Assinei chorando. Não vale.
clara: Eu fotografei. Vale.

# ==================== GRUPO: OBRA DO CIDA ====================
@G-O1 g_obra prio
pede: f:obra_theo
rafael: Criei o grupo da obra. Só assunto de obra.
clara: Que cor é a parede?
rafael: Isso é obra. Pode.
clara: E posso levar pizza?
rafael: Isso também é obra.
@G-O2 g_obra
pede: G-O1 pausad:4
theo: Tem água saindo de onde não tem cano.
rafael: Fica calmo.
rafael: Está saindo muito?
theo: Tem um peixinho.
clara: O PEIXINHO É MEU. Eu deixei o balde aí.
@G-O3 g_obra
pede: RA-04
rafael: Recebi. Pela primeira vez um cliente pagou antes de eu pedir desculpa.
theo: E faltava oitocentos.
marina: Quem me pôs neste grupo?
rafael: Eu. Queria que você visse.
marina: Vi. Imprimi.

# ==================== GRUPO: FAMÍLIA ====================
@G-F1 g_fam prio
pede: revelado pausad:2
mae: Criei o grupo da família!
mae: 🌻🌻🌻
pai: Ok.
mae: Ele está sorrindo.
@G-F2 g_fam
pede: G-F1 !f:luto
mae: Quem mexeu no meu fogão?
pai: Estava com um parafuso solto.
mae: Agora não acende.
pai: Mas está firme.
@G-F3 g_fam
pede: G-F1 vendeu !f:luto pausad:5
mae: A tia Lena quer comprar cinco!
pai: Seis. Eu falei com ela.
mae: Você ligou para a sua irmã? Você não liga nem para mim.
pai: Era assunto de trabalho.
* Obrigad{o|a}, pai. <<af.pai+3>>
  pai: Ela ia comprar de qualquer jeito.
@G-F4 g_fam
pede: G-F1 MO-T !f:luto
mae: [foto:mesa] Terminei mais um!
pai: Bonito. A moldura podia ser melhor.
mae: Ele já está fazendo outra moldura. Está serrando desde as seis.
@G-F5 g_fam
pede: f:gravidez !f:luto
mae: Tricotei um sapatinho!
pai: São três.
mae: Eu perdi a conta.
pai: Se tiver três pés, já está pronto.
@G-F6 g_fam
pede: f:nome
mae: [foto:casa] {bebe} dormiu a noite toda aqui.
mae: Com a mão fechada. Igualzinho.
{par}: Trocamos a foto do grupo. Pode?
mae: Pode. Eu chorei e pode.
`;
if(typeof module!=='undefined')module.exports=HistoriaZap;
