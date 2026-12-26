/* 2.61 · ROTEIRO: Clara, Marina, Theo e Rafael. Só tem história aqui. As regras ficam em historia.js, que também explica o formato.
   Regra da casa: ninguém dá em cima de você. Só uma opção com ♥ é romântica, e só você pode escolher.
   Teste de cada cena: se tirar o romance, ela ainda é uma boa cena de amizade? */
const HistoriaAmores=String.raw`
# ==================== CLARA ====================
@CL-01 clara praca 10-17 | A foto de surpresa
chama: Não se mexe!
clara: Você estava olhando para o chafariz ou tentando descobrir quanto custou?
eu: As duas coisas.
clara: Nem no sábado você desliga?
eu: Estou tentando melhorar.
clara: Então olha para cá. Sem pensar em nada.
* Tá bom. Olhando para cá. <<af+5 f:cl_foto>>
  ~ Clique.
  clara: Pronto. Ficou com cara de gente.
  eu: E antes eu tinha cara de quê?
  clara: De planilha.
* Posso ver a câmera primeiro? <<af+4>>
  clara: Era da minha avó. Ela fotografava casamento e saía antes do bolo.
  eu: Por quê?
  clara: Dizia que gente feliz não fica parada. Eu fotografo o contrário. Gente parada.
* Não gosto muito de foto minha. <<af+2 f:cl_semfoto>>
  clara: Tranquilo. Eu pergunto antes, quase sempre.
  clara: Hoje eu esqueci. Desculpa.
=
clara: Sou a Clara. Faço foto e desenho, e às vezes me pagam.
clara: Divido apartamento com o Theo, que cozinha no Bar da Praça. Se sentir cheiro de alho na rua, é ele.
[[f:cl_foto]] penso: Cara de planilha. Eu nem sabia que planilha tinha cara.
[[!f:cl_foto]] penso: Ela fotografa gente parada. Eu não lembro quando foi que eu parei.

@CL-02 clara coreto 10-17 | Um dia sem plano
pede: CL-01 pausa:1
chama: Ei! Escolhe: esquerda ou direita?
clara: Escolhe um lado. Sem olhar mapa, sem ver nota de ninguém.
eu: Isso parece um teste.
clara: É um passeio. Você vê teste em tudo.
* Desliguei o celular. Vamos. <<af+8 eq+3 f:cl_passeio>>
  ~ A gente vira três esquinas ao acaso e para numa casa com quarenta e dois vasos no muro.
  clara: Olha. Ninguém marcou este lugar no mapa.
  eu: Alguém devia.
  clara: Não. Deixa ser só nosso e da dona dos vasos.
* Vamos. Só vou levar o celular na mão. <<af+1 eq-2>>
  ~ O celular vibra na primeira esquina. E na segunda.
  clara: Atende. Pode ser importante.
  eu: Era um cupom de farmácia.
  clara: Então era urgente.
* Hoje não dá. Outro dia? <<af+1>>
  clara: Outro dia. Mas escolhe o lado agora, para eu ir pensando.
  eu: Direita.
  clara: Todo mundo fala direita.
=
clara: Eu gosto de ver você trabalhando. Você fica com a língua para fora.
eu: Fico nada.
clara: Tenho prova.
penso: Faz anos que eu não ando sem saber para onde.

@CL-A1 clara bar 15-22 | A caixa de sapato
quem: clara theo
pede: CL-02 TH-01 pausa:1
chama: Socorro. Você entende de número, né?
~ Em cima da mesa tem uma caixa de sapato. Dentro, uns trinta boletos.
theo: Eu falei para ela não abrir isso perto de comida.
clara: Eu não abro perto de nada. Esse é o problema.
theo: A luz do nosso apartamento caiu na terça. Ela disse que era o poste.
clara: Podia ser o poste!
* Três montes: hoje, este mês e lixo. Eu separo com você. <<af+7 af.theo+2 f:cl_montes>>
  clara: O monte do lixo é o maior.
  eu: Metade é propaganda. Você estava com medo de um panfleto de pizza.
  clara: Era um panfleto muito sério.
* Eu tenho uma igual. Só que a minha é uma gaveta. <<af+6 f:cl_gaveta>>
  clara: Jura? Você sempre parece saber o que está fazendo.
  eu: É a gaveta fechada que ajuda.
* Deixa que eu pago tudo e a gente resolve. <<af-3 f:cl_pagou>>
  clara: Não. Obrigada, mas não.
  theo: Ela devolveu o dinheiro que a mãe dela mandou no Natal.
  clara: Theo.
=
clara: Lá em casa a gente mudou seis vezes. Minha mãe tinha um salão, e toda vez que o salão apertava, a gente encaixotava tudo.
clara: Até hoje, quando chega envelope, eu procuro caixa.
theo: Come alguma coisa, vai. Conta paga dói menos de barriga cheia.
penso: Vou abrir a minha gaveta quando chegar em casa. Amanhã. Hoje não.

@CL-03 clara praca 10-18 | A conta do mês
pede: CL-A1 pausa:1
~ A Clara está no banco com o celular virado para baixo.
clara: O cliente atrasou de novo. Eu tinha montado o mês inteiro em cima desse dinheiro.
eu: Quanto falta?
clara: Viu? Você foi direto na conta.
* Do que você precisa agora? <<af+8>>
  clara: Que você fique aqui enquanto eu escrevo a cobrança. Sem ditar.
  ~ Ela escreve, apaga, escreve. Leva vinte minutos. Fica com duas linhas.
  clara: Mandei. Minha mão está suando.
  eu: Ficou boa.
  clara: Você nem leu.
  eu: Você sorriu quando apertou enviar.
* Eu te empresto. Com data para voltar. <<af+4 caixa-150 f:cl_empresta>>
  clara: Com data?
  eu: Com data. E sem desconto de amizade.
  clara: Assim eu aceito. Escreve aí, dia e tudo.
* Vou mandar um pix sem falar nada. <<af-6 f:cl_pix>>
  ~ O celular dela apita na hora.
  clara: O que é isso?
  eu: Uma ajuda.
  clara: Eu te contei uma coisa. Não te pedi uma coisa.
  ~ Ela devolve antes de você achar resposta.
=
clara: Eu não vou fingir que dinheiro não importa. Importa. Só não quero que seja a resposta para tudo.
penso: Eu resolvo problema rápido demais. Às vezes a pessoa só quer companhia.

@CL-A2 clara galeria 11-19 | A câmera da avó
quem: clara ze
pede: CL-03 pausa:1
chama: Zé, fala que ela não morreu.
ze: Morreu, não. Tá dormindo pesado.
clara: Caiu do banco da praça. Um metro e meio de altura. Eu vi em câmera lenta.
ze: A mola do obturador soltou. Peça dessa não se fabrica desde que eu tinha cabelo.
* Sobrou uma mola do meu protótipo. Serve? <<af+7 af.ze+1 f:cl_mola>>
  ze: Dá aqui. Hum. Se eu limar a ponta...
  ~ Vinte minutos. Um clique seco.
  clara: Faz de novo.
  ~ Clique.
  clara: Ela está com o seu barulho agora.
* Eu também guardo uma coisa quebrada. <<af+6>>
  eu: Tenho uma caneta que não escreve desde a escola. Meu pai consertou três vezes. Continuou não escrevendo.
  clara: E você guarda?
  eu: Guardo. Ele achou que tinha dado certo.
  ze: Isso é a coisa mais triste que eu ouvi hoje, e eu trabalho com liquidificador.
* E se você comprasse uma câmera nova? <<af-1>>
  ze: Ih.
  clara: Eu sei que existe câmera nova.
  eu: Só pensei que seria mais prático.
  clara: Seria. Avó nova também seria.
=
clara: Ela fotografava os outros e nunca aparecia. Eu não tenho nenhuma foto dela. Só as que ela tirou.
ze: Então você tem tudo que ela viu.
penso: O Zé consertou de graça de novo. Preciso mandar cliente para ele.

@CL-04 clara galeria 11-21 comb | Gente Parada
quem: clara theo nina
~ Vinte e três fotos na parede da galeria. O nome da exposição é "Gente Parada".
clara: Você veio.
eu: Eu falei que vinha.
clara: As pessoas falam. Eu nem contei com isso. Contei um pouco.
theo: Contou muito. Ela perguntou a hora doze vezes.
nina: Quinze. Eu estava na porta.
* Quero ver uma por uma, sem pressa. <<af+8 eq+4 f:cl_presente>>
  ~ O Seu Bené dormindo atrás do carrinho. A Duda amarrando o tênis. Um senhor de camisa social, com uma mancha azul no bolso, lendo jornal em pé.
  [[f:reconhece]] eu: Esse aqui. Quando foi?
  [[f:reconhece]] clara: Terça, na banca. Não sei quem é. Ele lia a mesma página fazia um tempão.
  [[f:reconhece]] ~ Era a página em que saiu a minha empresa.
  [[!f:reconhece]] clara: Gosto desse. Ele lia a mesma página fazia um tempão.
* Cadê a minha? <<af+6 eq+3 f:cl_presente>>
  [[f:cl_foto]] ~ É a última da parede. Eu ao lado do chafariz, com cara de gente.
  [[f:cl_foto]] clara: Coloquei perto da saída. Para você não querer ir embora antes.
  [[!f:cl_foto]] clara: A sua não tem. Você não quis, lembra? Deixei o prego.
  [[!f:cl_foto]] ~ Tem mesmo um prego vazio na parede, com uma etiqueta: "pediu para não".
* Quantas você já vendeu? <<af+2 eq+1 f:cl_presente>>
  clara: Duas. E uma foi para o Theo, então uma.
  theo: Eu paguei. Em lasanha.
=
nina: Vem, tem suco morno e biscoito quebrado. É arte.
<<af.theo+2 af.nina+2 lemb:foto_exposicao>>
penso: Eu quase fiquei no escritório hoje. Ia perder isso.

@CL-04F clara praca 10-19 | Eu procurei você na entrada
pede: f:cl_faltou !f:cl_presente
~ A Clara está guardando a câmera quando você chega.
clara: Eu procurei você na entrada.
eu: O trabalho atrasou. Eu tentei sair.
clara: Eu sei. E sei que não foi por mal.
clara: Mas eu já tive um pai que não era por mal. Eu não quero passar a vida entendendo por que alguém não conseguiu aparecer.
* Você tem razão. Eu falei que ia e não fui. <<af+8 f:cl_presente f:cl_reparou eq+2>>
  clara: Só isso?
  eu: O resto é desculpa minha para mim.
  clara: Tá. A exposição fica até o fim do mês. Eu te mostro a do canto, que é a boa.
* Era uma entrega importante. Eu não tinha como sair. <<af-7 f:cl_magoa>>
  clara: Eu sei que era. Sempre vai ser.
  clara: É isso que me preocupa.
* Deixa eu compensar. Te levo num jantar caro. <<af-3 f:cl_magoa>>
  clara: Eu não estou cobrando. Se eu estivesse, já tinha mandado o boleto.
penso: Eu falei que ia. Era só ter ido.

@CL-04G clara coreto 10-19 | A foto do canto
pede: f:cl_magoa pausa:2 !f:cl_reparou
clara: Oi. A exposição acabou. Desmontei ontem.
eu: Eu sei. Fui lá na quinta, no almoço. Você não estava.
clara: Você foi?
eu: Fiquei uns dez minutos na do canto.
* A mulher segurando a porta do ônibus. Ela não estava entrando nem saindo. <<af+9 f:cl_presente f:cl_reparou>>
  clara: Ela esperou o filho amarrar o sapato. O motorista reclamou e ela nem olhou.
  eu: Achei bonito ela não ter pressa.
  clara: Você achou bonito não ter pressa. Vou anotar a data.
* Fui mais para ficar em paz com você. <<af+3 f:cl_presente f:cl_reparou>>
  clara: Pelo menos você é sincer{o|a}.
  clara: Tudo bem. Começa assim mesmo.
penso: Dez minutos na frente de uma foto. Eu não paro dez minutos nem para almoçar.

@CL-04H clara praca 10-19 | O prego
pede: f:cl_avisou !f:cl_presente !f:cl_faltou
clara: Você avisou que não ia. Eu gostei disso, sabia?
eu: De eu não ir?
clara: De avisar. Quase ninguém avisa. Quase todo mundo fala "vou ver".
* Me mostra as fotos agora? <<af+7 f:cl_presente eq+2>>
  ~ Ela tira um envelope da mochila. Vinte e três fotos, uma por uma, em cima do banco da praça.
  clara: Sessão particular. A entrada é um sorvete.
* Como foi a noite? <<af+4 f:cl_presente>>
  clara: Foi gente. Vendi duas. Uma para o Theo, então uma.
=
clara: Deixei um prego vazio na parede. Para quem não foi. Ficou meio bonito.
<<af.theo+1>>
penso: Um prego vazio com o meu pedido escrito. Ela levou a sério.

@CL-05 clara estudio 10-18 | Metade da semana
quem: clara nina
pede: CL-A2 NI-04 f:cl_presente pausa:1
nina: Fala para ela que contrato não morde.
clara: Morde devagar.
eu: Que contrato?
nina: Três dias por semana comigo. Fixo. Os outros dois são dela, para fotografar poste, pombo, o que quiser.
clara: E se eu gostar do dinheiro e parar de fotografar pombo?
* Se você aceitar, o que você perde? <<af+7 f:cl_contrato>>
  clara: Nada. Eu fiz a lista ontem. Ficou em branco e eu fiquei com raiva da lista.
  nina: Eu guardei a lista. Vou enquadrar.
* Lembra da caixa de sapato? <<af+6 f:cl_contrato>>
  clara: Golpe baixo.
  eu: A caixa está vazia faz um mês. Você que me contou.
  clara: Eu sinto falta do medo, sabia? Ele me acordava cedo.
* Para mim, liberdade é não ter chefe. <<af-1 f:cl_contrato>>
  nina: Falou a pessoa que atende cliente no domingo.
  clara: Justo.
=
clara: Tá. Assino. Mas a cadeira do lado da janela é minha.
nina: Nós temos uma janela. É a única condição que eu não esperava.
<<af.nina+2>>
penso: Eu não tenho chefe. Tenho uma fatura no dia dez.

@CL-F clara orla 10-19 | O lado de cá da câmera
pede: CL-05 af>=55 pausa:1
clara: Segura.
~ Ela põe a câmera da avó na minha mão.
eu: O que eu faço com isso?
clara: Aperta. Em mim. Eu nunca apareço.
eu: E se ficar ruim?
clara: Vai ser a primeira. Primeira pode ser ruim.
* Vou esperar você esquecer que eu estou aqui. <<af+8 lemb:foto_clara>>
  ~ Demora. Ela conta uma história do salão da mãe, ri no meio, olha para o mar. Clique.
  clara: Foi agora? Eu estava falando do secador!
  eu: Eu sei.
* Vou contar até três. <<af+5 lemb:foto_clara>>
  ~ No três, ela faz uma careta.
  clara: Minha neta vai achar essa foto e não vai entender nada.
=
clara: Obrigada. Eu conto nos dedos quem eu deixaria pegar nessa câmera.
clara: Sobram dedos.
penso: A foto saiu tremida. Acho que é a melhor que eu já tirei.

@CL-S clara aqui ♥ | Dizer para a Clara
pede: CL-03 CL-04|CL-04F|CL-04H af>=40
~ A Clara está limpando a lente com a ponta da camisa.
*♥ Clara, eu gosto de você. Não só como amig{o|a}. <<int>>
  ~ Ela para de limpar a lente.
  [[f:cl_presente]] clara: Eu achei que era só eu inventando coisa.
  [[f:cl_presente]] eu: Não é.
  [[f:cl_presente]] clara: Eu também gosto de você. Mas não quero ser um intervalo entre duas reuniões.
  ** [[f:cl_presente]]♥ Quero namorar você. E terça à noite é nossa. <<est:namoro af+8 eq+4 f:cl_terca>>
    clara: Terça?
    eu: Ninguém marca nada bom na terça.
    clara: Tá bom. Terça é nossa.
    ~ Ela tira uma foto de nós dois. Sai torta. Ela não apaga.
  ** [[f:cl_presente]] Eu ainda não consigo prometer tempo. <<af+2 f:cl_espera volta>>
    clara: Obrigada por falar antes, e não depois.
    clara: Eu continuo aqui. Só não vou ficar esperando, tá?
  [[!f:cl_presente]] clara: Eu gosto de você. Muito. Mas eu te procurei na entrada, e aquilo ficou.
  [[!f:cl_presente]] clara: Para namorar, não. Para ser sua amiga, eu nem penso duas vezes.
  [[!f:cl_presente]] eu: Tá certo. Obrigad{o|a} por falar.
  [[!f:cl_presente]] <<rec>>
* Só passei para dar oi. <<volta>>
  clara: Oi! Fica parad{o|a} um segundo. Não. Deixa. A luz fugiu.

@CL-N1 clara sorvete 11-20 namoro | A primeira terça
pede: pausa:1
clara: Regra da terça: ninguém fala de trabalho.
eu: E se for uma coisa boa do trabalho?
clara: Aí conta com voz de fofoca.
* Vou te contar, mas com voz de fofoca. <<af+6 eq+2>>
  eu: Menina, você não sabe quem passou da meta.
  clara: MENTIRA.
  eu: E ainda sobrou estoque.
  clara: Que escândalo.
* Com o que você sonhava aos dez anos? <<af+6 eq+2>>
  clara: Ter uma casa com número. A gente morava sempre nos fundos. Era "casa 3, fundos".
  eu: E agora?
  clara: Agora é 41. Eu gosto de falar para o entregador. "É o quarenta e um."
=
clara: O Theo perguntou se você vai aparecer muito lá em casa. Ele quer saber quanto feijão põe de molho.
penso: Terça. Vou marcar na agenda antes que alguém marque outra coisa.

@CL-N2 clara bar 17-23 namoro | Três meses longe
quem: clara theo
pede: CL-N1 pausa:2
~ O Theo olha para você, olha para a Clara e vai para a cozinha.
clara: Me chamaram para fotografar um livro. Festa de interior. Doze cidades, três meses.
eu: Isso é enorme.
clara: É. E eu fiquei com medo de te contar. Achei que você ia ficar triste, ou pior, que ia me ajudar com o roteiro.
* Você quer ir? <<af+9 f:cl_viagem>>
  clara: Quero. Muito.
  eu: Então vai. Eu fico com saudade e com a chave da caixa de sapato.
  clara: A caixa está vazia.
  eu: Então fico só com saudade.
* Eu não queria que você fosse. E acho que você tem que ir. <<af+5 f:cl_viagem>>
  clara: As duas coisas?
  eu: As duas.
  clara: Essa foi a melhor resposta. A mais feia e a melhor.
* Fiz uma planilha com as doze cidades. <<af-4 f:cl_viagem f:cl_planilha>>
  clara: Você fez aba com cor.
  eu: É para a gente se ver em quatro delas.
  clara: Eu te contei há seis minutos.
  ~ Ela ri. Mas demora para rir.
=
theo: Já posso voltar? O arroz está queimando por educação.
penso: Três meses. São doze terças.

@CL-N3 clara ponto 10-19 namoro | A volta
pede: CL-N2 pausa:3
~ O ônibus para. A Clara desce com duas mochilas e um chapéu que não era dela.
clara: Você veio me buscar.
eu: Era terça na semana passada. Fiquei devendo.
clara: Tirei quatro mil fotos. Nenhuma é sua. Achei estranho o tempo todo.
* Me dá a mochila mais pesada. <<af+6>>
  clara: Essa é a dos doces.
  eu: Eu sei. Senti o cheiro.
* Vem cá. Não precisa falar nada. <<af+7>>
  ~ O motorista espera um pouco antes de fechar a porta.
=
clara: Eu achava que para ser livre eu não podia ter para onde voltar.
clara: É o contrário. Eu andei doze cidades sem medo porque sabia o caminho do quarenta e um.
<<f:cl_volta lemb:chapeu_clara>>
penso: Eu contei os dias. Não vou falar isso para ela.

@CL-P clara aqui ♥ namoro | O pedido
pede: CL-N3 f:alianca pausa:1
~ É terça. Ninguém marca nada bom na terça.
*♥ Eu não sei como vai ser daqui a dez anos. Casa comigo? <<af+10 est:noivado lemb:alianca>>
  clara: Você ensaiou isso?
  eu: Ensaiei outra coisa. Essa saiu agora.
  clara: Sim. Sim! Espera, deixa eu ver.
  [[f:al_fio]] clara: É de FIO. O Zé fez? Eu nunca vou tirar isso do dedo.
  [[f:al_fina]] clara: É fina. Eu adoro que é fina.
  [[f:al_cara]] clara: Isso foi caro. Você comeu essa semana?
  clara: Fica parad{o|a}. Essa eu preciso registrar.
  ~ A foto sai tremida. Ela diz que é a melhor que já fez.
* Nada. Eu conto outro dia. <<volta>>
  clara: Você está estranh{o|a}. Está com cara de quem escondeu bolo.

@CL-C clara orla 10-19 noivado | A planilha do casamento
clara: Você fez uma planilha.
eu: Duas.
clara: Eu quero casar com você. Não com a aba "docinhos".
<<vai:RO-04>>
penso: Um casamento. Nenhum lançamento me deu esse frio na barriga.

@CL-G clara praca 10-19 gravidez | O nome que não vem
clara: Miguel?
eu: O filho do vizinho que quebrou meu videogame.
clara: Arthur?
eu: Meu antigo chefe tinha um peixe chamado Arthur.
clara: Você vai ligar todo nome a alguém?
* Provavelmente. <<af+4>>
  clara: Então a gente tem uns meses para conhecer alguém novo.
* E Pombo? <<af+5>>
  clara: Pombo Nogueira. Tem força.
  ~ Um pombo olha para a gente. Vai embora.
=
clara: Eu fiz uma conta ontem. De verdade, com calculadora. Se eu parar três meses, dá.
clara: Eu olhei o número e não procurei caixa de mudança.
penso: Eu testei nome de produto por semanas. Nome de gente é muito pior.

@CL-E clara casa casado | O quarenta e um
pede: nasceu pausa:1
clara: Olha essa.
~ É uma foto de nós três dormindo no sofá, de boca aberta.
eu: Quem tirou?
clara: Eu. Pus no tripé e esperei todo mundo esquecer.
* Vou pendurar na parede. <<af+5 lemb:foto_familia>>
  clara: Do lado do prego vazio?
  eu: No prego vazio.
* Você sente falta da estrada? <<af+5 lemb:foto_familia>>
  clara: Sinto. Em julho a gente vai. Os três. Sem planilha.
  eu: Uma aba?
  clara: Uma aba.
penso: Estou com sono e não troco de lugar com ninguém.

# ==================== MARINA ====================
@MA-01 marina torre 10-17 | A terceira foi atualização
quem: marina rafael
chama: Rafael. Me diz que essa régua é de brinquedo.
~ Um homem de capacete e uma mulher de prancheta olham para um buraco na calçada.
marina: Você mudou o cronograma três vezes.
rafael: Duas. A terceira foi uma atualização.
marina: E você? Está rindo de quê?
* Falei isso para um fornecedor ontem. <<af+5>>
  marina: E ele acreditou?
  eu: Não.
  marina: Que bom. Ainda há esperança para os fornecedores.
* Para que serve esse buraco? <<af+4>>
  marina: Boa pergunta. Rafael, para que serve o buraco?
  rafael: Era para ser uma rampa.
  marina: Era.
* Pega leve com ele, vai. <<af+1 af.rafael+2>>
  rafael: Obrigado!
  marina: Ele trabalha até as onze da noite porque ninguém pega pesado com quem abusa dele. Eu estou do lado dele.
  rafael: Ela está. É assustador.
=
marina: Marina. Cuido do projeto novo da orla. Ele desenha, eu faço acontecer.
rafael: Rafael. Ela não está exagerando.
penso: Eu ri dela e tenho um buraco igual lá na empresa.

@MA-02 marina orla 10-13 | Dois calendários
pede: MA-01 pausa:1
chama: Você corre ou só está perdid{o|a}?
marina: Você aceitou um café comigo na quinta e desmarcou por áudio. De um minuto e quarenta.
eu: Eu expliquei tudo.
marina: Eu ouvi em velocidade dobrada. Continuou longo.
* Quinta, sete da noite. Se cair o mundo, eu te ligo antes. <<af+8 eq+3 f:ma_horario>>
  marina: Antes. Gostei da palavra.
* Semana de empresa é imprevisível. Você sabe. <<af-2 eq-2>>
  marina: A minha também. Por isso eu tenho agenda.
  marina: Eu não quero que você largue nada. Só não trate o meu tempo como se fosse o mais fácil de mexer.
* Vou te mandar outro áudio. Agora, ao vivo. <<af+5>>
  ~ Eu seguro o celular e gravo olhando para ela. "Oi, Marina, tudo bem? Desculpa pelo áudio."
  marina: Quarenta segundos. Evoluiu.
=
marina: Eu corro aqui toda manhã. Seis e meia. Se quiser conversar comigo, é de graça e dói o joelho.
penso: Duas pessoas que marcam tudo e não acham um horário.

@MA-A1 marina galeria 11-19 | Dona Neide
quem: marina ze
pede: MA-02 pausa:1
chama: Zé, isso aqui é carburador ou enfeite?
~ A Marina está com graxa até o cotovelo. Em cima do balcão, um pedaço de moto.
marina: Era do meu avô. Chama Dona Neide.
ze: A moto. Não o avô.
marina: Ele me ensinou a desmontar com nove anos. Todo mundo na família achava que era fase.
* Quer ajuda? <<af+7 af.ze+1 f:ma_graxa>>
  marina: Segura aqui. Com força. Não assim. Assim.
  ~ Uma hora depois você também está com graxa até o cotovelo.
  marina: Ficou bom. Você obedece melhor que o Rafael.
* O que mais achavam que era fase? <<af+6 f:ma_familia1>>
  marina: Ah. A moto, o cabelo curto, a minha primeira namorada.
  marina: O cabelo eu deixei crescer. As outras duas não eram fase.
  ze: Passa a chave de treze.
* Quanto ela vale? <<af-1>>
  marina: Nada. Não anda.
  ze: Vale um rim, se andar.
  marina: Por isso que ela não vai andar perto de você, Zé.
=
marina: Ela não liga desde que ele morreu. Eu não tenho pressa. É a única coisa sem prazo que eu tenho.
penso: Eu não entendo nada de moto. Fiquei a tarde inteira.

@MA-03 marina praca 10-19 | A foto do casamento
pede: MA-A1 pausa:1
~ A Marina está sentada na beira do chafariz. Não está de prancheta.
eu: Está tudo bem?
marina: Meu irmão casou ontem. Eu organizei. Buffet, flor, o ônibus da minha tia.
eu: E como foi?
marina: No horário.
marina: Na hora da foto da família, minha mãe pediu para eu segurar as bolsas.
* Vou só ficar aqui com você. <<af+9 f:ma_familia2>>
  ~ A gente olha a água. Uma criança joga uma moeda e erra.
  marina: Eu segurei. Sete bolsas. Eu nem pensei.
  marina: Só no carro eu entendi que ela não queria explicar quem eu sou para a família da noiva.
* Você quer conversar ou quer esquecer? <<af+8 f:ma_familia2>>
  marina: Ninguém nunca me deu essas duas opções.
  marina: Conversar. Cinco minutos. Depois esquecer.
* Se fosse eu, cortava contato com ela. <<af-2 f:ma_familia2>>
  marina: Você resolveu em dez segundos uma coisa que eu tento há onze anos.
  eu: Desculpa.
  marina: Tudo bem. Eu faço igual com os outros.
=
marina: Eu tinha dezenove quando contei para ela. Ela falou "tá". Só isso. E no Natal disse que não ia ter Natal.
marina: Teve. Eu vi as fotos.
marina: Desde então eu sou muito boa em organizar a festa dos outros.
penso: Eu não soube o que dizer. Acho que ela percebeu e não ligou.

@MA-04 marina torre 10-18 | Trinta e nove de febre
quem: marina rafael
pede: MA-03 pausa:1
rafael: Que bom que você apareceu. Fala com ela. Ela está com trinta e nove de febre.
marina: Trinta e oito e meio. E a obra tem vistoria.
rafael: Eu faço a vistoria!
marina: Você vai dizer sim para tudo que o fiscal pedir.
rafael: ...Vou.
* Você fica com a prancheta e com a cadeira. Eu ando. <<af+9 f:ma_ajuda af.rafael+3>>
  marina: Eu mando daqui e você anda?
  eu: Você manda daqui e eu ando.
  ~ Ela manda por duas horas. Você anda. O fiscal acha que você é o estagiário.
  marina: Passou. Sem mim. Quer dizer, comigo sentada.
* Vou buscar remédio e sopa. Não estou pedindo. <<af+7 f:ma_ajuda af.theo+1>>
  ~ O Theo manda a sopa num pote com um bilhete: "Sentada ou não te vendo mais".
  marina: Vocês combinaram isso.
  eu: Não. Todo mundo só te conhece.
* Você precisa aprender a descansar. <<af-1>>
  marina: Eu sei descansar. Está na agenda. Domingo, das quatro às cinco.
=
marina: Quando eu controlo tudo, pelo menos sei de quem é a culpa.
eu: Parece cansativo.
marina: É. Mas nunca ninguém me deixou na mão, porque eu nunca dei a mão.
rafael: Isso é muito triste, Marina.
marina: Vai ver o seu buraco, Rafael.
penso: Com febre e de prancheta na mão. Eu faria igual, e isso me preocupou.

@MA-05 marina orla 10-13 | Quem está mais cansado
pede: MA-04 pausa:1
marina: Dormi quatro horas.
eu: Eu dormi três e meia.
marina: Você está competindo comigo?
* Eu tenho medo de parar e tudo cair. <<af+9 f:ma_fala>>
  marina: Eu também. Achei que era só eu.
  marina: A gente podia combinar de um segurar enquanto o outro dorme.
* Estou. E ganhei. <<af+3 f:ma_disputa>>
  marina: Parabéns. O prêmio é uma úlcera.
  ~ Ela corre na frente. Você não alcança.
* Vamos mudar de assunto. Te ganho até o quiosque. <<af+4 f:ma_fala>>
  ~ A gente corre um quilômetro sem falar. No fim, ela está rindo.
  marina: Isso foi uma conversa. Eu contei.
penso: Não sei quando foi que cansaço virou campeonato.

@MA-05G marina padaria 10-19 | O empate
pede: f:ma_disputa pausa:1 !f:ma_fala
marina: Aquela história das três horas e meia. Eu cheguei em casa e fiquei brava.
eu: Comigo?
marina: Comigo. Eu ia responder "três".
* Proponho empate. <<af+8 f:ma_fala>>
  marina: Empate técnico. Os dois perderam.
  eu: Quem perde paga o café?
  marina: Quem perde dorme.
* Foi só brincadeira. <<af+3 f:ma_fala>>
  marina: Eu sei. Mas eu passei a vida ganhando esse jogo. Não é muito bom, o prêmio.
penso: A gente parou no meio e nada caiu.

@MA-06 marina quadra 10-18 | A pasta azul
quem: marina breno duda
pede: MA-04 BR-04 pausa:1
marina: Breno, isso é um guardanapo.
breno: É o orçamento.
marina: Tem mostarda nele.
breno: Mostarda é o patrocínio.
duda: Eu avisei que ela ia gostar.
* Breno, deixa a Marina montar o cronograma. <<af+6 af.breno+3 f:torneio_marina>>
  marina: Uma folha. Uma. Com quem faz o quê e até quando.
  breno: E eu posso colar na geladeira?
  marina: Você vai colar na geladeira.
* O Breno faz, e você só olha. <<af+7 af.breno+4 f:torneio_marina>>
  marina: Só olhar. Eu consigo só olhar.
  ~ Ela aguenta onze segundos.
  marina: Quinta não é antes de quarta, Breno.
=
duda: Pronto. Agora esse torneio existe.
<<af.duda+1>>
penso: Uma folha só. Vou tentar isso na segunda.

@MA-F marina galeria 11-19 | Contato de emergência
quem: marina ze
pede: MA-06 af>=55 pausa:1
marina: Fui ao médico. Exame de rotina. Tem um campo na ficha: contato de emergência.
marina: Faz onze anos que eu ponho o número do meu trabalho.
eu: E dessa vez?
marina: Pus o seu.
* Eu atendo. Até em reunião. <<af+8 f:ma_emergencia>>
  marina: Eu sei. Senão eu punha o Rafael.
* Preciso decorar o seu tipo sanguíneo? <<af+7 f:ma_emergencia>>
  marina: O positivo. Alergia a camarão e a gente que fala "vamos alinhar".
=
~ O Zé gira a chave da Dona Neide, só por girar. A moto tosse. Tosse de novo. E pega.
ze: EITA.
marina: Ela pegou.
marina: ELA PEGOU!
~ É a primeira vez que você vê a Marina gritar.
<<lemb:chave_neide af.ze+1>>
penso: Contato de emergência. Eu fiquei mais feliz do que deveria.

@MA-S marina aqui ♥ | Dizer para a Marina
pede: MA-05 af>=40
~ A Marina fecha a prancheta quando vê que você quer falar.
*♥ Marina, eu gosto de você. De um jeito que não cabe em amizade. <<int>>
  ~ Ela abre a prancheta. Fecha de novo.
  [[f:ma_fala]] marina: Eu não tenho nada anotado para isso.
  [[f:ma_fala]] eu: Não precisa responder agora.
  [[f:ma_fala]] marina: Preciso, sim. Eu também gosto de você. E gosto de quem eu fico quando não estou provando nada.
  [[f:ma_fala]] marina: Mas eu já perdi uma pessoa porque não deixava ela carregar nem a sacola. A Bia dizia que me namorar era assistir.
  ** [[f:ma_fala]]♥ Então namora comigo e me dá a sacola. <<est:namoro af+8 f:ma_sacola>>
    marina: Está pesada.
    eu: Eu aguento metade.
    marina: Metade. Tá. Isso eu consigo.
    ~ Ela me dá a prancheta para segurar. Eu entendo o tamanho disso.
  ** [[f:ma_fala]] Eu precisava falar, mas ainda não tenho espaço para namorar. <<af+2 f:ma_espera volta>>
    marina: Obrigada pela clareza. Sério. É raro.
    marina: Café na quinta continua?
    eu: Continua.
  [[!f:ma_fala]] marina: Eu gosto de você. Mas com você eu ainda conto as horas que dormi para ver quem ganha.
  [[!f:ma_fala]] marina: Eu não quero namorar uma disputa. Quero continuar sua amiga, se der.
  [[!f:ma_fala]] eu: Dá. Obrigada por falar direito.
  [[!f:ma_fala]] <<rec>>
* Só queria saber da obra. <<volta>>
  marina: Atrasada. Obrigada por perguntar, ninguém pergunta.

@MA-N1 marina padaria 10-18 namoro | Sem pauta
pede: pausa:1
marina: Eu não preparei nada para hoje.
eu: Você está bem?
marina: Estou tentando. É horrível. O que as pessoas fazem?
* Vamos sentar e ver quem passa. <<af+6 eq+3>>
  ~ Passa um cachorro com um pão inteiro na boca. Um minuto depois passa o padeiro.
  marina: Tá. Isso foi bom. Isso não estaria na agenda.
* Tenho uma pauta. Um item: ficar aqui. <<af+6 eq+2>>
  marina: Item um. Ficar aqui.
  eu: Andamento?
  marina: No prazo.
=
marina: No fim do mês eu não quero avaliação de desempenho, viu?
eu: Já tinha montado o formulário.
marina: Cinco estrelas em tudo. Assina aqui.
penso: Uma hora sem falar de trabalho. Eu só olhei o relógio duas vezes.

@MA-N2 marina ponto 10-19 namoro | A visita
pede: MA-N1 pausa:2
~ A Marina está no ponto de ônibus com uma mala pequena.
marina: Minha mãe caiu. Nada grave. Meu irmão está viajando. Ela ligou para mim.
eu: Você vai?
marina: Vou. Eu sempre vou. Não sei se vou porque quero ou porque sou boa nisso.
* Quer que eu vá junto? <<af+9 f:ma_visita>>
  marina: Ela vai perguntar quem você é.
  eu: E o que você quer que eu responda?
  marina: ...A verdade. Eu quero que você responda a verdade.
  ~ A gente vai. A mãe dela abre a porta, olha as mãos dadas e demora. Depois diz: "Entrem, que está ventando".
* Eu seguro tudo aqui. Me liga de lá. <<af+7 f:ma_visita>>
  ~ Ela liga às onze da noite. Fala baixo. Diz que a mãe perguntou se ela tinha "alguém para dividir a passagem".
  marina: Eu falei seu nome. Ela repetiu para não errar.
* Você não deve nada a ela. <<af-1 f:ma_visita>>
  marina: Eu sei. Eu não estou pagando. Estou indo.
=
marina: Não resolveu nada. Mas ela pôs dois pratos.
penso: Eu não sei se teria coragem de bater naquela porta.

@MA-N3 marina orla 10-13 namoro | A prancheta
pede: MA-N2 pausa:2
marina: Me ofereceram o porto. Coordenar tudo. É o maior projeto da minha vida.
eu: Marina! Isso é incrível.
marina: São sessenta horas por semana. Eu aceitava antes de você terminar a frase, um ano atrás.
marina: Agora eu queria pensar com você. Não pedir permissão. Pensar com você.
* Do que você não abre mão? <<af+9 f:ma_porto>>
  marina: Da corrida. Da Dona Neide. De você na quinta.
  eu: Então leva essa lista na negociação.
  marina: Eu vou negociar com quinta-feira de fora. Eles vão achar que eu enlouqueci.
  ~ Eles aceitam.
* A gente dá um jeito, qualquer que seja. <<af+6 f:ma_porto>>
  marina: "Dar um jeito" não é plano.
  eu: É metade de um. A outra metade é sua.
  marina: Tá. Isso eu assino.
* A minha semana também está cheia, viu? <<af-6 f:ma_porto f:ma_recaida>>
  marina: Não. Esse jogo a gente parou de jogar.
  eu: ...Parou. Desculpa.
  marina: Um a um. Vamos de novo, do começo.
penso: Quinta é nossa. Preciso avisar o resto da semana.

@MA-P marina aqui ♥ namoro | O pedido
pede: MA-N3 f:alianca pausa:1
~ Quinta, sete da noite. Você chegou antes dela. Isso nunca tinha acontecido.
*♥ Eu quero dividir tudo com você. Até a sacola. Casa comigo? <<af+10 est:noivado lemb:alianca>>
  marina: Você fez isso sem me avisar.
  eu: Fiz.
  marina: Sem cronograma. Sem plano B.
  eu: Se você disser não, eu não sei o que faço.
  marina: Sim. Claro que sim. E fala isso de novo, a parte de não ter plano B.
* Nada. Deixa para outro dia. <<volta>>
  marina: Você chegou antes de mim. O que você quebrou?

@MA-C marina orla 10-19 noivado | Três cenários
marina: Fiz três cenários de orçamento.
eu: Claro que fez.
marina: Um pequeno, um médio e um que exige vender um rim.
<<vai:RO-04>>
penso: Três cenários para uma festa. É por isso que eu gosto dela.

@MA-G marina padaria 10-19 gravidez | Vinte e seis nomes
marina: Fizemos uma lista com vinte e seis nomes.
eu: E riscamos vinte e cinco.
marina: Vinte e quatro. Um você riscou por causa de uma colega da escola.
eu: Ela era insuportável.
* O risco fica. Eu estudei com uma. <<af+4>>
  marina: A criança não vai conhecer a sua oitava série.
  eu: Ainda assim.
* Tá. Devolve o nome para a lista. <<af+5>>
  marina: Você perdoou a Letícia?
  eu: Não. Mas vou deixar ela na lista, sofrendo.
=
marina: Vamos guardar a lista por uma semana. Isso não tem prazo.
eu: Quem é você e o que fez com a Marina?
penso: Vinte e seis nomes e nenhum serve para gritar no parque.

@MA-E marina casa casado | Escala da madrugada
pede: nasceu pausa:1
~ Na geladeira tem uma escala. Duas colunas, duas cores.
marina: Quem fica com as três da manhã?
eu: Está aí que sou eu.
marina: Está. E eu acordei do mesmo jeito e fiquei olhando vocês da porta.
* Vem sentar. Tem espaço. <<af+5 lemb:foto_familia>>
  ~ A cadeira range. Cabe todo mundo, mais ou menos.
* E o seu trabalho? <<af+5 lemb:foto_familia>>
  marina: Volto segunda, meio período. Já deixei a pasta pronta para você.
  eu: Que pasta?
  marina: A do bebê. Tem aba.
=
marina: Minha mãe vem domingo. Ela perguntou se podia tirar uma foto da família.
marina: Eu falei que sim. E que as bolsas ficam no chão.
penso: Eu fico com as três da manhã. É o horário mais quieto da casa.

# ==================== THEO ====================
@TH-01 theo bar 12-22 | O prato da casa
quem: theo ro
chama: Quem pediu o mais rápido do cardápio?
theo: Você pediu o mais rápido do cardápio.
eu: Estou com pressa.
theo: Então está aqui. Mas o que eu queria que você provasse é esse outro.
ro: Ele passou a tarde nesse molho. Eu tive que lavar panela. EU.
* Quero provar o outro. <<af+6 f:th_provou>>
  ~ Tem gosto de almoço de domingo na casa de alguém.
  eu: O que é isso?
  theo: Feijão da minha mãe com uma coisa que ela não aprova.
  eu: O quê?
  theo: Laranja. Não conta, ela é merendeira. Tem contatos.
* Vou comer o rápido. O outro eu levo para viagem. <<af+3>>
  theo: Aceito. Mas come sentad{o|a}. Em pé o molho não funciona.
* Vou comer correndo. Já estou atrasad{o|a}. <<af-1>>
  theo: Foi bom?
  eu: Foi rápido.
  theo: Era para ser os dois.
=
theo: Theo. A cozinha é minha até o Rô perceber.
ro: Eu percebi.
penso: Faz quanto tempo que eu não como sentad{o|a}?

@TH-02 theo bar 16-23 | Depois que fecha
quem: theo nina
pede: TH-01 NI-01 pausa:1
~ As cadeiras já estão em cima das mesas. O Theo raspa uma panela.
theo: Eu queria ter um lugar assim. Pequeno. Oito mesas, cozinha aberta.
nina: Ele tem até o nome. Pergunta.
theo: Nina.
eu: Qual é o nome?
theo: "Cida". É a minha mãe. Ela cozinhou trinta anos para criança que não agradecia.
* O que falta para você começar? <<af+7 f:th_falta>>
  theo: Dinheiro, ponto, coragem. Nessa ordem eu digo para os outros.
  eu: E na ordem de verdade?
  theo: Ao contrário.
* Abre logo, Theo! <<af+1>>
  theo: Todo mundo fala isso de barriga cheia.
  nina: Falou o que eu falei. Eu também levei essa resposta.
* E a dona Cida, o que acha? <<af+6 f:th_mae>>
  theo: Que eu sou doido. E que ela quer a mesa perto da janela.
=
theo: Eu sei cozinhar. Não sei se sei cobrar. São duas profissões.
penso: Ele fala desse lugar como eu falava da empresa no meu quarto.

@TH-A1 theo praca 10-17 | O senhor da quinta-feira
pede: TH-02 pausa:1
chama: Me ajuda a levar essa sacola?
theo: Tem um senhor que almoça comigo toda quinta. Senta no balcão, camisa social, uma mancha azul no bolso.
theo: Come tudo, limpa o prato com pão, deixa o dinheiro certinho e fala a mesma coisa.
eu: O quê?
theo: "Dá para melhorar o arroz."
* Ele fala mais alguma coisa? <<af+5 f:reconhece f:th_tinta>>
  theo: Uma vez perguntou se eu conhecia a molecada que abriu empresa no bairro. Falou de você, eu acho.
  theo: Perguntou se você comia direito.
  ~ Você conhece uma pessoa que diria isso desse jeito.
* Mas o arroz é ruim? <<af+4 f:th_tinta>>
  theo: O arroz é ÓTIMO.
  theo: Mudei três vezes por causa dele.
* Parece um chato. <<af+2 f:th_tinta>>
  theo: É chato. Mas ele vem toda quinta. Chato que volta é cliente.
=
theo: Acho que ele gosta. Só não sabe falar elogio. Meu avô era igual.
penso: Camisa social, toda quinta, reclamando do arroz. Parece alguém que eu conheço.

@TH-03 theo bar 16-23 | O que você não falou
pede: TH-A1 pausa:1
eu: Você cancelou o jogo de sexta e o de hoje. Aconteceu alguma coisa?
theo: Nada. Só cansaço.
~ Ele corta a mesma cebola duas vezes.
theo: O ajudante saiu. Estou fazendo dois turnos há três semanas.
eu: Você podia ter me falado.
theo: Eu não queria parecer que estava reclamando.
* Eu prefiro saber. Mesmo quando for reclamação. <<af+8 f:th_fala>>
  theo: Tá. Então lá vai. Meu pé dói, o Rô esquece de comprar gás e eu sonho com cebola.
  eu: Melhorou?
  theo: Um pouco. Que raiva. Funciona.
* Me dá um avental. <<af+7 f:th_fala f:th_avental>>
  theo: Você sabe picar salsinha?
  eu: Não.
  ~ Você pica salsinha por uma hora. Metade fica no chão.
  theo: Ficou horrível. Volta amanhã?
* Você precisa se organizar melhor. <<af-3 f:th_calou>>
  theo: É. Deve ser isso.
  ~ Ele corta a cebola pela terceira vez.
=
theo: Eu fico esperando as pessoas perceberem. Aí ninguém percebe e eu fico triste sozinho. É um sistema péssimo.
penso: Ele cuida de todo mundo. Eu nem tinha perguntado dele.

@TH-03G theo praca 10-18 | Falando torto
pede: f:th_calou !f:th_fala pausa:1
theo: Posso falar uma coisa? Vai sair torto.
eu: Fala.
theo: Quando eu contei que estava cansado, você falou para eu me organizar. Eu fui para casa me achando um folgado.
* Eu falei besteira. Você contou uma coisa difícil e eu devolvi conselho. <<af+8 f:th_fala>>
  theo: Nossa. Eu treinei essa conversa no chuveiro e você acabou com ela em dez segundos.
* Eu só quis ajudar. <<af+4 f:th_fala>>
  theo: Eu sei. Só estou avisando que não ajudou. Olha eu avisando!
  eu: Ficou bom.
  theo: Fiquei suado.
penso: Falar disso foi mais difícil que falar com o banco.

@TH-04 theo restaurante 10-18 | O ponto da rua de baixo
quem: theo rafael
pede: TH-03 f:th_fala RA-02 pausa:1
~ A porta da antiga lanchonete está aberta. O Rafael mede uma parede. O Theo mede a própria respiração.
theo: Aluguel alto, cozinha velha, um cano que ninguém sabe para onde vai.
rafael: Eu sei para onde vai.
theo: Para onde?
rafael: Para o vizinho.
eu: Você quer?
theo: Quero. E estou procurando dez motivos para não querer. Tenho sete.
* Senta aqui. Vamos olhar os números. <<af+9 f:th_numeros>>
  ~ Papel de pão, caneta, duas horas. Aluguel, gás, quantos pratos por dia.
  theo: Trinta e quatro pratos. Se eu vender trinta e quatro por dia, eu não quebro.
  eu: Quantos você faz hoje?
  theo: ...Cinquenta.
* Quais são os sete motivos? <<af+7 f:th_numeros>>
  theo: Medo, medo, dinheiro, medo, o cano, medo, e se minha mãe não gostar.
  rafael: O cano eu resolvo.
* E se eu investisse? <<af-4 f:th_invadiu>>
  theo: Não.
  eu: Você nem ouviu a proposta.
  theo: Eu ouvi "seu restaurante". Quero que continue assim.
=
theo: Eu não quero que você abra por mim. Quero que você esteja lá quando eu abrir.
rafael: E eu não vou cobrar o projeto.
theo: Vai, sim.
rafael: Theo, eu gosto de você.
theo: Por isso mesmo.
<<af.rafael+2 f:obra_theo>>
penso: Eu queria colocar dinheiro. Ele queria que eu sentasse.

@TH-05 theo praca 10-18 | O Murilo
pede: TH-04 pausa:1
theo: Encontrei meu ex no mercado. Ele estava com um cara. Apresentou: "Esse é meu namorado".
eu: E isso doeu?
theo: Ele ficou dois anos comigo e nunca falou essa palavra. Eu era "o Theo". Para a mãe dele eu era "um amigo que cozinha".
* Azar do Murilo. <<af+5>>
  theo: Foi mesmo. Ele come salada pronta.
* E agora, o que você quer? <<af+7>>
  theo: Uma coisa chata. Alguém que reclame da toalha molhada comigo por quarenta anos.
  theo: E eu não estou com pressa. Eu gosto da minha casa, da Clara, do meu silêncio. Só não quero mais ser segredo de ninguém.
* Eu também já me senti pequen{o|a} assim. <<af+7>>
  eu: No meu primeiro emprego todo mundo sabia de uma coisa sobre mim, menos eu.
  theo: Que coisa?
  eu: Que eu ia embora.
=
theo: Minha mãe soube antes de mim. Eu contei na janta, com dezessete anos, tremendo. Ela falou: "Eu sei. Come, que esfria."
penso: Dois anos do lado de alguém sem saber o nome daquilo.

@TH-05G theo restaurante 10-18 | Meu, de novo
pede: f:th_invadiu pausa:2 !f:th_reparou
theo: Fiquei bravo aquele dia. Do investimento.
eu: Eu percebi.
theo: Eu passei a vida ouvindo "deixa que eu faço". Aí o negócio fica bom e não é meu.
* Me fala como eu ajudo do seu jeito. <<af+9 f:th_reparou f:th_numeros>>
  theo: Compra almoço. Trinta e quatro pessoas por dia. Pode ser uma delas.
  eu: Fechado. Com arroz.
  theo: O arroz está ÓTIMO.
* A proposta era boa. <<af-2>>
  theo: Era. E a resposta também.
penso: Ajudar do jeito dele dá mais trabalho. E funciona.

@TH-06 theo restaurante 11-22 comb | A primeira noite do Cida
quem: theo clara rafael nina ro
~ Oito mesas. Todas cheias. Na janela, uma senhora de cabelo preso prova o feijão com cara de juíza.
theo: Eu estou apavorado.
rafael: O cano está ótimo.
theo: EU NÃO PERGUNTEI DO CANO.
clara: Ele está feliz. Essa é a cara.
* Vou para a pia lavar prato. <<af+9 f:th_presente eq+3>>
  ~ Eu lavo cento e doze pratos. Ninguém pediu. No fim o Theo aparece com uma colher.
  theo: Prova.
  eu: Tem laranja.
  theo: Ela aprovou. ELA APROVOU.
* Vou sentar e pedir o prato da casa. <<af+7 f:th_presente eq+3>>
  ~ Demora. Está cheio. Quando chega, ele fica em pé do lado da mesa.
  theo: E aí?
  eu: Dá para melhorar o arroz.
  ~ Ele me olha sério por três segundos. Depois ri até chorar.
* Vou tirar foto e mandar para todo mundo. <<af+6 f:th_presente seg+15>>
  nina: Marca o lugar. MARCA O LUGAR.
=
ro: Perdi meu cozinheiro. E ganhei um lugar para jantar na segunda. Vou chorar um pouco ali atrás.
<<f:cida lemb:cardapio_cida af.clara+2 af.rafael+2 af.ro+1>>
penso: A minha mão está com cheiro de alho. Que noite.

@TH-06F theo restaurante 11-21 | O prato que ficou
pede: f:th_faltou !f:th_presente
theo: Guardei um prato para você na inauguração. Tampado, com pano.
eu: Eu falei que ia.
theo: Falou. Eu comi às duas da manhã.
* Desculpa. Como foi? <<af+7 f:th_presente f:cida lemb:cardapio_cida>>
  theo: Quer a versão curta ou a que eu choro?
  eu: A que você chora.
  ~ Leva quarenta minutos. Tem a mãe dele, um cano e uma criança que pediu bis de couve.
* A minha semana foi uma loucura, Theo. <<af-4 f:cida>>
  theo: Eu entendo. Eu entendo sempre.
  theo: Estou aprendendo a falar quando dói. Doeu.
penso: Ele guardou o meu prato. Eu preferia que ele tivesse brigado comigo.

@TH-06H theo restaurante 11-21 | A segunda noite
pede: f:th_avisou !f:th_presente !f:th_faltou
theo: Perdeu a inauguração. Mas a segunda noite é melhor. Na primeira ninguém sentiu gosto de nada, nem eu.
* Posso sentar na mesa da janela? <<af+7 f:th_presente f:cida eq+2 lemb:cardapio_cida>>
  theo: Essa é da minha mãe. Mas ela emprestou. Falou "para quem avisa, empresta".
* Fico em pé aqui no balcão. <<af+5 f:th_presente f:cida lemb:cardapio_cida>>
  theo: Senta. Regra da casa. Está até na parede.
=
~ A parede tem uma frase só, escrita à mão: "Senta".
penso: Da próxima vez eu chego antes da dona Cida.

@TH-F theo restaurante 11-21 | O prato sete
pede: f:cida af>=55 pausa:1
theo: Mudei o cardápio. Olha o número sete.
~ O número sete tem o meu nome. Embaixo: "para quem está com pressa e devia sentar".
* Quero o sete. Sentad{o|a}. <<af+8 lemb:prato_sete>>
  theo: Um sete para a mesa da janela!
  theo: Eu sou o garçom também. Finge que não viu.
* Dá para colocar o meu prato em promoção? <<af+6 lemb:prato_sete>>
  theo: Seu nome não entra em promoção.
=
theo: Você sentou comigo com papel de pão quando isso era um cano. Eu não esqueço.
penso: Eu virei o número sete de um cardápio. Nunca tive cargo melhor.

@TH-S theo aqui ♥ | Dizer para o Theo
pede: TH-05 af>=40
~ O Theo limpa a mão no avental e espera você falar.
*♥ Theo, eu gosto de você. Quero mais do que amizade. <<int>>
  ~ Ele continua limpando a mão. Ela já está limpa.
  [[f:th_fala !f:th_invadiu|f:th_reparou]] theo: Eu sou muito bom em esperar as pessoas perceberem. Você falou antes de eu treinar.
  [[f:th_fala !f:th_invadiu|f:th_reparou]] theo: Eu gosto de você também. Mas eu preciso saber uma coisa. Você me apresenta como?
  ** [[f:th_fala !f:th_invadiu|f:th_reparou]]♥ Como meu namorado. Hoje, se você quiser. <<est:namoro af+8 f:th_namorado>>
    ~ O Rô passa com uma bandeja.
    eu: Rô, você conhece o Theo, meu namorado?
    ro: Conheço, ele me deve um pano de prato. ESPERA. O quê?
    theo: Tá. Tá bom. Foi rápido. Eu gostei.
  ** [[f:th_fala !f:th_invadiu|f:th_reparou]] Eu ainda não sei responder isso. <<af+2 f:th_espera volta>>
    theo: Obrigado por não inventar.
    theo: Eu já fui a dúvida de alguém. Não quero ser de novo. Mas quero continuar almoçando com você.
  [[!f:th_fala]] theo: Eu gosto de você. Mas quando eu falo o que sinto, você me dá uma tarefa.
  [[!f:th_fala]] <<rec>>
  [[f:th_fala f:th_invadiu !f:th_reparou]] theo: Eu gosto de você. Mas fiquei com medo de um dia acordar no seu restaurante.
  [[f:th_fala f:th_invadiu !f:th_reparou]] <<rec>>
  [[rec]] theo: Amigo eu sou, e dos bons. Namorado, não. Tudo bem falar assim?
  [[rec]] eu: Tudo bem. Obrigado por falar.
* Vim ver se tem café. <<volta>>
  theo: Tem. Acabei de passar. Senta aí.

@TH-N1 theo farmacia 10-22 namoro | Feijão de molho
quem: theo clara
pede: pausa:1
~ O apartamento do Theo e da Clara tem uma panela para cada parede.
theo: Senta. Hoje quem cozinha é você.
eu: Isso é uma ameaça?
clara: Eu vim assistir.
* Vou fazer o macarrão que eu sei. <<af+6 eq+2>>
  ~ Fica grudado. O Theo come dois pratos.
  theo: Ninguém cozinha para mim. Nunca. Todo mundo fica com vergonha.
  clara: Está horrível. Posso repetir?
* Queimei o arroz. Desculpa. <<af+6 eq+2>>
  theo: "Dá para melhorar o arroz."
  ~ Ele ri tanto que precisa sentar no chão da cozinha.
=
theo: Eu falei de você para a minha mãe. Ela perguntou se você come de tudo.
eu: E o que você respondeu?
theo: Que você come rápido. Ela vai resolver isso.
penso: Feijão de molho na minha pia. Acho que isso é sério.

@TH-N2 theo restaurante 11-22 namoro | Vaga para dois
pede: TH-N1 f:cida pausa:2
theo: Preciso falar uma coisa. Agora, antes que eu ensaie.
theo: Faz duas semanas que a gente só se vê no meu balcão ou no seu escritório. Eu estou com saudade de você e você está a três metros.
* Segunda. O Cida fecha segunda. Eu também fecho. <<af+9 eq+4 f:th_segunda>>
  theo: Você vai fechar a empresa na segunda?
  eu: Vou fechar às seis.
  theo: Aceito às seis. Olha só, eu falei e deu certo.
* Tem paciência só este mês? <<af+1 eq-2 f:th_mes>>
  theo: Tá. Este mês. Eu vou te lembrar no dia trinta e um.
  eu: Este mês tem trinta.
  theo: Viu como passa rápido?
* Você também trabalha demais. <<af-3 f:th_segunda>>
  theo: Trabalho. Por isso eu falei "a gente".
  eu: ...É. Você falou "a gente".
=
theo: Eu prometi que ia falar quando doesse. Era pequeno ainda. É mais fácil quando é pequeno.
penso: Na segunda a empresa vai ter que se virar sem mim.

@TH-N3 theo restaurante 11-22 namoro | Dona Cida
pede: TH-N2 pausa:2
~ A senhora da mesa da janela faz sinal para você sentar.
~ "Então você é o namorado. Come rápido, ele disse."
eu: Estou melhorando.
~ "Trinta anos servindo criança. Sabe quem comia rápido? Quem tinha medo de acabar."
theo: Mãe!
* Posso repetir? <<af+7>>
  ~ Ela põe mais feijão antes de eu pedir. É aprovação ou teste. Talvez os dois.
* O arroz do seu filho já foi criticado por um especialista. <<af+7>>
  ~ "Que especialista?" "Um senhor de quinta-feira." "Ele tem razão. Falta alho."
  theo: MÃE.
=
theo: Eu nunca trouxe ninguém nesta mesa. Com o Murilo eu inventava desculpa. Hoje eu nem pensei.
<<f:th_cida>>
penso: A dona Cida não falou se gostou de mim. Mas mandou marmita.

@TH-P theo aqui ♥ namoro | O pedido
pede: TH-N3 f:alianca pausa:1
~ É segunda. O Cida está fechado e o Theo fez comida para dois.
*♥ Quero reclamar da toalha molhada com você por quarenta anos. Casa comigo? <<af+10 est:noivado lemb:alianca>>
  theo: Você lembrou da toalha.
  eu: Eu lembro de tudo que você fala. Demorei para aprender a ouvir.
  theo: Sim. Sim, mil vezes. Ai, o molho. Espera. Sim!
  ~ O molho queima. A gente come mesmo assim.
* Não é nada. Ainda. <<volta>>
  theo: Você está mexendo no sal faz dois minutos. Fala quando quiser.

@TH-C theo restaurante 10-20 noivado | Eu cozinho
theo: Eu posso cozinhar para todo mundo.
eu: Você vai trabalhar no próprio casamento?
theo: Não. Eu só não confio no buffet.
<<vai:RO-04>>
penso: Ele vai cozinhar no próprio casamento. Desisti de discutir.

@TH-G theo restaurante 10-20 gravidez | A lista de nomes
theo: Eu pensei em Bento.
eu: O cachorro do meu primo.
theo: Você conhece alguém com todos os nomes?
* Infelizmente. <<af+4>>
  theo: Então vamos achar um que ainda não tenha te decepcionado.
* Era um cachorro muito bom. <<af+5>>
  theo: Isso é a favor ou contra?
  eu: Ele comeu um sofá.
  theo: Contra.
=
theo: A assistente social perguntou por que eu quero ser pai. Eu tinha uma resposta pronta.
theo: Aí eu falei que queria ouvir alguém reclamar da minha couve. Ela riu. Anotou.
penso: Todo nome que eu gosto já foi de um cliente ruim.

@TH-E theo restaurante 11-21 casado | A cadeirinha da janela
pede: nasceu pausa:1
~ No Cida, a mesa da janela ganhou uma cadeirinha.
theo: Ele cuspiu a couve.
eu: Triste?
theo: Emocionado. Ele fala o que sente. Puxou a você.
* Deixa eu provar essa couve. <<af+5 lemb:foto_familia>>
  eu: Dá para melhorar.
  theo: SAI DO MEU RESTAURANTE.
* Eu fico com o bebê. Fecha o caixa. <<af+5 lemb:foto_familia>>
  ~ Ele fecha o caixa cantando baixinho. O bebê dorme no terceiro verso.
=
theo: A dona Cida quer saber quando é a vez dela. Eu falei que quinta é dia de avó.
penso: A mesa da janela agora tem uma cadeira pequena.

# ==================== RAFAEL ====================
@RA-01 rafael igreja 10-17 | A rampa da igreja
quem: rafael
chama: Você tem uma trena? A minha sumiu. De novo.
rafael: Estou fazendo uma rampa para a igreja. De graça. O padre pediu.
eu: Você é da igreja?
rafael: Não. Eu passei na porta e ele me viu de capacete.
* Eu seguro essa ponta. <<af+5>>
  ~ É um barbante com nós. Funciona.
  rafael: Três metros e quarenta e dois nós. Perfeito.
* Quantas coisas você faz de graça? <<af+4 f:ra_conta>>
  rafael: Esta, a arquibancada do vôlei, a reforma da minha irmã, um canil. Quatro.
  ~ O telefone dele toca. Ele atende.
  rafael: Cinco.
* Você devia cobrar por isso. <<af+2>>
  rafael: Eu devia. Todo mundo fala. Inclusive quem pede.
=
rafael: Rafael. Se precisar de uma parede no lugar certo, me chama.
rafael: Não. Não me chama. A Marina falou para eu parar de falar isso.
penso: Ele mediu a rampa com um barbante. E ficou certa.

@RA-02 rafael padaria 10-18 | Só um favorzinho
pede: RA-01 pausa:1
~ O Rafael está numa mesa com quatro plantas abertas e um pão intocado.
rafael: Pergunta rápida. Se três pessoas te pedem uma coisa para segunda, qual você faz primeiro?
eu: Qual paga?
rafael: Nenhuma.
* Vou pegar uma e riscar. <<af+7 f:ra_risca>>
  rafael: Ei! Essa é da dona Célia do 402!
  eu: O que ela quer?
  rafael: Um puxadinho na cobertura.
  eu: Pode?
  rafael: ...Não. Nem pode. Obrigado.
* Primeiro come o pão. Depois a gente vê. <<af+6>>
  ~ Ele come em quatro mordidas.
  rafael: Eu não lembrava que estava com fome.
* Já que você está aqui, me dá uma opinião sobre a minha sala? <<af-1 f:ra_pediu>>
  rafael: Claro! Deixa eu só...
  ~ Ele puxa uma quinta folha. Você se sente um pouco mal.
=
rafael: Meu pai é pedreiro. Seu Waldir. Levantou metade deste bairro. Sabe a nossa casa? Falta o reboco do fundo há vinte e dois anos.
rafael: Em casa de pedreiro a parede espera.
penso: Eu quase pedi um favor também.

@RA-A1 rafael parque 10-16 | A Malu manda
quem: rafael
pede: RA-02 pausa:1
chama: Cuidado! Obra em andamento!
~ Uma menina de sete anos manda o Rafael empilhar gravetos. Ele obedece.
rafael: Minha sobrinha. Malu. Ela é a engenheira. Eu sou a mão de obra.
~ "A torre tem que ter elevador", diz a Malu.
* Tenho um barbante. Dá um elevador. <<af+7 f:ra_malu>>
  ~ O elevador sobe uma joaninha. A joaninha vai embora no segundo andar.
  ~ "Ela mora ali", explica a Malu.
* Malu, quanto custa essa obra? <<af+6 f:ra_malu>>
  ~ "Dois sorvetes. Um para mim e um para a obra."
  rafael: Ela cobra melhor que eu.
* Vou ficar só olhando. <<af+4>>
  ~ A torre cai. A Malu aplaude. O Rafael também.
=
rafael: Domingo de manhã é dela. É a única coisa que eu nunca desmarquei.
~ O telefone dele toca. Ele olha. Guarda no bolso.
rafael: Quase nunca.
penso: Sete anos e já manda numa obra. Vou ficar de olho nessa menina.

@RA-03 rafael torre 10-19 | O apartamento sem porta
pede: RA-A1 pausa:1
rafael: Você já foi na minha casa?
eu: Não.
rafael: Ninguém foi. O banheiro não tem porta. Três anos. Tem uma cortina de planta.
eu: Cortina de planta?
rafael: De papel. Uma planta de hospital. É boa, é grande.
* Vamos lá. A gente pendura essa porta hoje. <<af+9 f:ra_porta>>
  ~ A porta está encostada na parede, com o plástico. Leva quarenta minutos. Ela range.
  rafael: Quarenta minutos. Eu devia essa porta para mim há três anos e eram quarenta minutos.
* Por que os outros vêm antes? <<af+8 f:ra_porta2>>
  rafael: Porque os outros ligam. A minha casa não liga.
  eu: E se ela ligasse?
  rafael: Eu falaria "claro, segunda eu resolvo".
* Com essa cortina, o seu banheiro parece um hospital. <<af+3>>
  rafael: Rir ajuda. A UTI fica bem em cima do chuveiro.
=
rafael: Eu fui noivo. Da Fernanda. A gente ia ver apartamento. Faltei em três visitas porque tinha cliente.
rafael: Na terceira ela viu sozinha. E alugou. Sozinha.
penso: Eu também moro num lugar que está sempre quase pronto.

@RA-04 rafael restaurante 10-18 | A nota fiscal
quem: rafael theo
pede: RA-03 f:obra_theo pausa:1
theo: Está aqui. O pagamento do projeto.
rafael: Eu falei que não precisava.
theo: E eu falei que precisava. Alguém me ajuda?
* Rafael, pega o dinheiro. <<af+6 af.theo+3 f:ra_cobra>>
  rafael: Mas ele é meu amigo.
  theo: Por isso eu quero te pagar. Se fosse inimigo eu aceitava de graça.
* Rafael, quanto vale o seu trabalho? <<af+8 af.theo+2 f:ra_cobra>>
  ~ Ele abre a boca. Fecha. Faz conta no ar.
  rafael: Dois mil e oitocentos.
  theo: Eu pus dois mil.
  rafael: ...Então faltam oitocentos.
  theo: ISSO! Olha ele!
* E se virasse um almoço por semana? <<af+3 af.theo-1>>
  theo: Almoço ele já tem. Eu quero que ele tenha porta em casa.
=
~ Ele assina o recibo devagar, como quem assina outra coisa.
<<f:ra_recibo>>
penso: Um querendo pagar e o outro fugindo do dinheiro. No meu trabalho é o contrário.

@RA-05 rafael praca 10-19 | Dois sins no mesmo sábado
quem: rafael marina
pede: RA-04 MA-01 pausa:1
marina: Você prometeu sábado para o cliente E para a Malu.
rafael: Eu achei que dava.
marina: Dá para estar em dois lugares?
rafael: Se for perto.
~ O telefone toca. É o cliente. O Rafael olha para a gente.
* Não vou falar nada. É com ele. <<af+9 f:ra_nao>>
  rafael: Alô. Oi. Então. Sábado... sábado eu não posso.
  ~ Silêncio do outro lado. O Rafael fica branco.
  rafael: Ele falou "tá bom, segunda então". Só isso. TÁ BOM, SEGUNDA ENTÃO.
  marina: Cinco anos eu espero esse telefonema.
* Me dá esse telefone. Alô? Ele não está. <<af-2 f:ra_tomou>>
  rafael: Por que você fez isso?
  eu: Para te ajudar.
  rafael: Agora tem mais uma pessoa decidindo o meu sábado.
* A Malu vai entender. <<af-4 f:ra_cobrou>>
  marina: Não entende, não.
  rafael: Ela entende. Ela fala "tudo bem, tio". É isso que acaba comigo.
=
marina: Sábado é da engenheira. Está na minha agenda. Em vermelho.
<<af.marina+2>>
penso: Eu conheço essa cara. É a minha quando o telefone toca no domingo.

@RA-05G rafael parque 10-16 | O sábado da Malu
pede: RA-05 !f:ra_nao pausa:1
rafael: Eu disse não. Ontem. Sozinho, no banheiro, com a porta fechada.
eu: Para quem?
rafael: Para o cliente. Treinei quatro vezes com o espelho.
* O que você sentiu? <<af+9 f:ra_nao>>
  rafael: Culpa. Depois fome. Depois uma tarde inteira.
* Rafael, só um favorzinho, é rapidinho. <<af+8 f:ra_nao>>
  rafael: Não.
  eu: Nossa.
  rafael: NOSSA.
=
~ A Malu grita da torre de gravetos: "Tio! O elevador!"
rafael: Com licença. Meu sábado está chamando.
penso: Uma tarde inteira sem atender ninguém. Eu fiquei com inveja.

@RA-F rafael praca 10-19 | A casa do seu Waldir
pede: RA-05 f:ra_nao af>=55 pausa:1
~ O Rafael abre uma planta em cima do banco. Está velha nas dobras.
rafael: Eu fiz essa no primeiro ano da faculdade. É a casa do meu pai. Com reboco nos fundos.
rafael: Nunca mostrei para ninguém. Nem para ele.
* O que falta? <<af+8 f:ra_casa>>
  rafael: Nada. Falta eu cobrar dos outros o bastante para pagar isso.
  rafael: Fiz a conta. Quatro projetos pagos. Eu tenho três.
* Essa janela aqui, em cima da pia. <<af+8 f:ra_casa>>
  rafael: Minha mãe lavava louça olhando para um muro. Vinte anos.
  rafael: Ninguém nunca tinha reparado na janela.
=
~ Um mês depois chega uma foto: seu Waldir, de colher na mão, rebocando a própria parede. Sério como numa inauguração.
<<lemb:planta_waldir>>
penso: Eu nunca perguntei quem levantou a casa em que eu cresci.

@RA-S rafael aqui ♥ | Dizer para o Rafael
pede: RA-05 af>=40
~ O Rafael guarda o lápis atrás da orelha. Já tinha outro lá.
*♥ Rafael, eu gosto de você. E não é um favorzinho. <<int>>
  ~ Os dois lápis caem.
  [[f:ra_nao]] rafael: Eu não sei fazer isso devagar. Quando eu gosto, eu viro prestador de serviço.
  [[f:ra_nao]] eu: Eu não quero nada pronto para segunda.
  [[f:ra_nao]] rafael: Eu gosto de você também. Faz um tempo. Eu só não queria que você achasse que as portas e as trenas eram por isso.
  ** [[f:ra_nao]]♥ Namora comigo. E pode dizer não para mim também. <<est:namoro af+8 f:ra_podenao>>
    rafael: Posso?
    eu: Testa. Vamos correr amanhã às seis?
    rafael: Não.
    eu: Viu?
    rafael: Que delícia. Mas para namorar é sim.
  ** [[f:ra_nao]] Eu queria que você soubesse. Ainda não dá para mim. <<af+2 f:ra_espera volta>>
    rafael: Tudo bem. Olha, eu nem me ofereci para resolver.
    eu: Eu reparei.
  [[!f:ra_nao]] rafael: Eu gosto de você. E é por isso que eu tenho que falar uma coisa difícil.
  [[!f:ra_nao]] rafael: Eu ia dizer sim só para não te deixar triste. Eu faço isso com todo mundo. Com você eu não quero fazer.
  [[!f:ra_nao]] eu: Obrigada por dizer não.
  [[!f:ra_nao]] rafael: Foi o mais difícil da semana. Amigos?
  [[!f:ra_nao]] eu: Amigos.
  [[!f:ra_nao]] <<rec>>
* Só vim devolver a trena. <<volta>>
  rafael: MINHA TRENA!

@RA-N1 rafael sorvete 11-20 namoro | Um encontro, sem obra
pede: pausa:1
rafael: Eu trouxe uma lista de assuntos que não são obra.
eu: Lê.
rafael: Um: sorvete. Dois: a Malu. Três... aqui eu já tinha escrito "marquise".
* Três: qual foi a pior casa que você já viu? <<af+6 eq+2>>
  rafael: Isso é obra.
  eu: É fofoca de obra.
  ~ Ele fala por meia hora. Tem uma escada que dá numa parede.
* Vamos só tomar o sorvete. Em silêncio. <<af+6 eq+3>>
  rafael: Eu fiquei dez minutos sem resolver nada.
  eu: Como foi?
  rafael: O sorvete tem coco. Eu tomo este sorvete há seis anos e nunca tinha sentido o coco.
=
rafael: A Malu quer te conhecer de novo. Agora com cargo.
penso: Um encontro inteiro sem ele oferecer para consertar nada.

@RA-N2 rafael casa namoro | A lista da geladeira
pede: RA-N1 pausa:2
~ O Rafael consertou a minha porta, a minha torneira e a minha prateleira. Eu só tinha chamado para jantar.
eu: Rafael. Senta.
rafael: Só falta o rejunte.
eu: Eu não te chamei para isso.
rafael: Eu sei. É que... se eu não estiver fazendo nada, por que você me quer aqui?
* Porque eu gosto de jantar com você. <<af+10 f:ra_senta>>
  ~ Ele fica parado com a espátula na mão.
  rafael: Só isso?
  eu: Só isso.
  ~ Ele senta. O rejunte fica pela metade. Fica assim para sempre. A gente gosta.
* Eu faço junto. Depois a gente janta. <<af+7 f:ra_senta>>
  ~ Ficam os dois de joelhos no banheiro às nove da noite.
  rafael: Isso é romântico?
  eu: Está perigosamente perto.
* Já que você está com a mão na massa, e a janela? <<af-6 f:ra_janela>>
  rafael: Claro. Segunda eu...
  ~ Ele escuta a própria voz.
  rafael: Não. Pera. Isso aqui é o que eu fazia com a Fernanda.
=
rafael: Meu pai demonstrava assim. Consertava a minha bicicleta e ia dormir. Eu achava que todo mundo entendia.
eu: O meu também.
penso: A torneira pode pingar mais uma semana.

@RA-N3 rafael torre 10-19 namoro | O concurso
quem: rafael marina
pede: RA-N2 pausa:2
marina: Ele ganhou o concurso da biblioteca nova. O maior da cidade.
rafael: Eu ainda não aceitei.
marina: ELE AINDA NÃO ACEITOU.
rafael: Para aceitar, eu tenho que largar os outros nove. Nove pessoas esperando.
* Qual deles você desenharia de graça? <<af+9 f:ra_biblioteca>>
  rafael: ...A biblioteca.
  eu: Então cobra por ela e larga o resto.
  rafael: Você fala como a Marina com cafuné.
* Eu te ajudo a escrever nove mensagens de não. <<af+8 f:ra_biblioteca>>
  ~ A primeira leva uma hora. A nona leva dez segundos: "Não vou conseguir. Obrigado pela confiança."
  rafael: A dona Célia respondeu com um coração.
* Você dá conta dos dez. <<af-5 f:ra_biblioteca>>
  marina: Não dá.
  rafael: Não dou. Olha eu falando. Não dou conta dos dez.
=
marina: Finalmente. Vou chorar no banheiro, com a porta fechada, como uma pessoa normal.
<<af.marina+2>>
penso: Uma biblioteca. Ele falou baixinho, quase pedindo desculpa.

@RA-P rafael aqui ♥ namoro | O pedido
pede: RA-N3 f:alianca pausa:1
~ O Rafael está sem capacete, sem lápis e sem telefone. Você contou.
*♥ Não precisa construir nada. Casa comigo? <<af+10 est:noivado lemb:alianca>>
  rafael: Sim.
  eu: Você não vai pensar?
  rafael: É o primeiro sim da minha vida que eu não preciso revisar.
  ~ Ele mede o meu dedo com barbante. Três nós. Certinho.
* Esquece. Outro dia eu falo. <<volta>>
  rafael: Você está me olhando como se eu fosse uma parede torta.

@RA-C rafael praca 10-19 noivado | Eu desenho o salão
rafael: Eu desenhei o salão. E a tenda. E um banheiro de apoio.
eu: Rafael.
rafael: O banheiro tem porta!
<<vai:RO-04>>
penso: Ele desenhou até o canto onde a gente vai ficar nervoso.

@RA-G rafael parque 10-19 gravidez | Nome de rua
rafael: Pensei em Augusto.
eu: É nome de rua.
rafael: Todo nome é nome de rua. Eu moro nisso.
* Júlia? <<af+4>>
  rafael: É minha irmã. Ela ia ficar insuportável.
* Deixa a Malu escolher. <<af+5>>
  ~ A Malu pensa muito. "Elevador."
  rafael: A gente vai considerar.
=
rafael: Recusei uma obra ontem. O homem falou "mas é só até março". Março é quando nasce.
rafael: Eu falei: em março eu não existo.
penso: Nome de rua, nome de avó, nome de elevador. Estamos indo bem.

@RA-E rafael casa casado | A casa acabada
pede: nasceu pausa:1
~ A nossa casa tem porta em todos os cômodos. O reboco está inteiro. Só o rejunte do banheiro ficou pela metade.
rafael: Eu podia terminar isso hoje.
eu: Podia.
~ O bebê ri no outro quarto.
rafael: Segunda eu resolvo.
* Eu também estou rindo. <<af+5 lemb:foto_familia>>
  rafael: Dessa vez é verdade que não vou.
* Vamos lá no outro quarto. <<af+5 lemb:foto_familia>>
  ~ O móbile em cima do berço é uma casa de papel. Tem uma janela em cima da pia.
=
rafael: Meu pai vem no sábado. Falou que quer ver se a parede está no prumo. Trouxe um presente junto, mas disse que é "só uma coisinha".
penso: A nossa casa está pronta. Só falta o rejunte.
`;
if(typeof module!=='undefined')module.exports=HistoriaAmores;
