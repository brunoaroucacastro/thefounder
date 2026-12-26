/* 2.62 · ROTEIRO: inaugurações e festas do ano. Mesmo formato de historia.js.
   abre=x: só no fim de semana em que x inaugura · festa=x: só no sábado da festa. As datas moram em bairro.js */
const HistoriaFestas=String.raw`
# ==================== INAUGURAÇÕES ====================
@IN-01 ro bar-porta 10-22 abre=bar | O bar reabre
chama: Abriu! Abriu! Pode entrar!
ro: Quatro meses de reforma. Troquei o balcão, o piso e a minha paciência.
eu: Ficou bonito.
ro: Ficou igual. Só que agora a porta fecha.
* Vou querer a primeira coxinha. <<af+6>>
  ro: A primeira eu comi às seis da manhã. Controle de qualidade. A sua é a segunda.
* Contratou alguém novo? <<af+4>>
  ro: Um cozinheiro, o Theo. E a Nina no balcão. Não discute com nenhum dos dois.
penso: Um bar novo na praça. Agora eu não tenho mais desculpa para jantar biscoito.

@IN-02 kaique praca 10-20 abre=patinetes | Os patinetes
chama: Chegou! Olha isso!
kaique: Espalharam patinete no bairro inteiro! Cinco reais. Eu já caí duas vezes.
* Me ensina a não cair. <<af+6>>
  kaique: Olha para a frente, não para a roda. E não faz igual a mim.
* Prefiro ir a pé. <<af+2>>
  kaique: Você tem quantos anos? Oitenta?
penso: Se eu cair, vai ter foto. Neste bairro sempre tem foto.

@IN-03 bene sorvete 10-20 abre=sorvete | A concorrência gelada
chama: Você também veio espiar?
bene: Sorveteria nova. Bem na época em que eu vendo mais pipoca.
eu: O senhor está preocupado?
bene: Eu? Já provei quatro sabores.
[[CL-02]] ~ Na placa da entrada tem uma foto de quarenta e dois vasos. Eu sei quem tirou.
* E se juntar sorvete com pipoca? <<af+7>>
  ~ Ele fica quieto. Depois tira um caderninho do bolso.
  bene: Doce com sal. Você fala umas coisas.
* Qual é o melhor? <<af+4>>
  bene: Coco. Mas não conta que eu falei bem.
penso: Ele tratou a concorrente melhor do que eu trato os meus.

@IN-04 lia galeria-porta 10-19 abre=galeria | A Galeria abre
quem: lia ze
chama: Entra! A minha loja é a segunda!
lia: Roupa, móvel, açaí, máquina de pelúcia. E o Zé, que conserta o que a máquina de pelúcia quebra.
ze: A minha loja é a primeira. Ela não falou, mas é.
[[MA-01]] ~ A Marina passa com a prancheta, risca a última linha e solta um suspiro de três meses.
* Vou entrar na sua primeiro, Zé. <<af.ze+5>>
  ze: Viu? A primeira.
  lia: Traição na inauguração. Anotei.
* Vou começar pela segunda loja. <<af+5>>
  lia: Bom gosto se reconhece de longe.
  ze: Eu conserto o seu rádio mesmo assim.
penso: Quatro lojas novas de uma vez. Eu demorei um ano para abrir uma.

@IN-05 antonio pier 10-18 abre=pier | Tábua por tábua
chama: Pode pisar! Agora aguenta!
antonio: O píer ficou fechado dois verões. O Presidente e eu estávamos sem programa.
[[RA-01]] antonio: Foi aquele arquiteto da rampa. Veio de noite, para ninguém pagar.
[[!RA-01]] antonio: O bairro fez vaquinha. Eu dei a prancha do meio.
* Qual tábua é a sua? <<af+6>>
  antonio: A que range. Pedi para deixar assim. Eu gosto de saber quando chega alguém.
* Já dá para pescar? <<af+4>>
  antonio: Dá. O peixe é que ainda não foi avisado.
penso: Quando a empresa apertar, eu venho sentar aqui.

@IN-06 bene coreto 17-23 abre=samba | A primeira roda
chama: Chega mais, que falta palma!
bene: Eu ofereci pipoca para três músicos. Vieram nove.
* Eu bato palma. <<af+6>>
  ~ Eu entro no tempo errado. O surdo muda o tempo para me acompanhar.
* Eu fico na pipoca. <<af+4>>
  bene: Alguém tem que ficar. Mas o pé está batendo, eu estou vendo.
[[BR-02]] ~ O Breno chega com um pandeiro que ele jura que sabe tocar.
penso: Sábado à noite eu costumava responder e-mail.

# ==================== FESTAS ====================
@FE-01 lia praca 10-21 festa=feira | Feira da Praça
quem: lia ze
chama: Tem banca sobrando! Vai querer?
lia: Todo mundo vende uma coisa que fez em casa. Eu trouxe pano de prato.
ze: Eu trouxe um liquidificador que toca rádio.
eu: De propósito?
ze: Hoje, sim.
* Vou montar uma banca com o meu produto. <<af+4 seg+20 vendas:Feira_da_Praça:1.05:1>>
  ~ Em duas horas eu escuto mais opinião do que em um mês de Nexus. Uma senhora pergunta se serve para gato.
  lia: E serve?
  eu: Falei que ia pesquisar.
* Hoje eu só quero comprar. R$ 25. <<af+7 af.ze+3 eq+4 caixa-25>>
  ~ Levo um pano de prato com um limão bordado. O limão está sorrindo.
penso: Aqui a pessoa olha na minha cara quando fala do preço. Devia ser sempre assim.

@FE-02 mae praca 11-19 festa=maes | Mesa das Mães
chama: Guardei lugar para você!
~ Uma mesa só atravessa a praça. Cada mãe trouxe um prato e uma reclamação.
mae: Senta do meu lado. A dona Célia trouxe foto do neto. Eu trouxe foto do seu site.
* Mãe, quero te apresentar para todo mundo. <<mae+8 eq+4>>
  ~ Eu ando com ela banca por banca. Ela aperta a mão de todos e diz "eu que fiz".
* Trouxe uma coisa para você. R$ 60. <<mae+7 eq+3 caixa-60>>
  ~ É uma caixa de lápis de cor. Ela passa o dedo em cima, um por um, e fecha rápido.
  mae: Eu nem lembro mais como usa.
* Só posso ficar meia hora. <<mae-4 eq-2>>
  mae: Então come rápido e fala devagar.
penso: Ela mostrou o meu site para a mesa inteira. Eu nunca mostrei para ela como funciona.

@FE-03 ro praca 15-23 festa=junina | Festa Junina
quem: ro duda
chama: Olha a cobra!
duda: É mentira!
ro: Preciso de um voluntário para a barraca do beijo.
duda: Ninguém quer beijar ninguém, Rô. Vira barraca do abraço.
ro: Abraço vende?
* Eu abro a fila. Quanto é o abraço? <<af+6 af.duda+4 eq+5>>
  ~ Dois reais. Em meia hora a fila chega no chafariz. Tem gente que paga duas vezes.
* Vou pular a fogueira. <<af.duda+7 eq+4>>
  ~ Eu pulo. A minha barra da calça volta com cheiro de fumaça.
  duda: Nota sete. Perdeu ponto pelo grito.
* Vou ficar no milho. R$ 10. <<af+5 eq+3 caixa-10>>
  ro: Manteiga é por sua conta. O colesterol também.
[[par]] ~ Alguém me passa um bilhete do correio elegante. Conheço a letra de {par}.
penso: Eu ri tanto que a barriga doeu. Não lembro da última vez.

@FE-04 kaique orla 10-18 festa=pipa | Dia da Pipa
quem: kaique duda
chama: Segura aqui a linha! Rápido!
kaique: Regra do dia: caiu, conta uma coisa que deu errado na vida. Aí pode subir de novo.
* Eu começo. Meu primeiro protótipo. <<af+7 af.duda+3 eq+4>>
  eu: Desmontou na minha mão. Na frente do espelho, eu ensaiando a venda.
  kaique: Você ensaia no espelho?
  duda: Todo mundo ensaia no espelho, Kaique.
* A minha não vai cair. <<af+4 eq+3>>
  ~ Cai em oito segundos. Dentro do quiosque.
  kaique: Conta uma coisa que deu errado.
  eu: Isso.
penso: Lá de cima deve dar para ver o escritório. Daqui eu nem lembrei dele.

@FE-05 carol praca 10-20 festa=flores | Festa das Flores
quem: carol antonio
chama: Escolhe uma muda! É de graça!
carol: Cada pessoa planta uma no canteiro e escreve um nome na plaquinha. Pode ser qualquer nome.
antonio: A minha se chama Vice. O Presidente aprovou.
* Vou escrever o nome da empresa. <<af+3 seg+15>>
  carol: Se ela murchar, vai virar notícia.
* Vou escrever o nome da minha mãe. <<af+5 mae+5 eq+3>>
  ~ Eu mando a foto. Ela responde com onze flores e um áudio de choro.
* Vou deixar a plaquinha em branco. <<af+4 af.antonio+3 eq+3>>
  antonio: Bom. Depois ela conta como se chama.
penso: Preciso passar aqui para regar. Preciso mesmo.

@FE-06 bene praca 17-23 festa=luzes | Noite das Luzes
quem: bene ro
chama: Faltam cinco minutos!
bene: Todo ano o bairro acende tudo junto. O mais novo de casa aperta o botão.
[[!nasceu]] ro: Este ano não nasceu ninguém. O mais novo no bairro é você, que só começou a sair de casa agora.
[[nasceu]] ro: Este ano o mais novo é o seu. Ele não alcança. Você empresta o dedo.
* Eu aperto. <<af+6 af.ro+4 eq+5>>
  ~ A praça acende inteira. Alguém grita o meu nome. Alguém grita "Fernando".
* Chama a menina ali. Ela merece mais. <<af+8 eq+4>>
  ~ Ela aperta com as duas mãos e continua apertando depois que já acendeu.
[[f:luto]] ~ Uma lâmpada da banca pisca fora do ritmo. Ele teria trazido a escada.
[[!f:luto revelado]] ~ Meu pai está embaixo da árvore, contando quantas lâmpadas queimaram.
penso: Em março eu tinha um notebook e uma ideia. Olha essa praça.

@FE-07 duda orla 10-20 festa=mar | Festa do Mar
quem: duda antonio
chama: Você trouxe barquinho?
duda: Cada um solta um barquinho de papel com um pedido. O mar devolve metade. É tradição.
antonio: O mar é bom pagador.
* Vou pedir um ano bom de vendas. <<af+3 seg+10>>
  ~ O meu volta em dois minutos. O mar não faz investimento.
* Vou pedir mais fins de semana assim. <<af+6 eq+6>>
  ~ Ele passa a arrebentação. A Duda conta até dez e faz silêncio, que é raro.
* Vou fazer o pedido e não contar. <<af+4 af.antonio+3 eq+4>>
  antonio: Isso. Pedido contado perde o selo.
penso: Um barquinho de papel feito de nota fiscal velha. Combina comigo.

@FE-08 breno praca 14-23 festa=carnaval | Bloco do Caramelo
quem: breno juca
chama: O bloco vai sair! Cadê o seu brilho?
breno: O puxador é o cachorro. A gente vai para onde ele for.
juca: Ano passado ele dormiu. Ficamos três horas parados na farmácia. Foi o melhor ano.
* Me dá esse brilho. <<af+7 af.juca+3 eq+6>>
  ~ Vai ter brilho na minha orelha até a Páscoa.
* Eu levo a caixa de som. <<af+6 eq+4>>
  breno: É pesada.
  ~ É muito pesada. O Caramelo escolhe a ladeira.
* Vou olhar daqui da calçada. <<af+2 eq+2>>
  ~ O bloco dá a volta na praça e me engole mesmo assim.
penso: Amanhã eu vou achar confete dentro do notebook.
`;
if(typeof module!=='undefined')module.exports=HistoriaFestas;
