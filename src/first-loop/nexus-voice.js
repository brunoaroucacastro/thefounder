/* Nexus (1.98): o que as pessoas comentam e o que dá para responder. Cada comentário tem um assunto, e as respostas falam desse assunto. */
const NexusVoice=(()=>{
 // por que não comprou
 const LOST={
  quality:['Vi o {n} de perto e o acabamento me desanimou.','O {n} parece de brinquedo nas fotos. Não levei.','Quase comprei o {n}. Aí reparei no acabamento.','Queria dar o {n} de presente, mas achei mal acabado.'],
  durability:['O {n} não tem cara de quem aguenta minha mochila. Passei.','Já quebrei dois esse ano. O {n} parece que seria o terceiro.','Não comprei o {n} porque achei frágil.','Lá em casa tudo cai no chão. O {n} não ia durar.'],
  performance:['Achei o {n} lento para o que eu faço.','Vi um teste do {n} e ele engasga. Não levei.','Preciso de resposta rápida, e o {n} não me convenceu.','O {n} é fraquinho para o meu uso.'],
  practicality:['O {n} tem passo demais para ligar. Desisti.','Fui ler como usa o {n} e cansei no meio.','Minha mãe nunca ia conseguir usar o {n}.','Queria um de ligar e usar. O {n} não é esse.'],
  versatility:['O {n} não funciona com metade das minhas coisas.','Uso em casa e no trabalho. O {n} só serve para um dos dois.','Perguntei se o {n} pegava no meu aparelho. Não pega.','O {n} só faz uma coisa. Eu precisava de mais.'],
  economy:['Gostei do {n}, mas tem mais barato na rua de baixo.','O {n} não coube no meu mês.','Pelo preço do {n} eu compro dois de outra marca.','Fiz a conta e o {n} ficou de fora.'],
  price:['Gostei do {n}. Do preço, não.','Fui comprar o {n} e fechei a página quando vi o valor.','Se o {n} baixar, eu levo.','Achei caro o {n} pelo que ele faz.','Tava no carrinho. Aí somei o frete.'],
  defect:['Li que o {n} anda dando defeito. Vou esperar.','Um amigo comprou o {n} e devolveu. Nem arrisquei.','Muita gente reclamando do {n}. Deixei pra lá.'],
  stock:['Fui comprar o {n} e acabou. Sério?','Esgotou o {n} bem na minha vez.','Alguém sabe quando volta o {n}?'],
  later:['Gostei do {n}, mas o meu ainda funciona.','O {n} é bonito. Vou esperar o salário cair.','Salvei o {n} aqui pra decidir no fim de semana.','Mostrei o {n} lá em casa. Ainda estão votando.','Quero ver o {n} na mão de alguém antes de comprar.','Entre o {n} e outro. Ainda não escolhi.']};
 // [de graça, com custo]
 const ANSWER={
  lost:{
   quality:['As fotos não ajudam mesmo. Acabei de postar um vídeo dele bem de perto.','Me passa o endereço. Mando um pra você olhar de perto.'],
   durability:['Derrubei o meu da mesa dez vezes e filmei. Quer ver?','Leva com um ano de troca garantida. Se quebrar, o prejuízo é meu.'],
   performance:['Gravei um teste de velocidade sem corte. Te mando?','Usa uma semana. Se achar lento, devolvo tudo e pago o frete.'],
   practicality:['É ligar e usar, eu que expliquei mal. Fiz um vídeo de vinte segundos.','Te mando um já configurado. É só tirar da caixa.'],
   versatility:['Com o que você quer usar? Eu testo aqui e te falo.','Mando com o adaptador junto, sem cobrar.'],
   economy:['Dá pra dividir em dez vezes, se ajudar.','Fiz um cupom com seu nome. Vale até domingo.'],
   price:['Dá pra dividir em dez vezes, se ajudar.|Entendo. Se baixar, te aviso aqui.|Que preço ficaria bom pra você?','Fiz um cupom com seu nome. Vale até domingo.|O frete é por minha conta. Fecha?|Faço um desconto pra você hoje.'],
   defect:['Teve defeito, sim. Já mudei a montagem.','Te mando um pra testar. Se falhar, nem precisa devolver.'],
   stock:['Vendeu mais rápido do que eu pensei. Te aviso quando chegar.','Guardei um aqui comigo. Mando pra você hoje.'],
   later:['Sem pressa. Se tiver dúvida, pergunta aqui.|Tranquilo. O que falta pra decidir?|Boa. Depois me conta o que escolheu.','Guardei um cupom pra quando você decidir.|Te empresto um por uma semana, pra você testar.']},
  bad:{
   quality:['Você tem razão sobre o acabamento. É a primeira coisa que vou mudar.','Manda o seu de volta. Troco por um que eu mesmo revisei.'],
   durability:['Ele precisa aguentar mais, concordo. Vou reforçar na próxima versão.','Se quebrar, eu troco. Já estou mandando um reserva.'],
   performance:['Também achei que dava pra ser mais rápido. Estou mexendo nisso.','Me manda o seu. Eu ajusto aqui e devolvo.'],
   practicality:['Dá pra pular metade dos passos. Segura o botão por três segundos.','Te mando um já configurado e fico com esse.'],
   versatility:['Onde você tentou usar? Vou testar ali na próxima versão.','Te mando o adaptador que falta.'],
   economy:['Entendo. A peça é cara, e estou procurando outra.','Te devolvo uma parte do valor. Fica justo?'],
   price:['Entendo. A peça é cara, e estou procurando outra.','Te devolvo uma parte do valor. Fica justo?'],
   defect:['Isso é defeito meu. Vou rever a montagem.','Te mando outro hoje. Pode ficar com esse.']},
  good:{
   quality:['Refiz esse acabamento quatro vezes. Que bom que você reparou!','Vou te mandar uma capinha no mesmo material.'],
   durability:['Pode derrubar. Depois me conta como ficou.','Sua garantia acabou de ganhar mais um ano.'],
   performance:['Essa foi a parte que mais deu trabalho. Valeu!','Te mando a próxima versão antes de todo mundo.'],
   practicality:['A ideia era essa, tirar da caixa e usar.','Te mando mais um, pra alguém sem paciência que você conheça.'],
   versatility:['Em quantos lugares você já usou? Fiquei curioso.','Te mando um cabo extra pra deixar no trabalho.'],
   economy:['Fiz conta até do parafuso pra chegar nesse preço.','Toma um cupom pra quem você indicar.']},
  ask:['Anotei aqui. Se sair, você fica sabendo primeiro.','Me conta como seria o seu. Te mando um brinde pela ideia.'],
  rival:['Poxa, que chato. O nosso aguenta bem isso aí.','Te mando o nosso pra você comparar.']};
 const THANKS={good:['Gente, me responderam! Comprem deles.','Agora ganharam um fã.','Já mandei o link no grupo da família.','Assim dá gosto. Vou indicar.'],mid:['Beleza, obrigado por responder.','Tá bom, valeu.','Ok, vou ver.','Entendi. Obrigado.']};
 const FREE=.15,PAID=.35,r2=v=>Math.round(v*100)/100;
 // o ponto fraco do produto que mais pesa para esta pessoa
 function weakOf(s,person){const W=person.weights||{},L=Object.keys(W).filter(a=>W[a]>0&&LOST[a]).sort((a,b)=>W[b]*(5-(s.attributes?.[b]||0))-W[a]*(5-(s.attributes?.[a]||0)));return L[0]||null;}
 const parts=t=>String(t).toLowerCase().split(/[.!?]+/).map(x=>x.trim()).filter(x=>x.length>14);
 // repetida se alguma frase já apareceu nos últimos comentários
 const recent=(s,t)=>{const A=parts(t);return(s.social?.posts||[]).slice(-14).some(p=>p.text===t||p.origin==='consumer'&&parts(p.text).some(x=>A.includes(x)));};
 function lost(s,person,reason,rnd){const w=weakOf(s,person),low=w&&(s.attributes?.[w]||0)<3,topic=reason==='price'?'price':reason==='quality'?'defect':reason==='capacity'?'stock':reason==='fit'?w||'later':reason==='timing'?(low&&rnd('why')<.6?w:'later'):null;if(!topic)return null;
  const L=LOST[topic].map(t=>t.split('{n}').join(s.name)),k=Math.floor(rnd('say')*L.length),text=[...L.slice(k),...L.slice(0,k)].find(t=>!recent(s,t));return text?{topic,text}:null;}
 function topic(s,p){if(p.fan)return['ask'];if(p.rivalFan)return['rival'];const b=s.social?.purchases?.[p.purchaseId];if(!b)return[p.lost||!p.topic?'lost':p.sentiment==='positive'?'good':'bad',p.topic||'later'];return[b.reason==='satisfied'?'good':'bad',b.reason==='price'?'price':b.reason==='execution'?'defect':b.axis];}
 const one=(t,k)=>{const L=t.split('|');let h=7;for(const c of String(k))h=(h*31+c.charCodeAt(0))>>>0;return L[h%L.length];};
 function options(s,p){const[a,b]=topic(s,p),T=b?ANSWER[a]?.[b]||ANSWER[a]?.economy:ANSWER[a];if(!T)return[];return[{id:'free',text:one(T[0],p.id),cost:0,chance:FREE},{id:'paid',text:one(T[1],p.id+'b'),cost:r2(Math.max(10,Math.round((s.price||60)*(a==='good'||a==='ask'?.2:.4)))),chance:PAID}];}
 return{LOST,ANSWER,THANKS,lost,options,recent};
})();
if(typeof module!=='undefined')module.exports=NexusVoice;
