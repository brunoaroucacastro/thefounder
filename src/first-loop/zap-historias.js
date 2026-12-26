/* 2.60 · TEXTOS DO ZAP. Aqui só tem história: contatos, mensagens e convites. As regras ficam em zap.js.

   CONTATO   nome, cara (rosto), quando ('sempre', 'lote' = depois do primeiro lote, 'cidade' = depois de virar conhecido, 'nunca' = desligado)
             cancela: resposta quando você avisa que não vai · furou: o que a pessoa manda quando você não aparece
             convites: o que dá para chamar a pessoa para fazer
   CONVITE   id, ic (desenho no calendário), nome, t (o que você escreve; {dia} vira sábado ou domingo), fase mínima do laço (0 conhecido, 1 próximo, 2 de casa)
             dias aceitos (5 sábado, 6 domingo), sim, nao, cena: {foto, t:[...]}
   MENSAGEM  id (nunca repetir nem trocar depois), de, texto: lista de balões
             balão pode ser 'texto' ou {t, foto, local:{id,nome}, quem} (quem = autor, para grupos)
             prazo: dias úteis para responder ({dia} no texto vira o dia certo). Sem prazo, é papo e pode ficar sem resposta
             some: o que a pessoa decide sozinha se o prazo passar
             fase: laço mínimo · se / senao: só aparece se você já fez, ou não fez, algo guardado em "lembra" · semana: a partir de qual semana
             peso: 1 = decisão que não tem volta. O jogo não avisa: a pessoa só digita, para e volta
   OPÇÃO     t: sua resposta · r: balões que a pessoa manda de volta · laco: soma ou tira
             lembra: 'nome' guarda a escolha · comb: {ic,nome,di,cena} vira combinado · efeito: consequência na hora
             depois: {dias, r, laco, efeito} consequência que chega dias mais tarde
   EFEITO    caixa: dinheiro · vendas: {nome,mult,semanas} · seguidores · roupa: id · carta: 1 · equipe: motivação */
