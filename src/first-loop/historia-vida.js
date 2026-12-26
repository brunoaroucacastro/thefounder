/* 2.61 · ROTEIRO: amigos (Breno, Daniel, Nina), família (pai e mãe) e a vida a dois, igual para qualquer par.
   "pai" é o contato que o jogador chama de Tinta até a mãe contar. O nome dele nunca aparece: quem escreve é o jogador, na FA-08. */
const HistoriaVida=String.raw`
# ==================== BRENO ====================
@BR-01 breno quadra 10-18 | Primeira partida
quem: breno duda
chama: Falta um! Você serve!
breno: Você joga assim sempre ou hoje está tentando me fazer parecer profissional?
eu: Estou facilitando para você não passar vergonha.
breno: Boa. Vou guardar essa frase para quando você perder.
duda: Esse é o Breno, meu primo. Ele fala mais do que saca.
* Entrar na brincadeira. <<af+5>>
  eu: Revanche valendo o quê?
  breno: Coxinha do Rô. Quem perder paga e elogia.
* Perguntar há quanto tempo ele joga. <<af+4>>
  breno: Toda semana, desde moleque. É a única reunião que eu não desmarco.
  eu: E o resto?
  breno: O resto eu ainda estou aprendendo a não desmarcar.
=
breno: Vou te botar no grupo. Aviso logo: é muito áudio.
<<f:g_volei af.duda+1>>

@BR-02 breno quadra 10-18 | Sete ideias
quem: breno
pede: BR-01 pausa:1
eu: Você já me contou umas cinco ideias de negócio.
breno: Sete. Duas eram excelentes.
eu: E por que nenhuma existe?
breno: Ter ideia é divertido. Cobrar cliente e ouvir reclamação porque choveu é outra história.
* Perguntar qual ainda importa. <<af+7>>
  breno: O torneio do bairro. Com inscrição, tabela, troféu de verdade. Não juntar gente e torcer.
* Falar que ele nunca termina nada. <<af-2>>
  breno: Ah, pronto. Minha mãe instalou um microfone em você.
  ~ Ele saca longe demais. A bola vai parar no mar.
  breno: ...O torneio. Esse eu queria ter terminado.
=
eu: Então por que não faz?
breno: Porque agora eu já sei tudo que pode dar errado.
eu: Isso é diferente de não conseguir.
breno: Você está muito filosófic{o|a} para quem está de meia na areia.

@BR-03 breno bar 14-22 | A proposta
quem: breno
pede: BR-02 escritorio af>=20 pausa:2
eu: Preciso de alguém para cuidar de eventos e ações na rua. Pensei em você.
breno: Você está me oferecendo emprego?
* Perguntar o que faria ele aceitar. <<af+6>>
  breno: Nada. E olha que eu estou devendo coxinha para meio mundo.
  breno: Eu quero terminar uma coisa que tenha o meu nome. Uma. Depois você me pergunta de novo.
* Dizer que seria bom trabalhar com um amigo. <<af+3>>
  breno: Seria. Até o dia em que eu medisse cada piada pelo que o chefe vai achar.
  eu: Você acha que eu faria isso?
  breno: Não. Por isso eu prefiro não testar.
* Oferecer mais dinheiro. <<af-3>>
  breno: Você não ouviu, né?
  eu: Ouvi que era pouco.
  breno: Eu não falei que era pouco.
=
breno: Não vou. Mas apareço na inauguração de qualquer coisa sua, se tiver comida.
<<f:torneio>>

@BR-04 breno quadra 10-18 | Tudo ao mesmo tempo
quem: breno
pede: BR-03 pausa:1
breno: Choveu na areia. O patrocinador quer mudar a data. Três times não pagaram. E eu perdi a chave do depósito.
eu: De novo?
breno: Essa é outra chave.
* Oferecer uma ajuda pequena e certa. <<af+6 f:br_ajuda>>
  eu: Me dá uma tarefa. Só uma.
  breno: Liga para os três times. Eu não sei cobrar sem pedir desculpa.
  ~ Você liga. Dois pagam na hora. O terceiro achava que era de graça.
* Dizer que isso é dele e que ele dá conta. <<af+2>>
  breno: Eu queria que você falasse outra coisa. Mas era essa que eu precisava.
* Patrocinar o troféu. <<af+4 caixa-200 f:br_trofeu>>
  breno: É doação ou é empréstimo? Fala agora, na frente da bola.
  eu: É patrocínio. Põe o nome da empresa no troféu.
  breno: Embaixo. Pequeno.
=
eu: Você ainda quer fazer?
breno: Estou com raiva, cansado e com vontade de cancelar. Então eu acho que quero.

@BR-05 breno quadra 10-19 comb | O torneio
quem: breno duda juca rafael
~ Tem bandeirinha, tem fila, tem uma criança chorando e um homem vendendo água morna.
breno: Olha isso. Gente reclamando do juiz. Está perfeito.
rafael: A arquibancada está firme. Eu sentei em todos os lugares.
[[f:torneio_marina]] ~ Na geladeira do quiosque, uma folha azul: quem faz o quê e até quando. Tudo riscado.
[[f:logo_nina]] ~ O cartaz da Nina está em todo poste. A bola do desenho tem a cara do Breno.
[[af.clara>=15]] ~ A Clara anda agachada entre as pernas de todo mundo, fotografando.
[[f:th_provou]] ~ O Theo vende bolinho de feijão. Acaba às onze.
* Jogar no time do Breno. <<af+6 eq+3>>
  ~ Vocês perdem de quinze a quatro. Um dos quatro pontos foi seu.
  breno: Quatro! Eu apostei em dois!
* Ficar no apito. <<af+5 eq+3>>
  ~ Em meia hora você é a pessoa mais odiada da orla. O Breno te traz água morna.
* Falar que ele conseguiu. <<af+6 eq+3>>
  breno: Consegui. E o nome na inscrição é o meu. Vou enquadrar a inscrição.
=
[[f:pai_volei]] ~ Na última fila da arquibancada, em pé, um homem de camisa social bate palma duas vezes. Quando você olha de novo, ele está amarrando o sapato.
duda: Primo. Você terminou uma coisa.
breno: Não fala alto que ela foge.
<<f:br_fim lemb:foto_torneio af.duda+2 af.rafael+2 af.juca+1>>

@BR-05F breno bar 14-22 | O jogo que você perdeu
pede: f:br_faltou !f:br_fim
breno: Você perdeu o torneio.
eu: Eu sei. Desculpa.
breno: Não, eu estou te informando. Tem gente que perdeu na quadra. Você perdeu de casa.
* Pedir para ele contar tudo. <<af+5 f:br_fim lemb:foto_torneio>>
  ~ Ele conta em quarenta minutos. Encena três pontos com saleiro.
* Dizer que vai no próximo. <<af+3 f:br_fim>>
  breno: Vai ter próximo. Escutou? VAI TER PRÓXIMO. Nunca falei isso na vida.

@BR-F breno quadra 10-18 | O segundo sempre é pior
pede: f:br_fim af>=35 pausa:2
breno: Dezoito times. Dezoito. E um patrocinador que eu recusei.
eu: Você recusou dinheiro?
breno: Ele queria trocar o nome para "Copa Cimento Forte". O nome é "Torneio do Breno". Está escrito na inscrição.
* Dar a bola do primeiro torneio, assinada. <<af+7>>
  breno: Você guardou?
  ~ Ele olha para o mar um tempão. Tem areia no olho. Ele explica que é areia.
* Lembrar da proposta de emprego. <<af+5>>
  eu: Quer que eu pergunte de novo?
  breno: Pergunta.
  eu: Quer trabalhar comigo?
  breno: Não. Obrigado por perguntar de novo.

# ==================== DANIEL ====================
@DA-02 daniel padaria 10-15 | Almoço de sempre
pede: produto
chama: Quem diria. Você come.
daniel: A Atlas continua igual. Mudaram o café. Piorou.
eu: E você?
daniel: Eu também. Só que agora tenho uma cadeira que range menos.
eu: Você parece feliz.
daniel: Estou confortável. Não é a mesma coisa.
* Perguntar se ele pensa em sair. <<af+4>>
  daniel: Toda segunda, das oito às oito e quinze. Depois abro o e-mail.
* Falar do Otávio. <<af+4>>
  daniel: Ele fala de você em toda reunião. "Porque a minha cria empreendeu." Ele te ensinou a clicar em três botões.
* Não insistir. <<af+3>>
  daniel: Obrigado. Todo mundo insiste.
=
daniel: O dono perguntou de você. Assim, do nada. No elevador.
[[f:revelado]] eu: O que ele perguntou?
[[f:revelado]] daniel: Se eu sabia se você estava dormindo direito. Achei específico para um dono de empresa.
[[!f:revelado]] eu: O Tinta? Ele pergunta de todo mundo.
[[!f:revelado]] daniel: Não. Não pergunta. E ninguém chama ele de Tinta sem o "seu", só você.

@DA-03 daniel praca 12-19 | A promoção que não veio
pede: DA-02 pausa:2
daniel: Promoveram o cara que chegou depois de mim.
eu: Você falou com o Otávio?
daniel: Falei. Recebi um discurso sobre paciência. Tinha slide.
* Perguntar o que ele faria sem medo. <<af+7>>
  daniel: Construir uma coisa. Resolver problema que existe. Ver o caminhão sair e saber que fui eu.
* Mandar ele pedir demissão. <<af+1>>
  daniel: Eu pago o plano de saúde da minha mãe. Você tinha um quarto e uma ideia. Eu tenho boleto e uma mãe.
  eu: Justo.
* Perguntar se o slide era bom. <<af+4>>
  daniel: Tinha uma montanha. Com uma bandeira.
  eu: Meu Deus.
=
eu: Quando eu tiver uma vaga de verdade, vou te fazer uma proposta.
daniel: De verdade quer dizer com descrição de cargo.

@DA-04 daniel padaria 10-18 | Duas páginas
pede: DA-03 escritorio caixa>=3000 pausa:2
eu: Tenho uma proposta. Operação, estoque, entrega. Salário certo, tarefa certa.
daniel: Você preparou uma descrição de cargo?
eu: Duas páginas.
daniel: Estou emocionado. Você me conhece.
* Leva para casa. Me responde semana que vem. <<af+6 f:da_pensa>>
  daniel: Eu já li. Mas vou levar, porque você ofereceu do jeito certo.
* Preciso saber agora. <<af-3 f:da_pensa>>
  daniel: Então a resposta agora é "preciso pensar". Viu? Rápido.
=
daniel: Uma coisa. Quando der errado, não vale fingir que somos dois amigos no bar.
eu: E você pode discordar de mim.
daniel: Vou discordar bastante.

@DA-04B daniel escritorio-porta 10-18 | O crachá
pede: DA-04 f:da_pensa pausa:1
~ O Daniel está na porta com uma caixa de papelão. Dentro, uma planta, uma caneca e um grampeador.
daniel: O grampeador é meu. Eu tenho a nota.
eu: Isso é um sim?
daniel: Eu pedi demissão ontem. O dono me chamou na sala. Eu fui achando que ia levar bronca.
eu: E aí?
daniel: Ele falou: "Cuida bem de lá". E me deu a mão. Não entendi nada.
* Você entendeu. <<af+6 contrata:daniel f:da_time>>
  [[f:revelado]] eu: É um jeito dele.
  [[f:revelado]] daniel: Jeito de quê?
  [[f:revelado]] eu: De ligar para mim.
* Mostrar a mesa dele. <<af+7 contrata:daniel f:da_time>>
  ~ Ele testa a cadeira. Não range. Ele parece quase desapontado.
=
daniel: Bom dia. São dez horas e já tem três coisas erradas aqui.

@DA-05 daniel escritorio-porta 10-18 | Eu avisei
pede: DA-04B pausa:2
daniel: Eu avisei que esse prazo não fechava.
eu: A venda precisava acontecer.
daniel: E agora tem gente trabalhando no sábado porque você prometeu sem olhar a capacidade.
* Assumir o erro. <<af+8 equipe+4>>
  eu: Você tem razão. Eu falo com o cliente. E com eles.
  daniel: Ótimo. Eu não queria ganhar a discussão. Queria parar de ter a mesma.
* Dizer que ele devia ter insistido. <<af-6 equipe-4 f:da_culpa>>
  daniel: Eu mandei quatro mensagens. Quer o horário?
  ~ Ele tem o horário.
=
daniel: Vou abrir uma planilha.
eu: Claro que vai.
daniel: Duas, se você continuar com esse tom.

@DA-F daniel padaria 10-18 | Aquele quarto
pede: DA-05 af>=35 pausa:2
daniel: Lembra quando você trabalhava naquele quarto?
eu: Lembro do ventilador.
daniel: E da cadeira que parecia montada por uma criança.
[[f:revelado]] eu: Foi meu pai que montou.
[[f:revelado]] daniel: ...Era uma ótima cadeira.
daniel: Eu te vi começar sem saber se ia dar certo. E você me viu anos falando que um dia eu mudava.
eu: Você mudou.
* De prédio, de crachá e de planilha. <<af+6>>
  daniel: E de café. Principalmente de café.
* De vida. <<af+7>>
  daniel: É. Acho que sim.
  ~ Ele fica sem piada por uns dez segundos. É o recorde dele.

# ==================== NINA ====================
@NI-01 nina bar 14-22 | Quase fechando
chama: Cozinha fecha, bar fecha, e você chega.
nina: Você sempre aparece quando o lugar está vazio.
eu: É quando dá para conversar.
nina: Ou quando não tem ninguém para ouvir as suas ideias.
* Perguntar o que ela faria no seu lugar. <<af+5>>
  nina: Trocava a sua embalagem. É feia. Desculpa, você perguntou.
  eu: Feia como?
  nina: Parece remédio para gado.
* Dizer que ela devia cobrar consultoria. <<af+4>>
  nina: Eu cobraria. Com taxa extra para quem fala "é rapidinho".
=
nina: Nina. Quer um conselho ou um suco? O suco é mais barato.
<<f:g_bar>>

@NI-02 nina bar 14-22 | A carreira anterior
pede: NI-01 pausa:1
eu: Você entende de embalagem, de tela, de cliente. O que você fazia antes daqui?
nina: Produto digital. Sete anos. Eu descobria o que a pessoa precisava e explicava para a empresa por que não ia dar para fazer direito.
eu: Sente falta?
nina: De criar, sinto. De pedir autorização para mudar um botão, não.
* Perguntar o que ela queria criar. <<af+6>>
  nina: Coisa pequena. Cardápio, rótulo, placa. Coisa que alguém segura na mão.
* Dizer que ela devia voltar para a área. <<af-1>>
  nina: Claro. E você devia voltar para o estágio.
* Pedir uma opinião honesta sobre a sua empresa. <<af+5>>
  nina: Honesta custa um pão de queijo.
  ~ Ela fala por vinte minutos. Dói e ajuda, mais ou menos na mesma medida.

@NI-03 nina bar 14-22 | A pasta "talvez"
pede: NI-02 pausa:1
nina: Estou pegando uns trabalhos. Cardápio, embalagem, o cartaz do torneio do Breno.
eu: Você está montando um estúdio?
nina: Não chama assim. Estúdio parece aluguel, contador e alguém perguntando do briefing.
* Oferecer um trabalho pago, com escopo. <<af+5 caixa-250 f:ni_trabalho f:logo_nina vendas:Rótulo_novo:1.05:2>>
  nina: Prazo, o que entra, o que não entra e metade antes. Você leu a minha mente ou o meu contrato?
  ~ O rótulo novo fica pronto em uma semana. Ninguém mais lembra de gado.
* Perguntar qual é o próximo passo. <<af+7 f:logo_nina>>
  nina: Uma mesa que não seja a da cozinha. E um contrato que não comece com "minha prima faz mais barato".
* Oferecer dinheiro, sem plano nenhum. <<af-1 f:logo_nina>>
  nina: Guarda isso. Dinheiro sem combinado vira dívida com cara de amizade.

@NI-04 nina bar 14-22 | A oitava versão
quem: nina daniel
pede: NI-03 pausa:1
nina: O cliente pediu a oitava versão. Oito. E falou que gostava da primeira.
[[conhece:daniel]] daniel: Quantas estavam no contrato?
[[conhece:daniel]] nina: Duas.
[[conhece:daniel]] daniel: Então ele te deve seis.
[[conhece:daniel]] nina: Quem é esse e por que ele é tão bonito falando de cláusula?
* Ajudar a escrever a cobrança. <<af+6 af.daniel+2>>
  ~ "Oi! As próximas versões custam tanto. Como prefere seguir?" Ela lê em voz alta. Treina a cara.
  nina: Mandei sem emoji. Estou tremendo.
* Dizer para largar o cliente. <<af-1>>
  nina: Esse cliente é o meu aluguel de março.
* Fazer o papel do cliente para ela treinar. <<af+7 af.daniel+1>>
  eu: Só mais uma versãozinha, Nina, é rapidinho.
  nina: Não.
  eu: Mas a primeira era boa...
  nina: ENTÃO USA A PRIMEIRA, SÉRGIO.
  ~ O bar inteiro aplaude.
=
nina: A parte ruim de trabalhar para si é que você também tem que ser a pessoa chata.

@NI-05 nina estudio 10-19 | Uma porta
quem: nina rafael
pede: NI-04 RA-01 pausa:2
nina: Assinei o aluguel. É minúsculo.
rafael: São onze metros quadrados. Dá para tudo, menos para duas opiniões.
eu: Tem placa?
nina: Tem porta. A placa vem depois.
* Perguntar se ela está com medo. <<af+6>>
  nina: Muito. Mas agora o medo racha o aluguel comigo.
* Dizer que ela conseguiu sozinha. <<af+4>>
  nina: Sozinha, não. Por minha conta. É diferente.
* Dar uma cadeira boa de presente. <<af+7 caixa-180>>
  nina: Como você sabia?
  eu: Você falou da mesa da cozinha umas quinze vezes.
  nina: Ninguém constrói nada sentado em cadeira ruim. Vou pôr isso na placa.
=
nina: O Rafael não me cobrou o projeto.
rafael: Era pequeno!
nina: Eu depositei. Confere aí e fica quieto.
<<f:ni_fim lemb:cartao_nina af.rafael+1>>

@NI-F nina estudio 10-19 | Cliente número um
pede: NI-05 af>=35 pausa:2
nina: Olha a parede.
~ Tem um quadro com uma nota de cinco reais e um guardanapo. No guardanapo, a sua letra.
nina: É a primeira coisa que você me pediu. Um guardanapo escrito "o que você faria no meu lugar?".
* Perguntar o que ela responderia hoje. <<af+7>>
  nina: A mesma coisa. Trocava a embalagem. Mas agora eu falaria com carinho.
* Perguntar por que os cinco reais. <<af+6>>
  nina: Foi a sua gorjeta aquele dia. Eu achei um absurdo.
  eu: Era tudo que eu tinha.
  nina: Eu sei. Por isso está na parede.
[[f:da_time]] ~ Do lado do quadro tem um grampeador. Com etiqueta: "propriedade de D."
[[f:da_time]] nina: Não pergunta.

# ==================== PAI ====================
@FA-04 pai quadra 10-18 comb | Ele veio
quem: pai breno duda
~ Falta meia hora para acabar. Um homem de calça social aparece na areia, com o sapato na mão.
breno: É juiz?
eu: É meu pai.
pai: Não vou jogar muito.
* Passar a bola para ele. <<af+8 f:pai_volei lemb:foto_volei eq+3>>
  ~ Ele saca por baixo, do jeito antigo. A bola passa rente à rede e morre na linha.
  breno: QUEM É ESSE HOMEM?
  pai: Faz tempo que eu não jogo.
  ~ Ele joga vinte minutos. Reclama do joelho nos vinte.
* Arrumar uma sombra e uma água. <<af+7 f:pai_volei lemb:foto_volei eq+3>>
  ~ Ele fica até o fim. Conta os pontos em voz baixa. Conta os seus em voz um pouco menos baixa.
=
pai: Você saca igual à sua mãe.
eu: Isso é bom?
pai: É forte. Não vai aonde quer, mas é forte.

@FA-05 pai pier 10-18 | A infância dele
pede: FA-04 pausa:2
~ Seu pai está sentado no píer. Ele trouxe uma vara de pescar e nenhuma isca.
eu: Você nunca fala de quando era criança.
pai: Não tem muito o que contar.
eu: Você sentia falta de ter um pai?
~ A boia fica parada. Ele olha para ela como se fosse responder por ele.
pai: Sentia. Depois a gente aprende a não esperar.
eu: Às vezes eu achava que você não ligava para mim.
pai: Eu ligava. Eu só sabia uma coisa: não queria repetir o que fizeram comigo. O que pôr no lugar, ninguém me ensinou.
* Pai, eu te amo. <<af+12 f:te_amo lemb:pier>>
  ~ Ele abre a boca. Fecha. Mexe no molinete.
  pai: Eu também.
  ~ Um tempo depois, sem olhar para você:
  pai: Te amo. Pronto. Falei inteiro.
* Encostar o ombro no dele. <<af+8 f:pier lemb:pier>>
  ~ Ele não sai do lugar. Para ele, isso é um discurso.
* Perguntar cadê a isca. <<af+4 f:pier>>
  pai: Não vim pescar.
=
pai: Eu tenho orgulho de você. Devia ter falado antes. Achei que você sabia.
~ Na volta ele aperta um parafuso solto da grade do píer. Com a mão mesmo.

@FA-05B pai pier 10-18 | Outra vez no píer
pede: f:pier !f:te_amo pausa:4
~ Ele está no mesmo lugar. Dessa vez trouxe isca.
pai: Peguei uma sardinha.
eu: Isso é bom?
pai: Para uma sardinha.
* Pai, eu te amo. <<af+12 f:te_amo>>
  pai: Eu ouvi. Eu estava esperando você falar de novo da outra vez, e você perguntou da isca.
  pai: Eu também te amo. Trouxe isca à toa.
* Ficar até escurecer. <<af+6 f:te_amo>>
  ~ Vocês não falam quase nada. Quando ele levanta, põe a mão na sua cabeça, como quando você tinha seis anos.

@FA-06 pai casa gravidez | Ninguém está
pede: f:gravidez semgrav>=5
~ Seu pai chega com uma caixa de ferramentas. O berço está montado errado. Ele não comenta. Desmonta.
pai: Você vai ser {pai|mãe}.
eu: Vou.
pai: Está preparad{o|a}?
eu: Não faço ideia.
pai: Ninguém está.
eu: Tenho medo de não saber fazer direito.
pai: Você vai errar. Eu errei bastante.
* Perguntar se ele acha que foi um bom pai. <<af+6>>
  pai: Eu tentei. E te amei o tempo todo. Mesmo quando você não viu.
  [[f:te_amo]] ~ Vocês se abraçam. É desajeitado. Tem uma chave de fenda no meio. Demora.
  [[!f:te_amo]] ~ Ele aperta um parafuso que já estava apertado.
* Dizer que ele foi. <<af+8>>
  eu: Você foi. Você apareceu.
  pai: Eu ficava na última fila.
  eu: Eu via.
  ~ Ele tira os óculos para limpar. Limpa por muito tempo.
=
~ O berço fica firme. Ele balança três vezes para conferir. Na porta, ele para.
pai: Dorme um pouco. Você está com cara de quem não dorme.
<<f:berco lemb:berco>>

@FA-07 mae casa | A caixa
quem: mae
pede: f:luto
~ Sua mãe está sentada na beira da cama. Tem uma caixa de sapato no colo.
~ Faz seis dias. Foi dormindo. Ele tinha deixado a camisa de quinta separada na cadeira.
mae: Eu achei no armário dele. Atrás das ferramentas.
eu: O que é?
mae: Você.
~ Você abre.
~ O primeiro produto que você vendeu. A caixa amassada num canto, com um bilhete: "reforçar aqui".
[[f:cl_presente]] ~ Um recorte de jornal com o nome da sua empresa. A mesma página que ele lia na foto da Clara.
[[!f:cl_presente]] ~ Um recorte de jornal com o nome da sua empresa. Dobrado e desdobrado muitas vezes.
[[lemb:foto_volei]] ~ A foto do vôlei. Ele com o sapato na mão.
[[f:br_fim]] ~ O papel de inscrição do Torneio do Breno. Ele tinha se inscrito como "reserva".
[[f:th_tinta]] ~ Guardanapos do Bar da Praça. Um por quinta-feira. Em todos: "arroz bom".
[[f:ni_fim]] ~ O cartão da Nina. Atrás, a letra dele: "falar da embalagem".
[[lemb:foto_casamento]] ~ A foto do casamento. Ele está olhando para você, não para a câmera.
~ E o seu crachá de estagiári{o|a}. Com o cordão enrolado.
mae: Ele não sabia falar de você sem parecer que estava dando conselho. Então guardava.
~ No fundo tem uma carta. Uma folha só, tinta azul.
[[f:te_amo]] ~ "Você sabe que eu não sou de escrever. Só queria deixar registrado: tenho orgulho de você. Cuida da sua família. E não esquece de viver também. O berço está firme."
[[!f:te_amo]] ~ "Eu nunca fui bom de dizer o que sentia. Eu via o que você estava construindo, mesmo quando não perguntava. Se um dia você achou que eu não acreditava, me desculpa. Eu acreditava. Eu te amo. Escrevi porque falando eu ia falar de outra coisa."
* Ficar com a sua mãe. <<af+8 f:caixa eq+3>>
  ~ Vocês ficam até a luz mudar de lugar na parede.
* Pedir um tempo sozinh{o|a}. <<af+5 f:caixa eq+2>>
  mae: Fico na cozinha. Vou fazer café. Ele também pedia um tempo.

@FA-08 mae casa casado | O nome
quem: mae par
pede: nasceu f:caixa !f:nome
~ O bebê dorme no berço que não balança. Sua mãe conta os dedinhos de novo, só por garantia.
mae: Você tem muito dele, sabia? Até nas coisas que acha que são só suas.
eu: Eu passei tanto tempo tentando entender o que ele pensava de mim.
mae: Ele pensava em você o tempo todo. Do jeito dele.
par: A gente decidiu o nome.
eu: Decidiu?
par: Você riscou a lista inteira. Eu fui conversar com a sua mãe.
par: Eu quero que ele tenha o nome do seu pai.
~ Você nunca falou esse nome em voz alta perto de ninguém. Você falava Tinta. Depois falava pai.
~ Qual era o nome dele?
<<nome>>
~ {bebe}.
mae: {bebe}. De novo {bebe} nesta casa.
~ Ele abre os olhos. Olha para você com a cara mais séria do mundo.
par: Puxou ao avô.
<<f:nome lemb:nome>>

# ==================== MÃE ====================
@MO-03 mae praca 10-18 | A vida dela
pede: escritorio
~ Sua mãe está num banco da praça, com um caderno no colo. Ela fecha quando te vê.
eu: O que é isso?
mae: Nada. Lista de mercado.
~ A lista de mercado tem um pombo desenhado.
mae: Eu pintava. Antes de você nascer. Depois a vida foi enchendo.
* Perguntar por que ela não volta. <<af+5>>
  mae: Talvez eu volte. Só não quero que vire mais uma obrigação.
* Pedir o desenho do pombo. <<af+6 lemb:pombo_mae>>
  mae: Está torto.
  eu: O pombo também.
  ~ Ela assina no canto. Demora para lembrar como era a assinatura.
=
mae: Você acredita que tem um curso na galeria, de quarta? Eu passei na porta. Três vezes.
<<f:mae_pinta>>

@MO-T mae galeria 11-19 | A turma de quarta
quem: mae clara nina
pede: MO-03 CL-01 NI-01 pausa:2
~ Sua mãe está com tinta no nariz. Ela não sabe.
mae: A professora faltou e essa menina assumiu a aula.
clara: Eu só falei para ninguém apagar nada.
nina: Eu vim entregar um cartaz e ela me deu um pincel.
mae: Eu pintei a praça sem gente. Ficou esquisito. Aí eu pus você.
* Procurar você no quadro. <<af+7>>
  ~ Você é um risquinho laranja, com pressa, no canto.
  mae: Eu ia te pôr sentad{o|a}. Mas não ia parecer você.
* Avisar da tinta no nariz. <<af+5>>
  mae: Desde que horas?
  clara: Desde as duas. Estava lindo. Eu fotografei.
=
mae: Seu pai comprou o pincel. Falou que o velho "estava ruim de segurar". Ele nunca segurou.
<<af.clara+1 af.nina+1>>

@MO-04 mae casa | As histórias
pede: FA-07 pausa:1
mae: Você reorganizou o armário.
eu: Estava bagunçado.
mae: Você reorganizou às quatro da manhã. Seu pai fazia igual. Quando ficava preocupado, consertava coisa que não estava quebrada.
* Pedir mais uma história. <<af+6>>
  mae: O dia em que você nasceu, ele pintou a cozinha. De noite. De azul. Ele não sabia onde pôr a mão.
* Perguntar por que ele nunca contou que era o dono. <<af+6>>
  mae: Você chegou no estágio chamando ele de Tinta. Ele veio para casa e falou: "Ali eu posso ficar perto sem atrapalhar". Achou que você ia trabalhar melhor sem ninguém te tratar diferente.
  mae: E gostou do apelido.
=
eu: Eu achava que não tinha nada dele.
mae: Olha a sua mão.
~ Tem uma mancha azul. Você passou a manhã escrevendo.

@MO-05 mae galeria 11-20 | A exposição da sua mãe
quem: mae nina
pede: f:caixa MO-T MO-04 pausa:3
~ Nove quadros. O último é uma cozinha azul, de noite, com um homem de costas pintando a parede.
mae: Você veio. Mesmo tendo reunião.
eu: Eu desmarquei.
nina: Vendeu tudo, menos esse. Esse ela escondeu a etiqueta.
* Ficar na frente da cozinha azul. <<af+8 f:mae_fim lemb:quadro_mae>>
  mae: Ele teria ficado perto da porta. Com o braço cruzado. Contando quanta gente entrava.
  eu: E depois ia dizer que a moldura podia ser melhor.
  ~ Vocês riem. É a primeira vez que rir dele não dói.
* Perguntar qual é o próximo quadro. <<af+7 f:mae_fim lemb:quadro_mae>>
  mae: O mar. Eu moro aqui há trinta anos e nunca pintei o mar. Estava ocupada.

# ==================== O QUE CADA UM GUARDAVA DO SEU PAI ====================
@TH-Q theo restaurante 11-20 | Quinta-feira
pede: f:caixa f:cida f:th_tinta pausa:1
theo: O senhor da quinta não vem faz um mês. Eu continuo separando o prato.
eu: Theo. Ele era meu pai.
~ O Theo segura a borda do balcão.
theo: O da mancha azul?
eu: Ele guardava os guardanapos. Em todos estava escrito "arroz bom".
theo: ...Ele falava que dava para melhorar.
* Pedir o prato dele. <<af+8>>
  ~ Vocês comem em pé, os dois, no lugar em que ele sentava. Você limpa o prato com pão.
  theo: Toda quinta esse lugar é seu.
* Abraçar o Theo. <<af+8>>
  theo: Ele perguntava se você comia direito. Toda semana. Eu respondia "acho que sim". Eu nem sabia que era você.

@MA-Q marina orla 10-18 | A primeira chance
pede: f:caixa MA-04 pausa:1
marina: Eu soube do dono da Atlas. Fui ao enterro. Você estava na frente e eu não entendi.
eu: Era meu pai.
~ Ela para de andar.
marina: Meu primeiro emprego foi lá. Eu tinha vinte anos e uma mala. Errei uma conta de quarenta mil no segundo mês. Achei que ia para a rua.
marina: Ele sentou do meu lado, refez a conta inteira de caneta e falou: "Errar com capricho já é meio caminho."
* Dizer que nunca ouviu essa frase. <<af+8>>
  marina: Então agora é sua também.
* Rir, porque é a cara dele. <<af+8>>
  marina: Eu repito para todo estagiário. Achava que era minha.

@RA-Q rafael torre 10-18 | O muro da Atlas
pede: f:caixa RA-03 pausa:1
rafael: Meu pai me mandou te entregar isso. Ele está com vergonha de vir.
~ É uma foto velha. Dois moços sem camisa em frente a um muro pela metade. Um deles tem uma caneta no bolso da bermuda.
rafael: O da colher de pedreiro é o seu Waldir. O outro carregou tijolo com ele o verão inteiro, porque não tinha como pagar mais um ajudante. Depois virou dono da fábrica.
* Perguntar o que o seu Waldir lembra dele. <<af+8>>
  rafael: "Era ruim de massa e bom de conta." E que ele falava que ia ter um filho e não ia deixar carregar tijolo.
* Olhar a foto sem falar. <<af+8>>
  ~ Ele tem a sua idade. E a sua língua para fora, de concentração.
  [[f:cl_presente]] rafael: A Clara falou que você faz igual.
=
rafael: O muro está de pé até hoje. Eu fui conferir.

# ==================== VIDA A DOIS ====================
@RO-02 par galeria 11-20 namoro | Dez minutos na vitrine
quem: lia ze
pede: par-n2 !f:alianca pausa:1
lia: Você está olhando essa vitrine faz dez minutos. E ela só tem anel.
ze: Ih.
lia: IH.
* Uma aliança fina. R$ 400. <<[caixa>=400] caixa-400 f:alianca f:al_fina>>
  lia: Bonita. Não grita. Gostei para {par}.
* A maior da vitrine. R$ 2.500. <<[caixa>=2500] caixa-2500 f:alianca f:al_cara>>
  lia: Essa vem com nota fiscal e remorso.
* Zé, você faz uma de fio de cobre? R$ 40. <<[caixa>=40] caixa-40 f:alianca f:al_fio>>
  ~ Ele tira os óculos, põe outros óculos e trabalha por uma hora sem falar nada.
  ze: Tirei o fio do primeiro rádio que eu consertei. Não conta para ninguém que eu chorei.
* Só estava olhando o preço. <<volta>>
  lia: Aham.

@RO-04 par orla 10-20 noivado | Quantos docinhos
pede: par-c !f:festa
par: A gente pode fazer pequeno. Pode fazer grande. Só não quero você devendo para provar alguma coisa.
* Pequeno. Bolo, praia, quem a gente ama. R$ 500. <<[caixa>=500] caixa-500 f:festa f:festa_p eq+3>>
  par: E ninguém de gravata.
  eu: Meu pai vai de gravata.
  par: Só o seu pai de gravata.
* Médio. Todo mundo do bairro. R$ 2.000. <<[caixa>=2000] caixa-2000 f:festa f:festa_m eq+2>>
  par: O Breno vai querer discursar.
  eu: O Breno vai discursar mesmo se for pequeno.
* Grande. Cabe no caixa. R$ 6.000. <<[caixa>=15000] caixa-6000 f:festa f:festa_g>>
  par: Você fez a conta?
  eu: Fiz.
  par: Então vamos dançar até o Rô pedir para parar.
* Grande. A gente se aperta depois. R$ 6.000. <<[caixa>=6000 !caixa>=15000] caixa-6000 f:festa f:festa_g f:estourou eq-5>>
  par: Você fez a conta?
  eu: ...Mais ou menos.
  par: Isso não é um sim.
* Ainda não sei. Vamos pensar mais. <<volta>>
  par: Sem pressa. Eu não vou a lugar nenhum.

@RO-04B par padaria 10-19 noivado | A conta da festa
pede: f:estourou !f:estourou_ok pausa:1
par: Eu vi o extrato. Eu não abri de curiosidade, estava na mesa.
eu: Eu queria que fosse especial.
par: Eu sei. Mas eu não quero lembrar da nossa festa como o mês em que você não dormiu.
* Cortar metade da festa, junt{o|a}s. <<af+7 caixa+2500 f:estourou_ok eq+3>>
  ~ Sai a banda. Sai a escultura de gelo. Fica o Breno com uma caixa de som.
  par: Pronto. Ficou a nossa cara.
* Manter e assumir a conta. <<af-3 f:estourou_ok>>
  par: Tá. Mas da próxima a gente decide antes. Os dois. Combinado?
  eu: Combinado.

@RO-W par coreto 10-20 noivado | O casamento
quem: par pai mae breno nina theo clara marina rafael daniel duda ro
pede: f:festa !f:estourou|f:estourou_ok pausa:2
[[f:festa_p]] ~ Vinte cadeiras emprestadas, nenhuma igual. O mar fazendo barulho de fundo.
[[f:festa_m]] ~ O coreto cheio de flor. O Seu Bené parou o carrinho no lugar do bufê e ninguém reclamou.
[[f:festa_g]] ~ Luz em toda árvore da praça. Tem gente que você nunca viu comendo o seu bolo com muita alegria.
breno: Eu preparei um discurso de vinte minutos.
nina: Eu preparei uma tesoura para o fio do microfone.
[[!par:theo]] ~ O Theo cozinhou para todo mundo e sentou para comer. As duas coisas. Alguém devia fotografar.
[[!par:clara]] ~ A Clara fotografa a dona da padaria chorando, o cachorro, os sapatos. Quase nunca vocês.
[[!par:marina]] ~ A Marina olha o relógio, sorri e guarda o relógio na bolsa.
[[!par:rafael]] ~ O Rafael sentou em todas as cadeiras antes, para conferir.
[[par:marina]] ~ Na terceira fila, uma senhora segura duas bolsas. Quando a Marina passa, ela põe as bolsas no chão e bate palma.
[[par:theo]] ~ A dona Cida trouxe o próprio garfo.
[[par:clara]] ~ A câmera da avó está em cima de uma cadeira, só dela.
[[par:rafael]] ~ A Malu entra na frente, jogando flor com muita força.
~ Seu pai está de gravata. É a mesma do seu primeiro dia de estágio.
mae: Ele deu o nó sete vezes.
pai: Está torto?
* Está ótimo, pai. <<af.pai+5 af+5 eq+4>>
  pai: O seu também. Deixa eu arrumar só isso aqui.
  ~ Ele arruma. Não precisava. Vocês dois sabem.
* Ajeitar a gravata dele. <<af.pai+6 af+5 eq+4>>
  ~ Ele fica parado, olhando por cima da sua cabeça. Engole duas vezes.
=
par: Oi.
eu: Oi.
par: Você está aqui?
eu: Estou aqui.
~ Você está. O celular ficou em casa.
<<est:casado lemb:foto_casamento>>

@RO-05 par casa casado | A notícia
pede: !f:gravidez pausa:3
[[par:clara]] clara: Eu fiz um teste. Fiz três. Eu fotografei os três.
[[par:clara]] eu: E?
[[par:clara]] clara: A gente vai ter um filho.
[[par:rafael]] eu: Rafael. Eu fiz um teste.
[[par:rafael]] ~ Ele larga a trena. A trena enrola sozinha e assusta os dois.
[[par:rafael]] rafael: Fala.
[[par:rafael]] eu: A gente vai ter um filho.
[[par:marina]] ~ Faz um ano que vocês falam disso com a médica. A Marina quis engravidar. Tem uma pasta. O envelope de hoje está em cima da pasta, fechado.
[[par:marina]] marina: Eu não abri. Eu não consigo abrir. Abre você.
[[par:marina]] ~ Você abre.
[[par:marina]] marina: Fala logo ou eu vou organizar alguma coisa.
[[par:marina]] eu: Deu certo. A gente vai ter um filho.
[[par:theo]] ~ Faz um ano que vocês entraram na fila da adoção. Curso, visita, papel, visita. O telefone toca numa terça sem graça nenhuma.
[[par:theo]] theo: Era a assistente social. Tem uma moça grávida que decidiu entregar o bebê para adoção. O juizado chamou a gente. Nasce daqui a uns meses.
[[par:theo]] theo: Eu falei "obrigado" e desliguei. Eu devia ter falado mais coisa?
[[par:theo]] eu: A gente vai ter um filho.
par: Você está feliz?
* Muito. E com medo. <<af+6 f:gravidez>>
  par: Eu também. Acho que cabe os dois.
* Eu preciso sentar. <<af+6 f:gravidez>>
  ~ Vocês sentam no chão da cozinha. Ninguém fala. Ninguém para de sorrir.
=
par: Quem a gente avisa primeiro?
eu: Se eu contar para a minha mãe, o bairro inteiro sabe em nove minutos.
~ Foram seis.

@RO-06 par casa gravidez | Você está aqui?
pede: semgrav>=2
par: Você está aqui, mas a sua cabeça está naquela reunião.
eu: Estou tentando resolver uma coisa.
par: Eu sei. Eu queria falar com você, não com a parte de você que está respondendo e-mail.
* Fechar o computador. <<af+7 eq+5>>
  par: Era bobagem. Eu queria te mostrar um macacão com orelha.
  ~ O macacão tem orelha. Não era bobagem.
* Dez minutos. Eu marco no relógio. <<af+3 eq+1>>
  ~ Em dez minutos você volta. {par} olha o relógio, depois olha você.
  par: Dez. Está bom. Dez eu espero.
* Falar "uhum" sem ouvir. <<af-6 eq-6>>
  par: Eu falei que vou pintar a sala de roxo.
  eu: Uhum.
  par: Pois é.

@RO-PAD breno bar 14-22 gravidez | Padrinho e madrinha
quem: breno nina
pede: BR-02 NI-02 semgrav>=3
eu: Eu queria pedir uma coisa séria para vocês.
breno: Eu já devolvi a coxinha.
* Breno, você aceita ser padrinho? <<af.breno+8 f:pad_breno>>
  breno: Eu? Você tem certeza? Eu perdi a chave do depósito duas vezes.
  eu: Não estou pedindo para você cuidar de chave.
  breno: Então eu aceito. Vou ensinar a criança a sacar melhor que você.
  nina: Justo. Eu vou ser a tia que ensina a reconhecer fonte feia.
* Nina, você aceita ser madrinha? <<af.nina+8 f:pad_nina>>
  nina: Você está me pedindo para ser a adulta responsável?
  eu: Para fazer parte da vida dele.
  nina: Isso eu consigo. "Responsável" é uma palavra forte.
  breno: Justo. Eu vou ser o tio do presente barulhento, que vai embora antes de dormir.
* Os dois. Juntos. <<af.breno+6 af.nina+6 f:pad_breno f:pad_nina>>
  ~ Eles se olham com horror.
  nina: Com ele?
  breno: Com ELA?
  nina: ...Aceito. Alguém tem que ler as instruções.

@RO-07 par praca 10-19 gravidez | Mais um riscado
pede: semgrav>=4
par: Mais um nome riscado.
eu: Esse me lembra uma pessoa complicada.
par: A gente vai chamar de "neném" até a faculdade.
* Talvez a gente esteja procurando no lugar errado. <<af+4>>
  par: E qual é o lugar certo?
  ~ Você não sabe. Mas a pergunta fica com você no caminho de casa.
* Neném é um bom nome. <<af+4>>
  par: "Doutor Neném vai te atender agora."

@RO-N par casa gravidez | Chegou
pede: f:caixa semgrav>=7
~ São quatro e vinte da manhã.
[[par:clara]] clara: Acho que é agora. Pega a mochila. Não a da câmera. Tá, a da câmera também.
[[par:marina]] marina: É agora. A mala está na porta, a rota está no seu celular e eu estou com muito medo.
[[par:rafael]] eu: Rafael. É agora.
[[par:rafael]] rafael: Tá. Tá. Eu ensaiei isso. Por que a porta não abre? A PORTA NÃO ABRE.
[[par:rafael]] eu: É puxando.
[[par:theo]] ~ O telefone toca. O Theo atende antes do segundo toque.
[[par:theo]] theo: Nasceu. Pode buscar. Eles falaram "pode buscar", como se fosse uma encomenda. Cadê meu sapato?
* Respirar. Depois ir. <<af+6>>
* Ir. Respirar no caminho. <<af+6>>
=
~ Às nove e doze alguém põe três quilos e cem no seu colo.
~ Ele tem a testa franzida, como quem já achou um defeito em alguma coisa.
par: Oi, você.
eu: Oi.
~ Lá fora, no banco do corredor, a sua mãe guardou o lugar do lado dela. Pôs uma bolsa em cima. Ninguém sentou.
<<f:nasceu lemb:nascimento>>

@RO-08 par casa casado | Três quilos e novecentos
pede: nasceu f:nome pausa:1
par: Segura ele um pouco? Eu preciso tomar um banho sem ninguém me chamar.
~ Trinta segundos depois:
par: ELE ESTÁ CHORANDO?
eu: Sou eu.
* Cantar o jingle da empresa. <<af+5>>
  ~ Funciona. É assustador como funciona.
* Contar o dia para ele, como numa reunião. <<af+5>>
  eu: Item um: vendemos bem. Item dois: você sujou a minha camisa. Item três: seu avô ia dizer que o tecido é bom.
=
par: E depois a gente dorme. Os dois.
~ {bebe}, do berço, discorda.

@RO-X1 par orla 10-20 namoro|noivado|casado | O lugar vazio
pede: eq<25 pausa:1
par: Sabe quantas vezes a gente se viu este mês?
eu: Três?
par: Uma. E você atendeu o telefone.
par: Eu não quero brigar. Eu quero saber se eu estou esperando você ou esperando um dia que não vem.
* Você não está esperando à toa. Escolhe um dia. <<af+8 eq+15>>
  par: Quarta.
  eu: Quarta. Toda quarta.
  par: Vou acreditar na segunda quarta.
* É uma fase. A empresa precisa de mim agora. <<af-6 eq+3 f:x_fase>>
  par: Você falou isso na fase passada.

@RO-X2 par praca 10-20 namoro | Do jeito certo
pede: f:x_fase eq<25 pausa:3
par: Eu pensei muito em como falar isso.
eu: Pode falar.
par: Eu gosto de você. E cansei de gostar de você na sala de espera.
* Pedir mais uma chance, com data. <<[af>=50] af+3 eq+15 -f:x_fase>>
  par: Uma. Quarta-feira. Sem telefone.
  ~ Você vai na quarta. Vai na outra também.
* Aceitar. <<fim_amor>>
  eu: Você tem razão. Eu queria que você não tivesse.
  par: Eu também. Vai demorar um pouco para a gente rir disso. Mas eu quero rir disso.

@RO-T par aqui namoro | Uma conversa difícil
pede: pausa:1
* Eu acho que a gente devia terminar. <<fim_amor>>
  ~ Demora para alguém falar.
  par: Obrigad@ por falar olhando para mim.
  eu: Desculpa.
  par: Não pede desculpa. Só não some, tá? Daqui a pouco eu consigo ser su@ amig@.
* Deixa. Não era nada. <<volta>>
  par: Tá. Se for alguma coisa, fala.

@RO-EX ex praca 10-19 | Daqui a pouco
pede: pausa:4 !f:ex_paz
ex: Oi.
eu: Oi.
ex: Eu ensaiei uma coisa legal para falar e esqueci.
* Era sobre o tempo? <<af+6 f:ex_paz>>
  ex: Era! "Que calor." Eu ia começar assim.
  ~ Vocês riem. É meio torto. É um começo.
* Eu também sinto falta de conversar. <<af+7 f:ex_paz>>
  ex: Eu também. Só conversar.
  eu: Só conversar.
  ex: Então senta. Você não sabe o que aconteceu com o Breno.
`;
if(typeof module!=='undefined')module.exports=HistoriaVida;
