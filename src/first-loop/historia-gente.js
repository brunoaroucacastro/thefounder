/* 2.61 · ROTEIRO: quem é quem. Rosto, rotina na cidade, frases soltas, convites do Zap e a ficha de cada um (a ficha vai para o documento).
   para: gênero do protagonista com quem existe chance de romance. Sem "para", é só amizade ou família. Isso é chance, não é paquera.
   casa: onde a pessoa fica quando não tem cena, em ordem de preferência: [lugar, hora de chegar, hora de sair]
   oi: frases soltas por fase da amizade (0 conhecido, 1 próximo, 2 de casa) · par: quando vocês namoram
   convites: igual ao zap-historias.js. {dia} vira sábado ou domingo */
const HistoriaGente=(()=>{
const gente={
 clara:{nome:'Clara',idade:27,oficio:'ilustradora e fotógrafa',para:'m',cor:'#E36C3E',k:{shirt:'#F2B84B',hair:'#6B3A22',skin:'#DFA77E',pants:'#3D5A80',style:'curly',mulher:true,seed:401},
  rotina:[['praca',10,17],['coreto',10,18],['bar',16,22],['orla',10,18]],
  oi:[['Oi! Espera, a luz está ótima. Pronto. Oi.','Você sabia que tem quarenta e dois vasos naquela rua?'],['Hoje eu fotografei só sapato. Aprendi muito sobre o bairro.','O Theo fez pão. Ficou uma pedra. Eu fotografei a pedra.'],['Abri um envelope hoje. Sozinha. Era a conta de luz e eu sobrevivi.','Você está com a língua para fora de novo.']],
  par:['Faltam poucos dias para terça.','Eu guardei um biscoito para você. Metade.'],
  cancela:'Tá. Obrigada por avisar.',furou:['Esperei meia hora. Fotografei o banco vazio. Ficou boa.'],
  convites:[{id:'mapa',ic:'estrela',nome:'passeio sem mapa com a Clara',t:'Anda comigo sem mapa {dia}?',dias:[5,6],sim:'Direita ou esquerda? Não responde agora.',cena:{foto:'rua',t:['Vocês se perderam três vezes.','Na terceira foi de propósito.']}}],
  ficha:{historia:'Cresceu em seis casas alugadas, sempre nos fundos. A mãe tinha um salão de beleza e, quando o salão apertava, a família encaixotava tudo. O pai trabalhava longe e prometia aparecer. A avó fotografava casamentos e deixou a câmera para ela.',
   personalidade:'Curiosa, engraçada, observa os outros com carinho. Decide caminho na moeda e fica com medo de envelope.',qualidades:'Generosa, atenta, honesta quando perguntada.',defeitos:'Adia conta, some quando está com medo, faz piada para fugir do assunto.',contradicao:'Defende uma vida sem planilha e passa as noites preocupada com dinheiro.',
   ambicao:'Viver de fotografia sem ter que encaixotar a casa de novo. Fazer uma exposição que seja só dela.',afetivo:'Namorou o Igor por três anos. Ele viajava a trabalho e sempre voltava "na semana que vem". Ela terminou por mensagem, da rodoviária, cansada de esperar.',
   inicial:'Ela tira uma foto sua sem avisar, na praça, porque você estava parado. É curiosidade de fotógrafa.',conflito:'Precisa de presença, não de presente. O jogador é medido por aparecer quando disse que ia.'}},
 marina:{nome:'Marina',idade:30,oficio:'gerente de projetos',para:'f',cor:'#3983A3',k:{shirt:'#2F6FA8',hair:'#2B1D16',skin:'#BB805A',pants:'#252D49',style:'long',colete:'#F4AB2D',mulher:true,seed:402},
  rotina:[['orla',10,13],['torre',10,18],['galeria',11,19]],
  oi:[['Bom dia. Cuidado com o cone.','Tenho quatro minutos. Três.'],['O Rafael disse não para alguém ontem. Eu anotei a data.','A Dona Neide precisa de uma correia. Eu preciso de férias. A correia chega antes.'],['Fiquei parada dez minutos hoje. De propósito.','Você almoçou? É uma pergunta, não é uma cobrança. É um pouco cobrança.']],
  par:['Quinta, sete da noite. Está na agenda. Em caneta.','Trouxe sua sacola. Metade dela.'],
  cancela:'Obrigada por avisar antes.',furou:['Esperei os cinco de tolerância. E mais trinta.'],
  convites:[{id:'corrida',ic:'bola',nome:'corrida com a Marina',t:'Corrida na orla {dia}?',dias:[5,6],sim:'Seis e meia. Não é negociável.',cena:{foto:'rua',t:['Ela correu oito quilômetros.','Você correu dois e segurou a água.']}}],
  ficha:{historia:'Saiu de casa aos vinte com uma mala. Aos dezenove contou para a mãe que gostava de mulheres. A mãe respondeu "tá" e, no fim do ano, disse que não ia ter Natal. Teve. O avô, que ensinou mecânica a ela, morreu antes da conversa. Primeiro emprego: a Atlas, onde o dono refez uma conta com ela em vez de demitir.',
   personalidade:'Direta, organizada, irônica. Cuida dos outros resolvendo a vida deles.',qualidades:'Leal, competente, protege quem não sabe se defender.',defeitos:'Controla tudo, compete até no cansaço, não pede ajuda.',contradicao:'Organiza a festa de todo mundo e não acredita que alguém faria uma para ela.',
   ambicao:'Tocar um projeto grande sem desaparecer dentro dele. Fazer a moto do avô andar.',afetivo:'Ficou quatro anos com a Bia, que terminou dizendo que namorar a Marina era assistir a Marina.',
   inicial:'Ela dá uma bronca no Rafael na frente de um buraco e pergunta por que você está rindo.',conflito:'Aprender a ser cuidada. Com você, a disputa é ver quem para primeiro. Ser lésbica faz parte da vida dela e aparece quando a vida pede: na família, no passado, no namoro. O arco é sobre dar a mão.'}},
 theo:{nome:'Theo',idade:29,oficio:'cozinheiro',para:'m',cor:'#48B875',k:{shirt:'#FFF5DF',apron:'#2F8F5B',hair:'#2B1D16',skin:'#BB805A',pants:'#3B3F46',style:'short',seed:403},
  rotina:[['bar',12,22],['praca',10,12]],rotinaCida:[['restaurante',11,22]],
  oi:[['Senta. Em pé eu não sirvo.','Você comeu hoje? Café não conta.'],['Sonhei com cebola de novo. Dessa vez ela ganhou.','A Clara deixou a luz acesa. O fantasma não paga aluguel.'],['Hoje eu estou cansado e estou falando. Olha que evolução.','Tem arroz. Está ótimo. Não fala nada.']],
  par:['Tem toalha molhada na sua cama. Fui eu. Desculpa. Não desculpo as suas.','Segunda está fechada para nós dois.'],
  cancela:'Puxa. Tudo bem. Obrigado por falar.',furou:['Fiz para dois. Comi para dois. Estou falando porque prometi falar.'],
  convites:[{id:'feira',ic:'garfo',nome:'feira com o Theo',t:'Vou na feira com você {dia}?',dias:[5,6],sim:'Vem. Regra: ninguém aperta o tomate.',cena:{foto:'rua',t:['Você apertou um tomate.','Ele pediu desculpa ao tomate.']}}],
  ficha:{historia:'Filho da dona Cida, merendeira por trinta anos. Aprendeu a cozinhar em panela de cem pratos. Contou para a mãe que era gay aos dezessete, na janta, e ela respondeu: "Eu sei. Come, que esfria." Divide o apartamento 41 com a Clara.',
   personalidade:'Caloroso, teimoso, engraçado quando se irrita. Cuida servindo comida.',qualidades:'Presente, trabalhador, grato.',defeitos:'Guarda mágoa em silêncio e espera que os outros percebam.',contradicao:'Pergunta para todo mundo se comeu e quase nunca senta para comer.',
   ambicao:'Abrir o Cida, um lugar pequeno de oito mesas que seja dele. Aceita ajuda de amigo, não aceita dono.',afetivo:'Dois anos com o Murilo, que nunca disse a palavra "namorado". Não quer ser segredo de novo. Quer coisa séria, sem pressa e sem desespero.',
   inicial:'Você pede o prato mais rápido do cardápio. Ele traz esse e outro.',conflito:'Falar antes de doer. E proteger o que é dele quando alguém oferece dinheiro. Com qualquer homem do bairro ele é só amigo, a não ser que o jogador diga outra coisa.'}},
 rafael:{nome:'Rafael',idade:31,oficio:'arquiteto',para:'f',cor:'#8A6AA5',k:{shirt:'#7C5E93',hair:'#4B3020',skin:'#E8B991',pants:'#65432B',style:'cap',cap:'#F4AB2D',oculos:true,seed:404},
  rotina:[['torre',10,18],['parque',10,14],['padaria',10,18],['praca',12,18]],
  oi:[['Você viu uma trena por aí? É amarela. Todas são.','Só um minuto, estou terminando uma coisa. Quatro coisas.'],['A Malu aprovou a rampa. Pediu elevador.','Minha porta do banheiro range. É o som mais bonito da casa.'],['Me pediram um favor e eu falei "vou ver". Vi. Não.','Meu pai perguntou de você. Quer saber se sua parede está boa.']],
  par:['Eu não consertei nada hoje. Só vim.','A Malu te promoveu. Agora você é diretora.'],
  cancela:'Tranquilo! Eu ia oferecer para remarcar.',furou:['Fiquei esperando. Medi o banco. Um e oitenta.'],
  convites:[{id:'torre',ic:'chave',nome:'manhã no parque com o Rafael',t:'Posso ajudar na obra da Malu {dia}?',dias:[5,6],sim:'Pode. Ela vai te dar um cargo.',cena:{foto:'rua',t:['A torre de gravetos chegou a sete andares.','O elevador ficou para a próxima gestão.']}}],
  ficha:{historia:'Filho do seu Waldir, pedreiro que levantou metade do bairro e nunca terminou a própria casa. Primeiro da família a fazer faculdade. Cresceu ouvindo que gente boa ajuda. É tio da Malu, de sete anos, filha da irmã Júlia.',
   personalidade:'Gentil, distraído, prestativo até sumir. Resolve parede, fala pouco de si.',qualidades:'Generoso, paciente, criativo.',defeitos:'Não sabe dizer não. Promete para dois ao mesmo tempo e decepciona os dois.',contradicao:'Organiza a vida e a casa dos clientes e mora num apartamento sem porta no banheiro.',
   ambicao:'Desenhar uma biblioteca pública. E pagar o reboco da casa dos pais com projeto cobrado.',afetivo:'Foi noivo da Fernanda. Faltou a três visitas de apartamento por causa de cliente. Na terceira ela alugou sozinha.',
   inicial:'Ele pede uma trena emprestada enquanto faz uma rampa de graça para a igreja.',conflito:'Descobrir que pode ser querido sem prestar serviço. Arquiteto de quem não para para olhar a própria casa.'}},
 breno:{nome:'Breno',idade:28,oficio:'primo da Duda, faz bico de tudo',cor:'#D6534F',k:{shirt:'#D6534F',hair:'#C99B4B',skin:'#DFA77E',pants:'#1676B9',style:'spike',seed:405},
  rotina:[['quadra',10,18],['bar',16,22]],
  oi:[['Ideia nova: guarda-sol que gira. Não ri.','Você tem um saque bonito. Feio, mas bonito.'],['Gravei um áudio de três minutos para você. Resumindo: oi.','A chave do depósito está comigo. Eu acho.'],['Terminei uma coisa hoje. Pequena. Lavei a louça.','Eu li a inscrição de novo.']],
  cancela:'Poxa! Tá. Vou contar para todo mundo.',furou:['Jogamos com um cone no seu lugar. O cone foi bem.'],
  convites:[{id:'saque',ic:'bola',nome:'treino de saque com o Breno',t:'Me ensina a sacar {dia}?',dias:[5,6],sim:'Eu? Ensinar? Ninguém nunca pediu isso. Vem!',cena:{foto:'rua',t:['Ele explicou o saque por quarenta minutos.','Vocês sacaram duas vezes.']}}],
  ficha:{historia:'Largou três cursos, quatro empregos e sete ideias de negócio. A família conta isso nos almoços.',personalidade:'Barulhento, leal, engraçado para ninguém perguntar o resto.',ambicao:'Terminar uma coisa com o nome dele.',conflito:'Organizar o torneio do bairro até o fim. Ele não aceita emprego com você: amizade ele não quer medir por salário.'}},
 daniel:{nome:'Daniel',idade:33,oficio:'analista da Atlas, depois sua operação',cor:'#505C60',k:{shirt:'#8FA7B8',hair:'#2B1D16',skin:'#865337',pants:'#252D49',style:'short',oculos:true,gravata:'#C0392B',seed:406},
  rotina:[['padaria',10,15],['praca',12,19],['galeria',14,19]],
  oi:[['Trouxe marmita. O café daqui ainda é melhor que o da Atlas.','Sexta-feira na Atlas teve bolo. Era de um concorrente.'],['Refiz a sua conta de frete. Não me pediu. Eu sei.','Existe uma planilha para isso. Eu fiz.'],['Tudo certo. Isso me preocupa.','Meu grampeador sumiu. Não vou comentar onde ele está.']],
  cancela:'Certo. Atualizei a planilha.',furou:['Esperei. Registrei. Seguimos.'],
  convites:[{id:'cafe',ic:'xicara',nome:'café com o Daniel',t:'Café {dia}? Sem falar de trabalho.',dias:[5,6],sim:'Aceito. Vou cronometrar.',cena:{foto:'rua',t:['Vocês aguentaram onze minutos sem falar de trabalho.','É o novo recorde.']}}],
  ficha:{historia:'Seu colega de baia no estágio. Paga o plano de saúde da mãe e por isso não pula.',personalidade:'Seco, preciso, mais carinhoso do que admite.',ambicao:'Construir uma coisa e ver o caminhão sair.',conflito:'Trocar o conforto pela sua empresa, e discordar de você quando for preciso. Vai se aproximando da Nina por causa de uma cláusula.'}},
 nina:{nome:'Nina',idade:32,oficio:'bartender, depois dona de estúdio',cor:'#A484C1',k:{shirt:'#2B2F4A',hair:'#7C2F4E',skin:'#EFC9A7',pants:'#3B3F46',style:'bun',mulher:true,seed:407},
  rotina:[['bar',14,23]],rotinaEstudio:[['estudio',10,19]],
  oi:[['Suco ou conselho?','O cliente da mesa três acha que inventou o limão.'],['Sua embalagem continua feia. Só para constar.','O Daniel esqueceu um grampeador aqui. De novo.'],['Mandei uma cobrança sem pedir desculpa. Estou nas nuvens.','Tem uma porta com o meu nome. Eu passo por ela devagar.']],
  cancela:'Beleza. Você paga o suco da próxima.',furou:['Guardei seu banco. Sentou um homem que fala de criptomoeda.'],
  convites:[{id:'balcao',ic:'xicara',nome:'balcão com a Nina',t:'Guarda um lugar no balcão {dia}?',dias:[5,6],sim:'Guardo. O da ponta, que não range.',cena:{foto:'rua',t:['Ela analisou o rótulo de todas as garrafas.','Salvaram-se duas.']}}],
  ficha:{historia:'Sete anos fazendo produto digital para empresa grande. Saiu depois de pedir autorização para mudar um botão pela quarta vez.',personalidade:'Afiada, justa, não romantiza trabalho.',ambicao:'Um estúdio pequeno, com contrato claro e uma porta.',conflito:'Cobrar sem pedir desculpa. Ela segue independente: presta serviço, não vira sua funcionária.'}},
 pai:{nome:'Pai',apelido:'Tinta',idade:61,oficio:'dono da Atlas Material de Escritório',cor:'#1676B9',k:{shirt:'#C9DAEA',hair:'#A9B0B4',skin:'#DFA77E',pants:'#3B3F46',style:'short',oculos:true,bolso:'#1D4F9E',seed:408},
  rotina:[['banca',10,12],['pier',14,17]],
  oi:[['Já comeu?','Seu cadarço.'],['Li uma coisa sobre a sua área. Não era importante.','A calçada da sua rua tem uma pedra solta. Tinha.'],['Está tudo bem com você. Estou vendo daqui.','Senta um pouco.']],
  cancela:'Está bem. Trabalho é trabalho.',furou:['Fiquei uns vinte minutos. Tudo bem. Aproveitei e arrumei a lixeira.'],
  convites:[{id:'conserto',ic:'chave',nome:'conserto com o seu pai',t:'Pai, me ajuda a arrumar uma coisa {dia}?',dias:[5,6],sim:'Levo as ferramentas.',cena:{foto:'casa',t:['A coisa levou dez minutos para consertar.','Ele ficou a tarde inteira.']}}],
  ficha:{historia:'Não teve pai. Foi ajudante de pedreiro do seu Waldir, vendeu caneta na rua e abriu a Atlas. Uma caneta estourou no bolso da camisa no primeiro dia da fábrica e a mancha nunca saiu. Por isso todo mundo chama ele de Seu Tinta.',personalidade:'Quieto, prático, corrige vírgula. Mostra amor consertando coisas.',ambicao:'Não repetir o que fizeram com ele. Ninguém ensinou o que pôr no lugar.',conflito:'Dizer em voz alta o que ele guarda numa caixa de sapato. O nome dele só aparece na última cena, e quem escreve é o jogador.'}},
 mae:{nome:'Mãe',idade:58,oficio:'aposentada, voltou a pintar',cor:'#D6534F',zap:'mom',k:{shirt:'#E36C3E',hair:'#7E5536',skin:'#DFA77E',style:'bun',mulher:true,seed:20},
  rotina:[['praca',10,16],['galeria',14,18]],
  oi:[['Meu amor! Está magro isso aqui, hein.','Você dormiu? Mentira. Eu te conheço.'],['A vizinha perguntou o que você faz. Eu inventei. Ficou bonito.','Trouxe um pote. Devolve o pote.'],['Pintei até as duas da manhã. Eu! Até as duas!','Fica um pouco. Só um pouco.']],
  ficha:{historia:'Pintava antes de ter filho. A vida foi enchendo e os pincéis foram para o armário.',personalidade:'Doce, curiosa, conta tudo para a vizinha. Traduz o pai para você.',ambicao:'Voltar a pintar sem que vire obrigação.',conflito:'Ter uma vida dela enquanto cuida de vocês dois, e depois sem ele.'}}
};
// quem só passa pela rua uma vez
const passantes={
 noiva:{nome:'Noiva',k:{shirt:'#FFFDF5',trim:'#FFFDF5',pants:'#FFFDF5',shoes:'#D6534F',hair:'#4B3020',skin:'#DFA77E',style:'bun',mulher:true,longa:'#FFFDF5',seed:421}},
 menino:{nome:'Menino',crianca:true,k:{shirt:'#48B875',hair:'#2B1D16',skin:'#865337',style:'short',seed:422}},
 menina:{nome:'Menina',crianca:true,k:{shirt:'#CC79A7',hair:'#4B3020',skin:'#EFC9A7',style:'bun',mulher:true,seed:423}},
 mudanca1:{nome:'Jorge',k:{shirt:'#3983A3',hair:'#4B3020',skin:'#E8B991',style:'bald',seed:424}},
 mudanca2:{nome:'Cláudia',k:{shirt:'#F4AB2D',hair:'#9F3C20',skin:'#EFC9A7',style:'long',mulher:true,seed:425}},
 nervoso:{nome:'Rapaz nervoso',k:{shirt:'#FFF5DF',hair:'#2B1D16',skin:'#BB805A',style:'short',gravata:'#7C5E93',seed:426}},
 cliente_bravo:{nome:'Cliente',k:{shirt:'#8A8F9C',hair:'#7E5536',skin:'#E8B991',style:'short',oculos:true,seed:427}},
 sosia:{nome:'Alguém animado',k:{shirt:'#E47770',hair:'#D5D9D8',skin:'#BB805A',style:'curly',seed:428}},
 fernando:{nome:'Fernando',k:{shirt:'#2F9F73',hair:'#D5D9D8',skin:'#6B4330',style:'bald',oculos:true,seed:429}},
 guru:{nome:'Guru do milhão',k:{shirt:'#252D49',hair:'#2B1D16',skin:'#DFA77E',style:'spike',oculos:true,lente:true,gravata:'#F4AB2D',seed:430}},
 violeiro:{nome:'Violeiro',k:{shirt:'#CE552A',hair:'#4B3020',skin:'#865337',style:'cap',cap:'#9A704C',seed:431}},
 promotor:{nome:'Promotor',k:{shirt:'#D55E00',hair:'#4B3020',skin:'#DFA77E',style:'cap',cap:'#D55E00',seed:432}},
 reporter:{nome:'Repórter',k:{shirt:'#2F6FA8',hair:'#C99B4B',skin:'#EFC9A7',style:'long',mulher:true,seed:433}},
 descalco:{nome:'Homem descalço',k:{shirt:'#97B12B',hair:'#7E5536',skin:'#E8B991',style:'short',seed:434}}
};
// grupos do Zap: quem está em cada um e quando você entra
const grupos={
 g_volei:{nome:'Vôlei de sábado',quando:'f:g_volei',quem:['breno','duda','juca','marina','rafael','clara']},
 g_bar:{nome:'Mesa do fundo',quando:'f:g_bar',quem:['ro','nina','theo','juca','clara']},
 g_obra:{nome:'Obra do Cida',quando:'f:obra_theo',quem:['rafael','theo','clara','marina']},
 g_fam:{nome:'Família',quando:'revelado',quem:['mae','pai']}
};
// lugares da história. x,y em casas do mapa; cena: onde fica; pino: porta que ganha a marca no mapa
const lugares={praca:{cena:'street',x:28,y:21,nome:'na praça, perto do chafariz'},coreto:{cena:'street',x:34,y:23,nome:'no coreto'},banca:{cena:'street',x:37,y:18,nome:'na banca'},padaria:{cena:'street',x:10,y:22,nome:'na calçada da padaria'},farmacia:{cena:'street',x:4,y:22,nome:'no apartamento 41, em cima da farmácia'},
 orla:{cena:'street',x:34,y:39,nome:'no calçadão da orla'},quadra:{cena:'street',x:9,y:42,nome:'na quadra de areia'},pier:{cena:'street',x:29,y:48,nome:'no píer'},igreja:{cena:'street',x:36,y:12,nome:'na porta da igreja'},torre:{cena:'street',x:45,y:12,nome:'em frente à torre de vidro'},'bar-porta':{cena:'street',x:42,y:21,nome:'na porta do Bar da Praça'},'galeria-porta':{cena:'street',x:66,y:24,nome:'na porta da Galeria'},'escritorio-porta':{cena:'street',x:49,y:12,nome:'na porta do seu escritório'},
 parque:{cena:'street',x:15,y:9,nome:'no parque'},ponto:{cena:'street',x:8,y:16,nome:'no ponto de ônibus'},sorvete:{cena:'street',x:57,y:23,nome:'na sorveteria'},restaurante:{cena:'street',x:22,y:35,nome:'no Cida, na rua de baixo'},estudio:{cena:'street',x:43,y:35,nome:'no estúdio da Nina'},
 bar:{cena:'bar',x:3,y:5,nome:'no Bar da Praça'},galeria:{cena:'gallery',x:6,y:5,nome:'na Galeria do Bairro'},casa:{cena:'home',x:6,y:3,nome:'na sua casa'}};
// o que vai parar na caixa do seu pai
const lembrancas={foto_exposicao:'A foto da exposição "Gente Parada"',foto_clara:'A primeira foto da Clara do lado de cá da câmera',chapeu_clara:'O chapéu de uma das doze cidades',chave_neide:'A chave antiga da Dona Neide',cardapio_cida:'O cardápio da primeira noite do Cida',prato_sete:'O prato sete, recortado do cardápio',planta_waldir:'A planta da casa do seu Waldir',foto_torneio:'A foto do Torneio do Breno',cartao_nina:'O primeiro cartão do estúdio da Nina',foto_volei:'Ele com o sapato na mão, na areia',pier:'Uma boia de pesca sem anzol',pombo_mae:'O pombo torto da sua mãe',quadro_mae:'O cartão da exposição da sua mãe',alianca:'A caixinha da aliança',foto_casamento:'A foto do casamento, com a gravata torta',berco:'Um parafuso que sobrou do berço',nascimento:'A pulseirinha da maternidade',foto_familia:'A primeira foto da família nova',nome:'O papel com o nome escrito por você',pena:'Uma pena do Presidente'};
return{gente,passantes,grupos,lugares,lembrancas};
})();
if(typeof module!=='undefined')module.exports=HistoriaGente;