const ZapHistorias=(()=>{
 const contatos={
  mom:{nome:'Mãe',cara:'mom',quando:'sempre',cancela:'Tudo bem, meu bem. Guardo um prato.',furou:[{t:'Guardei seu prato até esfriar.',foto:'mesa'}],
   convites:[{id:'almoco',ic:'garfo',nome:'almoço com a mãe',t:'Mãe, posso almoçar aí no {dia}?',dias:[5,6],sim:'Pode? Deve! Vou fazer lasanha.',cena:{foto:'casa',t:['Tinha lasanha para seis pessoas.','Você voltou com três potes.']}},
    {id:'cinema',ic:'pipoca',nome:'cinema com a mãe',t:'Vamos no cinema {dia}?',dias:[5],fase:1,sim:'Vamos! Escolhe um que não tenha tiro.',nao:'Ai, filme eu durmo. Vem almoçar que é melhor.',outro:'Domingo eu tenho feira. Sábado dá?',cena:{foto:'rua',t:['Ela dormiu na metade e jurou que viu tudo.']}}]},
  // o pai entra aqui quando a história dele estiver escrita. Até a revelação, só o primeiro nome, em qualquer texto do jogo
  dono:{nome:'',cara:'',quando:'nunca',convites:[]},
  nilton:{nome:'Seu Nilton',cara:'nilton',quando:'lote',cancela:'Sem problema, chefe. A garrafa fica pra outro dia.',furou:['Passei o café e você não veio. Tomei o seu.'],
   convites:[{id:'cafe',ic:'xicara',nome:'café na fábrica',t:'Seu Nilton, posso passar aí {dia} pra um café?',dias:[5],fase:1,sim:'Pode vir. Mostro a máquina nova.',nao:'Essa semana tá corrido, chefe. Outra hora.',outro:'Domingo a fábrica fecha. Sábado cedo serve?',cena:{foto:'fabrica',t:['Ele sabe o nome de cada máquina.','E tem uma que se chama Sônia.']}}]},
  duda:{nome:'Duda',cara:'duda',quando:'cidade',cancela:'Tá, mas vou cobrar.',furou:['Jogamos com um a menos. Perdemos de lavada.'],
   convites:[{id:'volei',ic:'bola',nome:'vôlei com a Duda',t:'Tem vôlei {dia}?',dias:[5,6],sim:'Sempre tem. Me espera na areia.',cena:{foto:'rua',t:['Você errou o saque. A bola foi parar no mar.']}}]},
  teo:{nome:'Téo',cara:'teo',quando:'cidade',cancela:'Beleza. Treino mais uma semana então.',furou:['Fiquei uma hora segurando a mesa pra você.'],
   convites:[{id:'sinuca',ic:'bola',nome:'sinuca com o Téo',t:'Sinuca no {dia}?',dias:[5,6],sim:'Fechou. Perdedor paga a coxinha.',cena:{foto:'rua',t:['Empate. Os dois pagaram coxinha.']}}]},
  lia:{nome:'Lia',cara:'lia',quando:'cidade',cancela:'Tudo bem. A vitrine espera.',furou:['Escolhi sozinha. Ficou horrível e a culpa é sua.'],
   convites:[{id:'praca',ic:'pipoca',nome:'pipoca com a Lia',t:'Pipoca na praça {dia}?',dias:[5,6],sim:'Oba! Fecho a loja mais cedo.',cena:{foto:'rua',t:['Ela deu nota para a roupa de todo mundo que passou.']}}]},
  ze:{nome:'Zé',cara:'ze',quando:'cidade',cancela:'Sem pressa. Peça velha não estraga.',furou:['Deixei a caixa separada. O gato dormiu dentro.'],
   convites:[{id:'cafe',ic:'xicara',nome:'café com o Zé',t:'Um café no {dia}, Zé?',dias:[5,6],sim:'Bora. Levo um rádio pra você ver.',cena:{foto:'rua',t:['O rádio funcionou por onze segundos.']}}]},
  ro:{nome:'Rô',cara:'ro',quando:'cidade',cancela:'Tranquilo. A mesa vai pra outro.',furou:['Guardei a mesa do fundo a noite toda.'],
   convites:[{id:'prosa',ic:'garfo',nome:'prosa com o Rô',t:'Rô, guarda uma mesa {dia}?',dias:[5,6],sim:'Guardo. A do fundo.',cena:{foto:'rua',t:['Você entrou para um café e saiu às dez da noite.']}}]}
 };
 const LASANHA={foto:'casa',t:['Tinha lasanha para seis pessoas.','Você voltou com três potes.']};
 const mensagens=[
  {id:'mom1',de:'mom',texto:['Oi, meu amor. Você almoçou hoje?'],opcoes:[{t:'Almocei sim, mãe.',laco:1,lembra:'mentiuAlmoco',r:['Que orgulho. Agora bebe água.'],depois:{dias:3,laco:-1,r:['A vizinha viu você comprando salgadinho às três da tarde.','Almoçou, né?']}},{t:'Café conta?',laco:1,r:['CONTA NADA.','Vou aí levar marmita.']},{t:'Tô sem tempo, mãe.',laco:-1,r:['Tá bom. Bjs da mãe 💔']}]},
  {id:'mom2',de:'mom',texto:['Vou no mercado {dia}. Quer que eu leve alguma coisa?','Me fala antes, que depois eu não volto lá.'],prazo:2,opcoes:[{t:'Comida de verdade, por favor.',laco:1,r:['Ai, que alegria. Deixa comigo.'],depois:{dias:2,r:[{t:'Deixei na sua porta. Come hoje!',foto:'bolo'}]}},{t:'Não precisa, mãe.',laco:0,r:['Tá. Se mudar de ideia, fala.']}],some:{laco:0,r:['Você não respondeu, então levei de tudo.',{t:'Tá na sua porta.',foto:'bolo'}]}},
  {id:'mom3',de:'mom',texto:['Domingo tem lasanha. Você vem?','Me fala até {dia}, que eu compro o queijo.'],prazo:2,opcoes:[{t:'Vou!',laco:1,r:['Vou fazer a grande.'],comb:{ic:'garfo',nome:'almoço com a mãe',di:6,cena:LASANHA}},{t:'Esse domingo não dá.',laco:0,r:['Tudo bem. A gente remarca.']}],some:{laco:-1,r:['Comprei o queijo mesmo assim. Congelei.']}},
  {id:'mom4',de:'mom',texto:['Como desliga a lanterna do celular? Tá ligada desde ontem.'],opcoes:[{t:'Desliza de cima pra baixo e toca na lanterninha.',laco:1,r:['CONSEGUI. Você é um gênio.']},{t:'Joga no Google.',laco:-1,r:['O que é jogar no Google?']}]},
  {id:'mom5',de:'mom',fase:1,texto:['Contei pra vizinha que você tem uma empresa. Ela perguntou o que faz.'],opcoes:[{t:'Fala que eu faço {p}.',laco:1,r:['Falei! Ela quer um. Ela não sabe pra quê.']},{t:'Fala que eu mando.',laco:0,r:['Quem manda aqui sou eu.']}]},
  {id:'mom6',de:'mom',texto:[{t:'Fiz bolo de fubá. Sobrou metade.',foto:'bolo'}]},
  {id:'nil1',de:'nilton',texto:['Chefe, acabou o papelão bom da caixa.','Uso um mais simples ou espero chegar? Preciso saber até {dia}.'],prazo:2,opcoes:[{t:'Usa o simples.',laco:0,lembra:'papelaoSimples',r:['Tá certo. Já vou embalando.'],depois:{dias:4,r:['Voltaram umas caixas amassadas.','É o papelão simples, lembra? Você falou que podia.'],efeito:{vendas:{nome:'Caixas amassadas',mult:.96,semanas:1}}}},{t:'Espera o bom.',laco:1,lembra:'papelaoBom',r:['Gosto assim. Vou segurar.'],depois:{dias:3,r:[{t:'Chegou! Ficou bonita, né? Sua escolha.',foto:'palete'}],efeito:{vendas:{nome:'Caixa caprichada',mult:1.04,semanas:1}}}}],some:{laco:-1,r:['Você não respondeu, então esperei o bom.','Paguei o frete mais rápido e pus na sua conta. R$ 60.'],efeito:{caixa:-60}}},
  {id:'nil2',de:'nilton',texto:['Entrou um rapaz novo na linha. Primeiro emprego.','Deixo ele fazer um pedaço do seu lote? Fala até {dia}.'],prazo:2,opcoes:[{t:'Deixa. Todo mundo começa.',laco:2,lembra:'rapaz',r:['Vou contar pra ele que foi você.'],depois:{dias:5,r:['Sabe o rapaz? Achou um defeito que ninguém viu.','Salvou umas trinta peças suas.'],efeito:{caixa:120}}},{t:'Melhor não.',laco:0,r:['Entendo. Fica pra próxima.']}],some:{laco:0,r:['Como você sumiu, botei ele pra varrer.']}},
  {id:'nil3',de:'nilton',texto:['Acabou o café aqui de novo. Terceira garrafa.']},
  {id:'nil4',de:'nilton',se:'rapaz',fase:1,texto:['O rapaz perguntou se pode comprar um {p} parcelado.'],opcoes:[{t:'Dá um pra ele. Por minha conta.',laco:2,r:['Ele não vai acreditar.'],efeito:{caixa:-40}},{t:'Pode parcelar.',laco:1,r:['Fechado. Três vezes.']}]},
  {id:'dud1',de:'duda',texto:['Falta gente pro vôlei no sábado. Vem?','Fecho o time {dia}.'],prazo:2,opcoes:[{t:'Vou! Me espera na areia.',laco:1,r:['Fechou! Se não aparecer, eu te busco.'],comb:{ic:'bola',nome:'vôlei com a Duda',di:5,cena:{foto:'rua',t:['Você errou o saque. A bola foi parar no mar.']}}},{t:'Esse não dá. No próximo?',laco:0,r:['Tá, mas vou cobrar.']}],some:{laco:-1,r:['Fechei o time sem você.']}},
  {id:'dud2',de:'duda',texto:['Ganhei minha primeira partida valendo troféu. O troféu é de plástico.'],opcoes:[{t:'Foto do troféu AGORA.',laco:1,r:['Ele já quebrou.']},{t:'Quanto vale?',laco:0,r:['Valor emocional, conhece?']}]},
  {id:'teo1',de:'teo',texto:['Tô treinando sinuca escondido do Rô. Passa no bar sábado?',{t:'Me fala até {dia}.',local:{id:'bar',nome:'Bar do Rô'}}],prazo:2,opcoes:[{t:'Passo. Quero ver esse treino.',laco:1,r:['Boa. Não conta pro Rô.'],comb:{ic:'bola',nome:'sinuca com o Téo',di:5,cena:{foto:'rua',t:['Empate. Os dois pagaram coxinha.']}}},{t:'Vou contar pro Rô.',laco:0,lembra:'contouRo',r:['Traição. Pura traição.']}],some:{laco:-1,r:['Treinei sozinho. Perdi de mim mesmo.']}},
  {id:'teo2',de:'teo',texto:['Entreguei um pacote seu hoje. A pessoa abriu na porta de tão ansiosa.'],opcoes:[{t:'Que legal! O que ela falou?',laco:1,r:['Falou "finalmente". Achei elogio.']},{t:'Ok.',laco:-1,r:['Ok? Pedalei 9 km pra ouvir ok.']}]},
  {id:'ro1',de:'ro',se:'contouRo',texto:['O Téo treina sinuca escondido e acha que eu não sei.','A mesa fica do lado do balcão.']},
  {id:'lia1',de:'lia',texto:['Uma cliente usou a jaqueta uma semana e quis devolver. O que você faria?'],opcoes:[{t:'Trocaria por crédito na loja.',laco:1,r:['Fiz isso. Ela saiu com duas.']},{t:'Não aceitaria.',laco:0,r:['Hum. Achei meio duro.']}]},
  {id:'lia2',de:'lia',texto:['Chegou coleção nova. Preciso de opinião sincera no sábado. Vem? Me fala até {dia}.'],prazo:2,opcoes:[{t:'Eu passo aí.',laco:1,r:['Oba. Só não seja sincero demais.'],comb:{ic:'camisa',nome:'coleção da Lia',di:5,cena:{foto:'rua',t:['Você votou em catorze casacos. Gostou de dois.']}}},{t:'Não entendo de roupa.',laco:0,r:['Dá pra ver.']}],some:{laco:-1,r:['Perguntei pro manequim. Ele foi mais rápido.']}},
  {id:'ze1',de:'ze',texto:['Meu filho pediu pra trabalhar com tecnologia. Que conselho eu dou?'],opcoes:[{t:'Deixa ele desmontar alguma coisa.',laco:1,r:['Desmontou a TV. Obrigado, eu acho.']},{t:'Que estude bastante.',laco:0,r:['Foi o que eu falei. Ele revirou os olhos.']}]},
  {id:'ze2',de:'ze',texto:['Achei uma caixa de peça antiga. Quer ver no domingo? Guardo até {dia}.'],prazo:2,opcoes:[{t:'Quero! Guarda pra mim.',laco:1,r:['Tá guardado. Embaixo do gato.'],comb:{ic:'caixa',nome:'peças do Zé',di:6,cena:{foto:'rua',t:['Metade não funciona. A outra metade ele não testou.']}}},{t:'Dessa vez passo.',laco:0,r:['Toda peça boa um dia foi velha.']}],some:{laco:-1,r:['Vendi a caixa pra um colecionador. Ele chorou.']}},
  {id:'ro2',de:'ro',texto:['Mudei a receita da coxinha. O Téo parou de falar comigo.'],opcoes:[{t:'Volta pra antiga.',laco:1,r:['Voltei. Ele comeu seis.']},{t:'É só uma coxinha.',laco:-1,r:['SÓ?']}]},
  {id:'ro3',de:'ro',texto:['Sábado tem samba baixinho aqui. Guardo uma mesa? Fecho a lista {dia}.'],prazo:2,opcoes:[{t:'Guarda. Eu vou.',laco:1,r:['Mesa do fundo é sua.'],comb:{ic:'nota',nome:'samba no Rô',di:5,cena:{foto:'rua',t:['O samba era baixinho até a terceira música.']}}},{t:'Essa eu passo.',laco:0,r:['A coxinha vai sentir sua falta.']}],some:{laco:-1,r:['Dei sua mesa pra um casal. Pediram água.']}}
 ];
 return{contatos,mensagens};
})();
if(typeof module!=='undefined')module.exports=ZapHistorias;
