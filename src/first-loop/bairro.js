/* 2.62 · o ano do bairro: estações, festas, o que inaugura aos poucos e o que passa pela cabeça do jogador.
   Condições usam a mesma língua de historia.js, mais: fds>=N (fins de semana vividos na cidade) · aberto:x · abriu:x (abriu neste fim de semana) · festa:x · estacao:x · semfesta */
const Bairro=(()=>{
 const INICIO=[2026,2,2],MESES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
 const data=(w,di)=>new Date(INICIO[0],INICIO[1],INICIO[2]+(Math.max(1,w)-1)*7+di);
 const estacao=w=>{const d=data(w,5),k=(d.getMonth()+1)*100+d.getDate();return k>=1222||k<320?'verao':k<621?'outono':k<922?'inverno':'primavera';};
 const NOMES={verao:'verão',outono:'outono',inverno:'inverno',primavera:'primavera'};
 // festas: sempre no sábado. sab: [mês, qual sábado do mês], -1 é o último
 const FESTAS=[{id:'feira',nome:'Feira da Praça',ic:'garfo',sab:[4,3],onde:'praca'},{id:'maes',nome:'Mesa das Mães',ic:'gente',sab:[5,2],onde:'praca'},{id:'junina',nome:'Festa Junina',ic:'estrela',sab:[6,-1],onde:'praca'},{id:'pipa',nome:'Dia da Pipa',ic:'estrela',sab:[8,2],onde:'orla'},
  {id:'flores',nome:'Festa das Flores',ic:'estrela',sab:[10,1],onde:'praca'},{id:'luzes',nome:'Noite das Luzes',ic:'estrela',sab:[12,3],onde:'praca'},{id:'mar',nome:'Festa do Mar',ic:'estrela',sab:[1,3],onde:'orla'},{id:'carnaval',nome:'Bloco do Caramelo',ic:'nota',sab:[2,2],onde:'praca'}];
 const festa=w=>{const d=data(w,5),m=d.getMonth()+1,n=Math.ceil(d.getDate()/7),ult=d.getDate()+7>new Date(d.getFullYear(),m,0).getDate();return FESTAS.find(f=>f.sab[0]===m&&(f.sab[1]===n||f.sab[1]===-1&&ult))||null;};
 // o que ainda está fechado. min: antes disso nunca · quer: o que você viveu e faz abrir · max: abre de qualquer jeito
 const ABRE=[{id:'bar',nome:'O Bar da Praça',min:2,quer:[],max:2,frase:'O Bar da Praça reabre hoje.',fecha:'Fechado para reforma. O cheiro de coxinha já voltou.'},
  {id:'patinetes',nome:'Os patinetes',min:3,quer:['vendeu'],max:4,frase:'Chegaram patinetes no bairro.'},
  {id:'sorvete',nome:'A sorveteria',min:4,quer:['CL-02'],max:6,frase:'A sorveteria abre hoje.',fecha:'Tapume e uma placa: "Em breve, sorvete". Em breve quando?'},
  {id:'galeria',nome:'A Galeria do Bairro',min:5,quer:['MA-01'],max:7,frase:'A Galeria do Bairro abre as portas.',fecha:'Obra. Dá para ouvir alguém mandando em todo mundo lá dentro.'},
  {id:'pier',nome:'O píer',min:6,quer:['RA-01'],max:8,frase:'O píer está pronto. Já tem gente pescando.',fecha:'Tábua solta. Ainda não dá para pescar aqui.'},
  {id:'samba',nome:'A roda de samba',min:8,quer:['BR-02'],max:10,frase:'Hoje tem samba no coreto pela primeira vez.'}];
 const PORTA={bar:'bar',gallery:'galeria',sorvete:'sorvete'},CENA={bar:'bar',gallery:'galeria'};// porta da rua e cômodo que dependem de cada abertura
 const LUGAR={galeria:'galeria',sorvete:'sorvete',pier:'pier',bar:'bar'};
 const cid=h=>h.cid??={w:null,n:new Set(Object.values(h.ev).map(e=>e.w)).size,ab:{},pe:{}};
 const aberto=(h,id)=>!ABRE.some(a=>a.id===id)||cid(h).ab[id]!=null;
 // chamado uma vez por fim de semana vivido na cidade. vale: função de condição da história
 function entra(h,w,vale,usou){const c=cid(h);if(c.w===w)return c;const velho=c.w==null&&c.n>0;if(velho)for(const a of ABRE)if(c.n>=a.max||usou(a.id))c.ab[a.id]=0;c.w=w;c.n++;
  // uma novidade por fim de semana, e festa não divide o dia com inauguração
  if(festa(w))return c;const L=ABRE.filter(a=>c.ab[a.id]==null&&c.n>=a.min&&(c.n>=a.max||vale(a.quer)));if(L.length)c.ab[L[0].id]=w;return c;}
 const abriu=(h,w)=>ABRE.find(a=>cid(h).ab[a.id]===w)||null;
 const teto=n=>n<=2?2:n<=9?3:4;// quantas cenas cabem num fim de semana
 // ---------- a cabeça do jogador: [id, onde, condição, pensamento]. onde: lugar da história, casa, bar, galeria ou rua (qualquer canto)
 const PENSA=[
  ['r1','rua','fds>=1','Moro aqui faz anos e nunca andei por essa rua de manhã.'],
  ['b0','bar-porta','!aberto:bar','Luz acesa, porta fechada. Semana que vem eu volto.'],
  ['g0','galeria-porta','!aberto:galeria','Uma galeria inteira no fim da rua. Eu nem sabia da obra.'],
  ['s0','sorvete','!aberto:sorvete','Sorveteria. Tomara que abra antes do calor acabar.'],
  ['p0','pier','!aberto:pier','Faltam umas dez tábuas. Alguém devia arrumar isso.'],
  ['s1','sorvete','aberto:sorvete fds>=6','Coco e maracujá. Eu já tenho um pedido de sempre.'],
  ['o1','orla','fds>=1','O mar estava aqui esse tempo todo. A dez minutos do meu notebook.'],
  ['i1','igreja','RA-01','Essa rampa não tem placa com o nome de quem fez.'],
  ['c1','coreto','CL-02','Foi daqui que a gente saiu sem mapa. Eu ainda lembro da casa dos vasos.'],
  ['c2','praca','CL-01','Foi bem aqui que a Clara me fotografou. Eu devia estar com uma cara péssima.'],
  ['c3','farmacia','CL-A1','O apartamento 41 está com a luz acesa. Alguém abriu os envelopes.'],
  ['c4','galeria','CL-04','A parede está vazia. Ainda dá para ver os furos dos pregos.'],
  ['c5','praca','f:cl_magoa !f:cl_reparou','Eu olho para o banco e procuro a Clara. Ela não está.'],
  ['m1','torre','MA-01','O buraco continua aqui. A Marina deve estar contando os dias.'],
  ['m2','orla','MA-05','Meu joelho lembra da corrida com a Marina melhor do que eu.'],
  ['m3','torre','MA-04','Ela trabalhou com febre bem ali. Eu também já fiz isso.'],
  ['t1','bar','TH-01','Tem uma cadeira que eu já considero minha.'],
  ['t2','restaurante','TH-04 !TH-06','Dá para imaginar as oito mesas olhando pela vitrine suja.'],
  ['t3','restaurante','TH-06','Cida, na placa. Toda vez eu leio devagar.'],
  ['t4','bar','TH-A1 !f:reconhece','Hoje não é quinta. Mesmo assim eu procuro o senhor do arroz.'],
  ['a1','parque','RA-A1','A torre da Malu caiu de novo. Ou foi demolição.'],
  ['a2','padaria','RA-02','O Rafael passa aqui todo dia e nunca termina o pão.'],
  ['b1','quadra','BR-01','Eu ainda acho que aquela bola foi dentro.'],
  ['b2','quadra','BR-05','Teve um troféu de verdade aqui. Eu vi.'],
  ['d1','padaria','DA-02','O Daniel deve estar abrindo a marmita agora. Dez para o meio-dia, sempre.'],
  ['d2','escritorio-porta','f:da_time','A luz da mesa do Daniel ficou acesa. Vou fingir que não vi.'],
  ['n1','estudio','NI-05','A porta com o nome da Nina. Dá vontade de bater só para ela abrir.'],
  ['e1','escritorio-porta','fds>=2','É sábado. Eu não vou entrar. Só vou olhar pela janela.'],
  ['q1','banca','f:reconhece','Ele compra o jornal aqui. O mesmo, toda semana.'],
  ['q2','banca','DA-02 !revelado','Um homem de camisa social largou o jornal quando eu cheguei. Que jeito familiar de andar.'],
  ['q3','pier','FA-05','Sem isca e sem peixe. Foi a melhor pescaria da minha vida.'],
  ['q4','pier','f:luto','Eu ainda guardo o lugar do lado.'],
  ['q5','banca','f:luto','O jornaleiro separou o jornal dele. Eu não tive coragem de falar.'],
  ['q6','casa','f:luto','A pedra solta da calçada soltou de novo. Agora sou eu que arrumo.'],
  ['w1','rua','caixa<=1500','Eu estou andando na praça e fazendo conta. Para com isso.'],
  ['w2','rua','eq<30','Semana passada eu não vim. O bairro continuou sem mim.'],
  ['w3','rua','eq>75 fds>=5','Eu passei uma hora inteira sem olhar o celular.'],
  ['w4','rua','equipe','Se um cliente ligar agora, a equipe atende. Eu acho.'],
  ['l1','rua','par','Tenho vontade de contar tudo que eu vejo para {par}.'],
  ['l2','sorvete','ex','A gente vinha aqui. Hoje eu peço outro sabor.'],
  ['l3','casa','est:casado','Tem dois casacos na porta. Eu demorei para me acostumar. Agora estranho quando falta um.'],
  ['l4','casa','gravidez','Eu medi o canto do berço três vezes. Cabe nas três.'],
  ['v1','rua','estacao:outono fds>=2','As folhas da praça mudaram de cor e ninguém me avisou.'],
  ['v2','rua','estacao:inverno','Frio. O Seu Bené está vendendo o dobro de pipoca.'],
  ['v3','rua','estacao:primavera','O bairro inteiro floriu de uma vez. Eu espirrei quatro vezes.'],
  ['v4','rua','estacao:verao fds>=3','Que calor. Quem inventou a reunião de terno nunca veio aqui em janeiro.'],
  ['f1','rua','vem','Já estão pendurando coisa na praça. Sábado que vem tem festa.'],
  ['f2','rua','festa:junina','Cheiro de milho na rua inteira. Eu tinha seis anos da última vez.'],
  ['f3','rua','festa:luzes','Este ano passou voando. Eu comecei no meu quarto.'],
  ['h1','casa','fds>=1 !fds>=2','Um fim de semana inteiro na minha frente. Não sei nem por onde começar.'],
  ['h2','casa','fds>=4','Eu já sei o nome de mais gente aqui do que no meu antigo trabalho.']];
 // pensamento de segunda-feira, na virada da semana. Vale o primeiro que ainda não apareceu
 const SEGUNDA=[['f:cl_faltou !f:cl_presente','A Clara me esperou. Eu sabia que era sábado.'],['f:th_faltou','O Theo guardou um prato para mim. Eu não fui.'],['f:br_faltou','O Breno perguntou por mim no torneio.'],['f:fa4_faltou','Eu procurei uma desculpa para o meu pai. Não achei nenhuma boa.'],
  ['nasceu','Dormi três horas. Foram as três melhores.'],['f:luto','Segunda. O telefone dele ainda está no topo da minha lista.'],['est:casado','Saí de casa sem fazer barulho. Voltei para pegar um beijo.'],['est:namoro','Estou respondendo cliente e sorrindo. Alguém vai perceber.'],
  ['TH-06','O Cida abriu. Eu falei disso para três fornecedores.'],['BR-05','Ainda tem areia no meu tênis.'],['NI-04','Vou pagar o que eu devo para a Nina antes do almoço.'],['MA-04','Eu também tenho que aprender a parar. Depois dessa entrega.'],['RA-03','Alguém aí sabe pendurar uma porta?'],['DA-02','O Daniel deve estar na baia agora, olhando para o relógio.'],
  ['TH-01','Hoje eu vou almoçar sentad{o|a}.'],['CL-01','Procurei a minha foto no Nexus. Ela não postou.'],['eq<35','Trabalhei o fim de semana inteiro. Segunda nem parece segunda.'],['fds>=3','Eu volto para a mesa mais leve do que saí.'],['fds>=1','O bairro é maior do que eu lembrava.']];
 const maiusc=t=>t[0].toUpperCase()+t.slice(1);
 return{data,estacao,NOMES,MESES,FESTAS,festa,ABRE,PORTA,CENA,LUGAR,cid,aberto,entra,abriu,teto,PENSA,SEGUNDA,maiusc,escreve:(w,di)=>{const d=data(w,di);return d.getDate()+' de '+MESES[d.getMonth()];}};
})();
if(typeof module!=='undefined')module.exports=Bairro;
