/* Progressão (1.16): pontos de pesquisa, baralho de peças e de cartas, conquistas, efeitos da empresa,
   rivais, fãs e o livro de deduções. Regras puras: só mudam o estado que recebem. */
const Progress=(()=>{
 const G=typeof GadgetDesign!=='undefined'?GadgetDesign:require('./gadgets.js');
 const R=typeof MarketReach!=='undefined'?MarketReach:require('./market-reach.js');
 const U=G.U,copy=x=>JSON.parse(JSON.stringify(x));
 const ALL_PIECES=U.gridShapes.map((s,i)=>i),STARTER_PIECES=[0,1,2,3,4,5,6,7,9,31,14];
 const ALL_CARDS=['inf','pr','ooh','ugc','seo','soc','email','cont','tv'],STARTER_CARDS=['inf','pr','ooh','ugc'];
 const START_CATS=['headphones','mouse'],RESEARCH_COST=1200,CREDIT_AT=20000;
 const CARD_NAMES={inf:'Influenciador',pr:'Assessoria PR',ooh:'Out of Home',ugc:'UGC',seo:'SEO',soc:'Redes Sociais',email:'E-mail',cont:'Conteúdo',tv:'Televisão'};
 const AXIS=Object.fromEntries(U.axes.map(a=>[a.id,a.name]));
 // Rivais: dois por categoria, cada um com um foco (o atributo em que aposta) e um ritmo de vendas.
 const RIVALS={
  headphones:[{id:'sommax',name:'SomMax',focus:'economy',weak:'durability',rating:3.9,pace:49,color:'#d55e00'},{id:'zuvi',name:'Zuvi',focus:'quality',weak:'economy',rating:4.3,pace:27,color:'#56b4e9'},{id:'fonix',name:'Fonix',focus:'economy',weak:'quality',rating:2.4,pace:22,color:'#8a8f9c',mult:.4,low:true}],
  mouse:[{id:'klik',name:'Klik',focus:'performance',weak:'durability',rating:4.1,pace:42,color:'#cc79a7'},{id:'kora',name:'Kora',focus:'economy',weak:'quality',rating:3.8,pace:32,color:'#009e73'},{id:'clicao',name:'Clicão',focus:'economy',weak:'durability',rating:2.5,pace:20,color:'#8a8f9c',mult:.4,low:true}],
  keyboard:[{id:'teclab',name:'TecLab',focus:'durability',weak:'practicality',rating:4.0,pace:36,color:'#e69f00'},{id:'tipo',name:'Tipo',focus:'versatility',weak:'durability',rating:3.9,pace:24,color:'#0072b2'},{id:'teklado',name:'Teklado',focus:'economy',weak:'quality',rating:2.3,pace:18,color:'#8a8f9c',mult:.4,low:true}],
  speaker:[{id:'boombox',name:'BoomBox',focus:'performance',weak:'practicality',rating:4.0,pace:41,color:'#d55e00'},{id:'nuvem',name:'Nuvem',focus:'practicality',weak:'performance',rating:3.9,pace:28,color:'#56b4e9'},{id:'zumbox',name:'Zumbox',focus:'economy',weak:'durability',rating:2.6,pace:20,color:'#8a8f9c',mult:.4,low:true}]};
 const CAT_PRICE={headphones:129,mouse:99,keyboard:169,speaker:189},FOCUS_MULT={economy:.7,quality:1.35,performance:1.1,durability:1.05,versatility:1,practicality:.9};
 const ADJ={durability:'durável',economy:'barato',quality:'caprichado',performance:'rápido',practicality:'fácil de usar',versatility:'versátil'};
 const WEAK_LINE={durability:(n,p)=>'Meu '+p+' da '+n+' quebrou de novo. Terceiro em um ano.',economy:(n,p)=>'O '+p+' da '+n+' é bom, mas o preço está um absurdo.',quality:(n,p)=>'O acabamento do '+p+' da '+n+' é fraquinho, descascou todo.',performance:(n,p)=>'O '+p+' da '+n+' é lento demais pro que eu preciso.',practicality:(n,p)=>'Configurar o '+p+' da '+n+' é um parto.',versatility:(n,p)=>'O '+p+' da '+n+' só funciona num aparelho. Que raiva.'};
 const allRivals=()=>Object.entries(RIVALS).flatMap(([cat,l])=>l.map(r=>({...r,cat})));
 const ACH=[
  {id:'sold25',icon:'📦',name:'As primeiras 25',text:'Venda 25 unidades no total.',reward:'piece',v:s=>soldAll(s),goal:25},
  {id:'serve3',icon:'💬',name:'Bom de ouvido',text:'Acerte 3 pedidos de clientes seguidos.',reward:'piece',v:s=>s.prog.serve?.best||0,goal:3},
  {id:'combo1',icon:'⛓',name:'Primeiro combo',text:'Faça um combo de cartas numa campanha.',reward:'card',v:s=>Object.keys(s.prog.combos||{}).length,goal:1},
  {id:'sold100',icon:'📦',name:'Cem unidades',text:'Venda 100 unidades no total.',reward:'piece',v:s=>soldAll(s),goal:100},
  {id:'five',icon:'⭐',name:'Cinco estrelas',text:'Receba a primeira avaliação de 5 estrelas.',reward:'piece'},
  {id:'book1',icon:'🔍',name:'Primeira pista',text:'Decifre uma fala no livro.',reward:'piece',v:s=>bookDone(s),goal:1},
  {id:'per3',icon:'👥',name:'Três públicos',text:'Venda para 3 personas diferentes.',reward:'card',v:s=>people(s),goal:3},
  {id:'great3',icon:'📣',name:'Boca no mundo',text:'Faça 3 campanhas bem direcionadas.',reward:'card',v:s=>s.prog.great||0,goal:3},
  {id:'fans10',icon:'💬',name:'Comunidade',text:'Junte 10 posts positivos de clientes no Nexus.',reward:'piece',v:s=>s.prog.fans?.pos||0,goal:10},
  {id:'twoCats',icon:'🗂',name:'Duas frentes',text:'Lance produtos de duas categorias diferentes.',reward:'card',v:s=>new Set(s.prog.cats||[]).size,goal:2},
  {id:'rev50',icon:'💰',name:'R$ 50 mil',text:'Fature R$ 50 mil no total.',reward:'card',v:s=>revAll(s),goal:50000},
  {id:'nv6',icon:'🛠',name:'Nível 3',text:'Leve um produto ao nível 3.',reward:'piece',v:s=>(s.level||4)-3,goal:3},
  {id:'combo4',icon:'⛓',name:'Quatro combos',text:'Descubra 4 combos diferentes.',reward:'piece',v:s=>Object.keys(s.prog.combos||{}).length,goal:4},
  {id:'serve8',icon:'💬',name:'Vendedor nato',text:'Acerte 8 pedidos seguidos.',reward:'piece',v:s=>s.prog.serve?.best||0,goal:8},
  {id:'book4',icon:'🔍',name:'Detetive',text:'Decifre 4 falas no livro.',reward:'piece',v:s=>bookDone(s),goal:4},
  {id:'sold500',icon:'📦',name:'Quinhentas na rua',text:'Venda 500 unidades no total.',reward:'piece',v:s=>soldAll(s),goal:500},
  {id:'pass1',icon:'🏆',name:'Ultrapassagem',text:'Venda mais que um concorrente por 4 semanas.',reward:'piece',v:s=>Object.keys(s.prog.rivals?.passed||{}).length,goal:1},
  {id:'per6',icon:'👥',name:'Seis públicos',text:'Venda para 6 personas diferentes.',reward:'piece',v:s=>people(s),goal:6},
  {id:'rev250',icon:'💰',name:'R$ 250 mil',text:'Fature R$ 250 mil no total.',reward:'piece',v:s=>revAll(s),goal:250000},
  {id:'nv8',icon:'🛠',name:'Nível 5',text:'Leve um produto ao nível 5.',reward:'piece',v:s=>(s.level||4)-3,goal:5},
  {id:'combo8',icon:'⛓',name:'Todos os combos',text:'Descubra os 8 combos.',reward:'piece',v:s=>Object.keys(s.prog.combos||{}).length,goal:8},
  {id:'book12',icon:'🔍',name:'Lê pensamento',text:'Decifre 12 falas no livro.',reward:'piece',v:s=>bookDone(s),goal:12},
  {id:'sold2000',icon:'📦',name:'Duas mil',text:'Venda 2.000 unidades no total.',reward:'piece',v:s=>soldAll(s),goal:2000}];
 // a próxima meta é a mais adiantada entre as três primeiras que faltam
 function nextGoal(s){const P=s.prog;if(!P)return null;const L=ACH.filter(a=>!P.ach[a.id]&&a.v).slice(0,3).map((a,i)=>{const v=Math.min(a.goal,Math.max(0,a.v(s)));return{id:a.id,icon:a.icon,name:a.name,text:a.text,reward:a.reward,v,goal:a.goal,p:v/a.goal,i};});return L.sort((a,b)=>b.p-a.p||a.i-b.i)[0]||null;}
 const week=s=>s.weekly?.reports?.length||0;
 // ---------- evolução pela experiência da empresa (1.96) ----------
 // Antes o quadro seguia só o nível do produto: produto novo voltava para o quadro de iniciante.
 const RIVAL_AT=4,BENCH=[0,4,10];
 const boardStage=s=>{const e=s.marketingExp||0,x=e<3?0:e<8?1:e<15?2:3;/* 2.02: cresce mais devagar; nível do produto adianta no máximo uma fase */return Math.max(x,Math.min(3,x+1,Math.floor(Math.max(0,(s.level||4)-3)/2)));};
 // a cidade de cada campanha: a primeira é neutra, e nunca repete a anterior
 const boardScene=(s,stage=boardStage(s))=>{const e=s.marketingExp||0;if(!s.prog||e<1)return null;const B=R.Board.scenes,at=n=>{const L=Object.keys(B).filter(k=>B[k].min<=stage);return L[Math.floor(hash(s.id+':cena:'+n)*L.length)];};let x=at(e),p=e>1?at(e-1):null;if(x===p){const L=Object.keys(B).filter(k=>B[k].min<=stage);x=L[(L.indexOf(x)+1)%L.length];}return x;};
 // bancada: com mais campanhas no currículo, o produto novo já nasce um nível acima
 const startLevel=s=>4+BENCH.filter((n,i)=>i&&(s.marketingExp||0)>=n).length;
 const devCostNew=s=>s.prog&&(s.generation||1)===1?({5:5500,6:9000}[s.level]||4000):4000;
 // ---------- metas: a mais próxima fica sempre à vista ----------
 const people=s=>new Set([...(s.history||[]).filter(h=>(h.sold||0)>0&&h.clientId).map(h=>h.productId+h.clientId),...((s.sold||0)>0&&s.clientId?[s.productId+s.clientId]:[])]).size;
 const soldAll=s=>(s.history||[]).filter(h=>h.cycle!==s.cycle).reduce((n,h)=>n+(h.sold||0),0)+(s.sold||0);
 const revAll=s=>s.prog?.rev||0,bookDone=s=>Object.values(s.prog?.book||{}).reduce((n,b)=>n+b.filter(x=>x.ok).length,0);
 function hash(k){let h=2166136261;for(const c of String(k)){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}h^=h>>>16;h=Math.imul(h,2246822507);h^=h>>>13;return(h>>>0)/4294967296;}
 function fill(P){P.mat??={v:1,hist:[1]};const R=P.rivals??={};R.posted??={};R.m??={};R.k??={};R.hist??={};R.snap??={};R.conv??={};R.press??={};R.passed??={};R.lastCamp??={};if(R.poach===undefined)R.poach=null;for(const r of allRivals()){R.m[r.id]??={cut:0,under:0,out:0,camp:0,lost:0};R.k[r.id]??={focus:false,weak:false,react:false,wrong:[]};}return P;}
 function ensure(s){
  if(s.prog)return fill(s.prog);
  const legacy=(s.history||[]).length>0;
  const stage=R.Board.stageFor(s.marketingExp||0);
  s.prog={v:1,pts:0,pieces:legacy?[...ALL_PIECES]:[...STARTER_PIECES],cards:legacy?[...new Set(R.Board.stages.slice(0,stage+1).flatMap(x=>x.cards))]:[...STARTER_CARDS],
   ach:{},fx:[],launched:{},cats:[],lastLaunchWeek:null,lab:null,news:[],
   fans:{pos:0,posUsed:0,replied:{},asks:[],bonus:{m:0,d:0,inf:0}},rivals:{posted:{},lastAct:-9},book:{},tried:{},town:{}};
  if(!legacy&&s.gadgets&&!s.productId&&Array.isArray(s.unlocked))s.unlocked=START_CATS.filter(id=>G.products.some(p=>p.id===id));
  return fill(s.prog);
 }
 const news=(s,n)=>{ensure(s).news.push({id:'n'+week(s)+'-'+(s.prog.news.length+Object.keys(s.prog.ach).length)+'-'+Math.floor(hash(JSON.stringify(n)+s.revision)*1e6),...n});if(s.prog.news.length>6)s.prog.news.splice(0,s.prog.news.length-6);};
 const pick=(list,k)=>list[Math.floor(hash(k)*list.length)%list.length];
 const lockedPieces=s=>ALL_PIECES.filter(i=>!ensure(s).pieces.includes(i)),lockedCards=s=>ALL_CARDS.filter(c=>!ensure(s).cards.includes(c)),lockedCats=s=>G.products.map(p=>p.id).filter(id=>!(s.unlocked||[]).includes(id));
 const tierName=t=>U.gridTiers[t]?.[0]||'Comum';
 function grantPiece(s,why,k){const L=lockedPieces(s);if(!L.length)return null;
  // peças menores saem primeiro: a sorte escolhe dentro do nível de raridade mais baixo ainda bloqueado, com uma chance de pular um nível
  const tiers=[...new Set(L.map(i=>U.gridShapes[i].t))].sort((a,b)=>a-b),t=tiers[Math.min(tiers.length-1,hash(k+'t')<.3?1:0)],pool=L.filter(i=>U.gridShapes[i].t===t),n=pick(pool,k);
  s.prog.pieces.push(n);news(s,{kind:'piece',piece:n,icon:'🧩',title:'Nova peça na bancada',text:'Peça '+tierName(U.gridShapes[n].t)+' de '+U.gridShapes[n].c.length+' casas. '+why});return n;}
 function grantCard(s,why,k){const L=lockedCards(s);if(!L.length)return lockedPieces(s).length?grantPiece(s,why,k):null;const c=pick(L,k);s.prog.cards.push(c);news(s,{kind:'card',card:c,icon:'🃏',title:'Nova carta no baralho: '+CARD_NAMES[c],text:why});return c;}
 function grantCat(s,why,k){const L=lockedCats(s);if(!L.length)return null;const c=pick(L,k);s.unlocked.push(c);const p=G.products.find(x=>x.id===c);news(s,{kind:'cat',cat:c,icon:p.icon,title:'Nova categoria: '+p.name,text:why});return c;}
 // ---------- pesquisa: 1 ponto por produto novo lançado; o resultado chega no fim da semana ----------
 function research(s,kind){const P=ensure(s);if(!['cat','piece','card','rival'].includes(kind))throw Error('Pesquisa inválida.');if(P.lab)throw Error('Já existe uma pesquisa em andamento.');if(kind==='rival'){if(!nextSecret(s))throw Error('Você já sabe tudo dos concorrentes liberados.');if(s.cash<1500)throw Error('Estudar um concorrente custa R$ 1.500.');s.cash=Math.round((s.cash-1500)*100)/100;s.operatingCost=(s.operatingCost||0)+1500;P.lab={kind,week:week(s)};if(!s.weekly)finishLab(s);return;}if(P.pts<1)throw Error('Lance um produto novo para ganhar um ponto de pesquisa.');
  if(kind==='cat'&&!lockedCats(s).length)throw Error('Todas as categorias já estão liberadas.');if(kind==='piece'&&!lockedPieces(s).length)throw Error('Você já tem todas as peças.');if(kind==='card'&&!lockedCards(s).length)throw Error('Você já tem todas as cartas.');
  if(s.cash<RESEARCH_COST)throw Error('A pesquisa custa R$ 1.200.');s.cash=Math.round((s.cash-RESEARCH_COST)*100)/100;s.operatingCost=(s.operatingCost||0)+RESEARCH_COST;P.pts--;P.lab={kind,week:week(s)};if(!s.weekly)finishLab(s);}
 function finishLab(s){const P=ensure(s),L=P.lab;if(!L)return;P.lab=null;const k=s.id+':lab:'+week(s)+':'+L.kind+':'+P.pts;
  if(L.kind==='rival'){reveal(s,'Estudo de concorrente');return;}
  if(L.kind==='cat')grantCat(s,'Sua empresa já sabe fazer esse tipo de produto. Ele está no caderno de projetos.',k);
  else if(L.kind==='piece')grantPiece(s,'Veio da pesquisa desta semana. Já pode cair na prancheta.',k);
  else grantCard(s,'Veio da pesquisa desta semana. Já pode cair na próxima campanha.',k);}
 // ---------- lançamento: ponto de pesquisa, variedade, cópia e pedidos dos fãs ----------
 function onLaunch(s){const P=ensure(s),key=s.id+':'+s.cycle,w=week(s),cat=s.productId;if(!cat)return;
  if(!P.launched[key]){P.launched[key]=w;P.pts++;news(s,{kind:'pts',icon:'🔬',title:'+1 ponto de pesquisa',text:'Você ganha um a cada produto novo. Gaste no P&D.'});
   const fresh=!P.cats.includes(cat);if(fresh&&P.cats.length)addFx(s,{id:'novidade',kind:'buff',icon:'🆕',name:'Novidade no ar',eff:'Conversão +10% em toda a empresa',src:'Lançou uma categoria nova',mult:1.1,weeks:3,scope:'all'});
   P.cats.push(cat);const last=P.cats.slice(-3);if(P.cats.length>=3&&last.every(c=>c===cat))addFx(s,{id:'umso',kind:'debuff',icon:'🔁',name:'Marca de um produto só',eff:'Conversão −10% em toda a empresa',src:'Três lançamentos seguidos de '+G.products.find(p=>p.id===cat).name.toLowerCase(),mult:.9,weeks:4,scope:'all'});
   if(new Set(P.cats).size>=2)achieve(s,'twoCats');}
  P.lastLaunchWeek=w;
  // pedidos atendidos
  for(const a of P.fans.asks)if(!a.done&&w-a.week<=6&&(a.kind==='cat'?a.cat===cat:a.lineage===(s.lineage||s.id)&&(s.generation||1)>a.gen)){a.done=true;const beat=a.axis&&(s.attributes?.[a.axis]||0)>=3;if(beat)P.rivals.conv[cat]=(P.rivals.conv[cat]||0)+8;addFx(s,{id:'comunidade',kind:'buff',icon:'🤝',name:'Ouviu sua comunidade',eff:'Conversão +'+(beat?15:10)+'% em toda a empresa',src:beat?'Atendeu o pedido e superou a '+a.rivalName+' em '+AXIS[a.axis].toLowerCase():'Atendeu um pedido dos fãs no Nexus',mult:beat?1.15:1.1,weeks:4,scope:'all'});news(s,{kind:'fx',icon:'🤝',title:'Você ouviu sua comunidade',text:beat?'Pediram melhor que a '+a.rivalName+' em '+AXIS[a.axis].toLowerCase()+' e você entregou. +15% de conversão por 4 semanas, e clientes da '+a.rivalName+' trocaram de marca.':a.axis?'Você lançou o que pediram, mas sem superar a '+a.rivalName+' em '+AXIS[a.axis].toLowerCase()+' (precisava de 3 ou mais). +10% por 4 semanas.':'Quem pediu no Nexus viu que saiu. +10% de conversão por 4 semanas.'});}
  // parece cópia: seu atributo principal é exatamente o foco de um rival da categoria
  if(stage2(s)){const top=Object.entries(s.attributes||{}).sort((a,b)=>b[1]-a[1])[0],r=(RIVALS[cat]||[]).find(x=>top&&top[1]>0&&x.focus===top[0]);if(r)addFx(s,{id:'copia-'+cat,kind:'debuff',icon:'🪞',name:'Parece cópia',eff:'Conversão −10% em '+G.products.find(p=>p.id===cat).name.toLowerCase(),src:'Seu foco em '+AXIS[top[0]].toLowerCase()+' é o mesmo da '+r.name,mult:.9,weeks:3,scope:cat,rival:r.id});const alt=(RIVALS[cat]||[]).find(x=>top&&top[1]>0&&x.weak===top[0]);if(alt)addFx(s,{id:'alt-'+cat,kind:'buff',icon:'🧭',name:'Alternativa à '+alt.name,eff:'Conversão +8% em '+G.products.find(p=>p.id===cat).name.toLowerCase(),src:'Seu foco em '+AXIS[top[0]].toLowerCase()+' é o ponto fraco da '+alt.name,mult:1.08,weeks:3,scope:cat,rival:alt.id});}
 }
 function addFx(s,f){const P=ensure(s);P.fx=P.fx.filter(x=>x.id!==f.id);P.fx.push({...f,until:week(s)+f.weeks});}
 // efeitos guardados e calculados, no formato da coluna de buffs
 function effects(s){const P=s.prog;if(!P)return[];const w=week(s),L=P.fx.filter(f=>f.until>w).map(f=>({...f,dur:(f.until-w)+' semana'+(f.until-w>1?'s':''),tag:f.tag||(f.mult>=1?'+':'−')+Math.round(Math.abs(f.mult-1)*100)+'%'}));
  if(s.weekly&&P.lastLaunchWeek!=null&&w-P.lastLaunchWeek>=4)L.push({id:'semnovidade',kind:'debuff',icon:'💤',name:'Sem novidade',eff:'Conversão −10% em toda a empresa',src:(w-P.lastLaunchWeek)+' semanas sem lançar',dur:'Até o próximo lançamento',mult:.9,scope:'all',tag:'−10%'});
  if(s.productId&&(s.generation||1)>=3)L.push({id:'cansados',kind:'debuff',icon:'🥱',name:'Fãs cansados',eff:'Conversão −8% para '+(s.name||'este produto'),src:'Versão '+(s.generation||1)+' seguida da mesma linha',dur:'Enquanto a linha seguir igual',mult:.92,scope:'product',tag:'−8%'});
  const pc=priceComp(s);if(Math.abs(pc-1)>=.01){const pm=avgRivalPrice(s);L.push({id:'precorival',kind:pc>1?'buff':'debuff',icon:'🏷',name:pc>1?'Preço abaixo do rival':'Preço acima do rival',eff:'Conversão '+(pc>1?'+':'−')+Math.round(Math.abs(pc-1)*100)+'% em '+G.products.find(p=>p.id===s.productId).name.toLowerCase(),src:'Seu preço R$ '+s.price.toFixed(2).replace('.',',')+' contra R$ '+pm.toFixed(2).replace('.',',')+' da '+nearestRival(s).name+', a concorrente de preço mais próximo',dur:'Enquanto os preços ficarem assim',mult:pc,scope:s.productId,tag:(pc>1?'+':'−')+Math.round(Math.abs(pc-1)*100)+'%'});}
  return L;}
 function factor(s){return effects(s).filter(f=>f.scope==='all'||f.scope==='product'||f.scope===s.productId).reduce((n,f)=>n*(f.mult||1),1);}
 // ---------- encaixe na persona (só dá nome ao que o modelo já calcula) ----------
 function fit(s,persona){if(!persona||!persona.minimum||!s.attributes)return null;const A=s.attributes,total=Object.values(A).reduce((n,v)=>n+v,0);if(!total)return null;const order=Object.entries(persona.weights).sort((a,b)=>b[1]-a[1]).map(x=>x[0]),met=(A[persona.minimum.axis]||0)>=persona.minimum.minimum,share=Object.entries(A).reduce((n,[k,v])=>n+v*(persona.weights[k]||0),0)/(total*.35);
  if(!met)return{id:'miss',icon:'❌',kind:'debuff',name:'Errou o alvo',eff:persona.name+' exige '+AXIS[persona.minimum.axis].toLowerCase()+' '+persona.minimum.minimum+' ou mais. As vendas para ela caem.'};
  if((A[order[1]]||0)>0&&share>=.7)return{id:'hit',icon:'🎯',kind:'buff',name:'Encaixou na persona',eff:'Exigência atendida e o que '+persona.name+' valoriza caprichado.'};
  return{id:'almost',icon:'😐',kind:'neutral',name:'Quase lá',eff:'Exigência atendida, mas faltou capricho no que '+persona.name+' valoriza.'};}
 // ---------- conquistas ----------
 function achieve(s,id){const P=ensure(s),a=ACH.find(x=>x.id===id);if(!a||P.ach[id])return;P.ach[id]=week(s)+1;const why='Conquista: '+a.name+'.';if(a.reward==='piece')grantPiece(s,why,s.id+':ach:'+id);else grantCard(s,why,s.id+':ach:'+id);}
 function checkAch(s,revenue){const P=ensure(s);P.rev=Math.round(revenue);if((s.reviews||[]).some(r=>r.stars===5))achieve(s,'five');for(const a of ACH)if(a.v&&!P.ach[a.id]&&a.v(s)>=a.goal){achieve(s,a.id);break;}
  const lv=startLevel(s);if(lv>(P.bench||4)){P.bench=lv;news(s,{kind:'fx',icon:'🛠',title:'Sua bancada melhorou',text:'Seus próximos produtos começam no nível '+(lv-3)+', com a prancheta maior.'});}
  if(!P.ach.credit&&s.productId&&s.cash<3000){P.ach.credit=week(s);news(s,{kind:'credit',icon:'📞',title:'O gerente do banco ligou',text:'Ele viu que o caixa está apertado e liberou um empréstimo. Fica em Finanças.'});}
  if(!P.ach.credit&&revenue>=CREDIT_AT){P.ach.credit=week(s)+1;news(s,{kind:'credit',icon:'🏦',title:'Crédito liberado',text:'Você faturou R$ 20 mil e o Banco do Bairro já empresta para você. Fica em Finanças.'});}}
 // ---------- semana: pesquisa termina, rivais se mexem, fãs pedem, quem ficou sem resposta reclama ----------
 function onWeek(s,publish,img){const P=ensure(s),w=week(s);finishLab(s);P.mat.weekChange=Math.round((P.mat.v-(P.mat.weekStart??1))*100);P.mat.weekStart=P.mat.v;
  const cats=(s.unlocked||[]).filter(c=>RIVALS[c]),k=s.id+':wk:'+w;
  const R=P.rivals;for(const m of Object.values(R.m)){if(m.camp>0)m.camp--;if(m.out>0)m.out--;}
  for(const cat of cats)rivalWeek(s,cat);
  passCheck(s,cats,w);
  // estágio 1: os rivais existem e aparecem no Nexus
  if(cats.length&&hash(k+'post')<.55){const cat=pick(cats,k+'cat'),r=pick(RIVALS[cat],k+'r'),p=G.products.find(x=>x.id===cat);R.k[r.id].focus=true;
   const lines=[r.name+' anuncia mais um '+p.name.toLowerCase()+' com aposta em '+AXIS[r.focus].toLowerCase()+'.',r.name+' diz que vendeu bem no mês e promete novidades em '+p.name.toLowerCase()+'.','Comparativo: o '+p.name.toLowerCase()+' da '+r.name+' segue forte em '+AXIS[r.focus].toLowerCase()+'.'];
   publish(s,{id:k+':rival',origin:'media',mediaType:'rival',authorId:'rival-'+r.id,author:r.name,handle:r.id,verified:true,context:'Concorrente · '+p.name,headline:pick(lines,k+'l'),product:r.name+' '+p.name,image:{kind:cat,color:r.color},text:'O foco agora é '+AXIS[r.focus].toLowerCase()+'. Quem compete em '+p.name.toLowerCase()+' sente a pressão.',reactions:20+Math.floor(hash(k+'lk')*180),comments:[]});}
 fimAposta(s,publish,k);market(s,publish,k,w);novoPedido(s,k,w);semanaEscritorio(s,k,w);vidaNexus(s,publish,k,w);novoZap(s,k,w);
  // pedidos dos fãs: com uma base de posts positivos, alguém pede uma categoria ou uma nova versão
  if(P.fans.pos>=5&&hash(k+'ask')<.35&&!P.fans.asks.some(a=>!a.done&&w-a.week<=6)){const locked=G.products.filter(p=>!P.cats.includes(p.id)),cat=locked.length&&hash(k+'kind')<.5?pick(locked,k+'ac').id:null,who=pick(['Lu Ferraz','Caio M.','Dani Rocha','Bruna T.','Jorge Lima','Paty S.'],k+'who');
   const ask=cat?{id:k+':ask',kind:'cat',cat,week:w,done:false}:s.productId?{id:k+':ask',kind:'version',lineage:s.lineage||s.id,gen:s.generation||1,name:s.name,week:w,done:false}:null;const acat=cat||s.productId,ar=stage2(s)&&RIVALS[acat]?pick(RIVALS[acat],k+'askr'):null;if(ask&&ar){ask.axis=ar.weak;ask.rivalName=ar.name;}
   if(ask){P.fans.asks.push(ask);P.fans.asks=P.fans.asks.slice(-8);publish(s,{id:ask.id,origin:'consumer',fan:true,authorId:'fan-'+who,author:who,context:'Fã da marca',sentiment:'positive',text:(cat?'@'+String(s.company||'').toLowerCase().replace(/[^a-z0-9]/g,'')+' faz um '+G.products.find(p=>p.id===cat).name.toLowerCase()+(ar?' mais '+ADJ[ar.weak]+' que o da '+ar.name:'')+'! Eu compraria no primeiro dia.':'Quero uma nova versão do '+s.name+(ar?' mais '+ADJ[ar.weak]+' que o da '+ar.name:'')+'. Já uso todo dia e dá pra ficar ainda melhor.'),reactions:60+Math.floor(hash(k+'al')*300),comments:['+1','Eu também!','Assino embaixo.']});}}
  // quem reclamou e ficou sem resposta vira cancelamento na próxima campanha
  // 1.98: ignorar comentário não tira mais nada
 }
 // ---------- Nexus: responder posts ----------
 // 1.98: a resposta fala do que a pessoa disse; às vezes ela vira promotora, às vezes só agradece
 const avgOf=s=>{const R=s.reviews||[];return R.length?R.reduce((n,x)=>n+x.stars,0)/R.length:0;};
 function tauntLines(s,r){return{thanks:'Tem cliente pra todo mundo. Boa semana aí!',explain:'Nossa nota média é '+avgOf(s).toFixed(1).replace('.',',')+'. E a de vocês?',joke:'Fica tranquila, '+r.name+', a gente deixa um espacinho pra vocês na prateleira 😄'};}
 function replyOptions(s,post){const P=ensure(s);if(P.fans.replied[post.id]||!(post.origin==='consumer'||post.provoke)||post.week!=null&&post.week<week(s)-1)return[];
  if(post.provoke){const r=allRivals().find(x=>x.id===post.provoke),L=tauntLines(s,r);return[{id:'thanks',text:L.thanks,hint:'+5% de conversão, sem risco'},{id:'explain',text:L.explain,hint:'+8% se a sua nota for maior que a dela, senão −6%'},{id:'joke',text:L.joke,hint:'+12% com nota 4,2 ou mais, senão −8%'}];}
  return Voice().options(s,post);}
 const Voice=()=>typeof NexusVoice!=='undefined'?NexusVoice:require('./nexus-voice.js');
 function reply(s,id,choice){const P=ensure(s),post=(s.social?.posts||[]).find(p=>p.id===id);if(!post||!(post.origin==='consumer'||post.provoke))throw Error('Post indisponível.');if(P.fans.replied[id])throw Error('Você já respondeu.');
  const o=replyOptions(s,post).find(x=>x.id===choice);if(!o)throw Error('Esse comentário já é antigo.');if(post.provoke)return replyRival(s,post,choice);
  if(o.cost){if(s.cash<o.cost)throw Error('Falta caixa para isso.');s.cash=Math.round((s.cash-o.cost)*100)/100;s.operatingCost=Math.round(((s.operatingCost||0)+o.cost)*100)/100;}
  const good=hash(id+':resp:'+choice)<o.chance,first=post.author.split(' ')[0];P.fans.replied[id]={tone:choice,good};
  post.comments=[...(post.comments||[]),'@'+(s.company||'empresa')+': '+o.text,first+': '+pick(Voice().THANKS[good?'good':'mid'],id+':volta')];
  if(good){post.reactions=(post.reactions||0)+5;P.fans.bonus.m=Math.min(2,P.fans.bonus.m+1);}
  if(post.rivalFan){const r=allRivals().find(x=>x.id===post.rivalFan);if(r){P.rivals.k[r.id].weak=true;if(good)P.rivals.conv[r.cat]=(P.rivals.conv[r.cat]||0)+4;}}
  return good;}
 function countPost(s,post){const P=s.prog;if(P&&post.origin==='consumer'&&post.sentiment==='positive'&&!post.fan)P.fans.pos++;}
 function consumerComments(s,topic,sentiment,rand){const axis=topic==='price'?'economy':topic,x=(RIVALS[s.productId]||[]).find(r=>r.focus===axis);if(!x||sentiment==='positive'||rand('rival')>=.5)return[];return[{economy:'Comprei o da '+x.name+', era mais barato.',quality:'O da '+x.name+' tem acabamento melhor.',performance:'O da '+x.name+' responde mais rápido.',durability:'O meu da '+x.name+' já tem dois anos.',versatility:'O da '+x.name+' funciona em tudo.',practicality:'O da '+x.name+' é só ligar e usar.'}[axis]];}
 // ---------- bônus da comunidade para a próxima campanha ----------
 function boardBonus(s){const P=s.prog;if(!P)return{m:0,d:0,inf:0,free:0};return{m:P.fans.bonus.m,d:P.fans.bonus.d,inf:P.fans.bonus.inf,free:Math.min(3,Math.floor(Math.max(0,P.fans.pos-P.fans.posUsed)/5))};}
 function useBoard(s,board,graded){const P=s.prog;if(!P)return;if(board){P.combos??={};for(const c of board.combos||[])P.combos[c]=(P.combos[c]||0)+1;if(['great','exceptional'].includes(graded))P.great=(P.great||0)+1;}const b=boardBonus(s);P.fans.posUsed+=b.free*5;P.fans.bonus={m:0,d:0,inf:0};}
 // ---------- ranking ----------
 function rankingOld(s,cat=s.productId){const r=RIVALS[cat];if(!r)return[];const w=Math.max(1,week(s)),own=(s.history||[]).filter(h=>h.productId===cat&&h.cycle!==s.cycle).reduce((n,h)=>n+(h.sold||0),0)+(s.productId===cat?s.sold||0:0)+(s.portfolio||[]).filter(p=>p.productId===cat).reduce((n,p)=>n+(p.sold||0),0);
  const rows=[...r.map(x=>({name:x.name,units:Math.round(x.pace*(8+w)),rival:true})),{name:s.company||'Você',units:own,you:true}],total=rows.reduce((n,x)=>n+x.units,0)||1;return rows.map(x=>({...x,share:Math.round(x.units/total*100)})).sort((a,b)=>b.units-a.units);}
 // ---------- livro: deduzir qual atributo está por trás de cada fala ----------
 // falas: 0 = a frase principal (exigência), 1 e 2 = o que ela valoriza, 3 = o que não importa
 function truth(p){const o=Object.entries(p.weights).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);return[p.minimum?.axis||o[0],o[1],o[2],Object.entries(p.weights).find(([,v])=>v===0)?.[0]||o[5]];}
 const LINE_KIND=['Exigência','Valoriza','Valoriza','Não importa'],LINE_SYM=['!','++','+','·'];
 function deduceSlot(s){const w=s.learningWindow;if(!w||!w.closed)return{ok:false,why:'Lance e encerre as vendas de um produto para juntar pistas.'};const P=s.prog||{tried:{}};if(P.tried[w.id])return{ok:false,why:'Você já usou a dedução deste lançamento. Lance de novo para tentar outra fala.'};if((w.sales?.[w.personaId]||0)<10)return{ok:false,why:'Faltam compras: são dez dessa persona no mesmo lançamento.'};return{ok:true,window:w};}
 function deduce(s,line,axis){const slot=deduceSlot(s);if(!slot.ok)throw Error(slot.why);const w=slot.window,p=G.personas({productId:w.productId,universal:true,personaSet:s.personaSet}).find(x=>x.id===w.personaId);if(!p)throw Error('Persona indisponível.');if(![0,1,2,3].includes(line)||!AXIS[axis])throw Error('Escolha uma fala e um atributo.');
  const P=s.prog,key=w.productId+':'+p.id,b=P.book[key]??=[{},{},{},{}];if(b[line].ok)throw Error('Essa fala já foi decifrada.');if((b[line].wrong||[]).includes(axis))throw Error('Esse atributo já foi descartado para essa fala.');
  P.tried[w.id]=true;const ok=truth(p)[line]===axis;if(ok){b[line]={ok:true,axis};
   if(s.learning){const fk=line===0?'minimum:'+w.productId+':'+p.id+':'+axis:'product:'+w.productId+':'+p.id+':'+axis;s.learning.facts[fk]={kind:line===0?'minimum':'product',key:fk,productId:w.productId,personaId:p.id,axis,symbol:LINE_SYM[line],title:AXIS[axis]+' · '+p.name,text:LINE_KIND[line]+' de '+p.name+'. Deduzido a partir das vendas e das falas.',learnedAt:w.id};}}
  else b[line]={...b[line],wrong:[...(b[line].wrong||[]),axis]};return ok;}
 function bookStats(s){const P=s.prog;let done=0,total=0;for(const p of G.products){const n=G.personas({productId:p.id,universal:true,personaSet:s.personaSet}).length*4;total+=n;}for(const b of Object.values(P?.book||{}))done+=b.filter(x=>x.ok).length;return{done,total};}
 // ---------- cidade: Seu Zé vende peças, Kaique grava vídeos ----------
 // 2.18 · o assunto da semana no Nexus: você escolhe o que a empresa posta. 2 = estoura, 1 = vai bem, 0 = pega mal
 const ALTA=[
  ['Choveu tanto que a rua do bar alagou.',[['Escritório aberto para quem ficou preso na chuva. Tem café e tomada.',2,['Fui lá. O café é ruim, mas a companhia é ótima.','É por isso que eu compro de vocês.']],['Dia perfeito para ficar em casa com um {n}.',1,['Se eu conseguir chegar em casa, né.']],['CHUVA DE OFERTAS! Corre!',0,['Meu carro tá boiando, amigo.','Que hora pra isso.']]]],
  ['Um pombo invadiu o jornal da cidade ao vivo.',[['Contratamos o pombo. Começa segunda.',2,['KKKKK salário em milho?','Melhor marca do bairro.']],['O {n} resiste até a pombo.',1,['Testaram? Preciso saber.']],['Aproveite e conheça nossos produtos.',0,['Vocês leram a sala?']]]],
  ['Todo mundo está postando a foto do primeiro emprego.',[['Primeiro escritório: meu quarto. A cama era o estoque.',2,['Eu chorei com a foto da cama cheia de caixa.','Que história boa.']],['Nosso primeiro {n}, montado à mão.',2,['Guardaram esse? Tem que ir pra um museu.','Eu tenho um desses!']],['O primeiro emprego de muita gente vai ser aqui.',1,['Tem vaga?']]]],
  ['O campeonato do bairro acabou empatado, 0 a 0, em três horas.',[['Assistimos inteiro. Queremos nossas três horas de volta.',2,['Eu dormi no segundo tempo.','Marca do povo.']],['Parabéns aos dois times!',1,['Parabéns pelo quê?']],['Empate é para os fracos. Seja um vencedor com o {n}.',0,['Meu filho jogou. Tá triste até agora.']]]],
  ['Um vídeo mostra um fone pegando fogo. Não é da sua marca.',[['Abrimos um {n} em vídeo e mostramos cada peça por dentro.',2,['Transparência é isso.','Comprei depois de ver.']],['Dúvidas de segurança? Pergunta aqui, a gente responde uma por uma.',2,['Respondeu a minha em dois minutos!']],['Com a gente isso não acontece 😎',0,['Falar isso dá azar.','Hum. Vou printar.']]]],
  ['Está rolando a corrente "mostre sua mesa de trabalho".',[['A nossa tem três canecas sujas e um {n}. Sem arrumar antes.',2,['Finalmente uma mesa de verdade.','Contei quatro canecas.']],['Mesa limpa, mente limpa.',0,['Ninguém tem mesa assim.']],['Manda a sua! A mais bagunçada ganha um {n}.',1,['A minha tem um gato em cima. Conta?']]]],
  ['A padaria mais antiga do bairro vai fechar.',[['Hoje o café da equipe é todo de lá. Passa lá também.',2,['O padeiro chorou quando viu a fila.','Obrigada por isso.']],['Uma pena. Boa sorte a todos.',1,['Vou sentir falta do sonho de lá.']],['Fecha uma porta, abre a nossa loja online!',0,['Apaga isso.','Nossa, que falta de tato.']]]],
  ['Todo mundo discute: biscoito ou bolacha?',[['Biscoito. Podem cancelar.',2,['CANCELADOS.','Coragem. Respeito.']],['Aqui dentro a equipe não se fala desde ontem.',2,['Mostra o placar!','Time bolacha, resista.']],['O importante é que os dois combinam com {n}.',1,['Resposta de político.']]]],
  ['A internet do bairro caiu por seis horas ontem.',[['Seis horas sem internet: a equipe descobriu que o Rô canta.',2,['Canta mesmo. Infelizmente.','Melhor post da semana.']],['Voltamos! Pedidos atrasados saem hoje.',1,['O meu chegou, valeu.']],['A gente também caiu. Compre agora, antes que caia de novo!',0,['Calma, respira.']]]],
  ['Uma cliente filmou o avô usando um aparelho pela primeira vez.',[['Convidamos o avô para testar o próximo {n} antes de todo mundo.',2,['O AVÔ ACEITOU!','Ele já fez uma lista de exigências.']],['Tecnologia boa é a que o avô entende.',2,['Emoldurei essa.']],['Avô também é público-alvo!',0,['Que frase esquisita.']]]]];
 function emAlta(s){const P=s.prog;if(!P||!s.productId||!(s.social?.posts||[]).length||P.nexus?.week===week(s))return null;const i=(Math.floor(hash(s.id+'alta')*ALTA.length)+week(s)*3)%ALTA.length,n=s.name||'produto',q=ALTA[i],f=x=>x.replaceAll('{n}',n);return{i,tema:q[0],opts:q[1].map(o=>[f(o[0]),o[1],o[2]])};}
 const GENTE=['Bia Prado','Tonho','Jana Lemos','Seu Nilo','Cauê','Rute Dias'];
 function postar(s,i,publish){const q=emAlta(s),o=q?.opts[i];if(!o)throw Error('Você já postou nesta semana.');const w=week(s),id='marca:'+w,P=s.prog,base=Math.max(12,Math.sqrt(s.campFollowers||0)*3+(s.sold||0)*.6),r=Math.round((o[1]===2?90:o[1]===1?28:9)+base*(o[1]===2?2.2:o[1]===1?1:.4)),fol=[0,18,70][o[1]];P.nexus={week:w,nota:o[1]};s.campFollowers=(s.campFollowers||0)+fol;
  publish(s,{id,origin:'company',author:s.company||'Sua empresa',verified:true,context:'Assunto da semana',text:o[0],reactions:r,comments:o[2].map((c,k)=>GENTE[Math.floor(hash(id+k)*GENTE.length)]+': '+c)});
  if(o[1]===2)addFx(s,{id:'post',kind:'buff',icon:'🔥',name:'Post estourou no Nexus',eff:'Conversão +5% em toda a empresa',src:'O bairro inteiro compartilhou',mult:1.05,weeks:1,scope:'all'});if(o[1]===0)addFx(s,{id:'post',kind:'debuff',icon:'😬',name:'Post pegou mal',eff:'Conversão −3% em toda a empresa',src:'O assunto pedia outra coisa',mult:.97,weeks:1,scope:'all'});}
 // virar a nota: uma vez por semana você procura quem deu nota baixa. Só um gesto resolve o problema da pessoa.
 const GESTO={quality:['Trocar por um que eu mesmo revisei','Agora sim, bem acabado. Dá pra ver que alguém olhou com calma.'],durability:['Reforçar e dar um ano de troca','Já caiu duas vezes e continua inteiro.'],performance:['Ajustar o aparelho na bancada e devolver','Voltou outro. Agora responde na hora.'],practicality:['Ligar e ensinar em dois minutos','Era só segurar o botão! Me ligaram e explicaram com paciência.'],versatility:['Mandar o adaptador que falta','Agora funciona em tudo aqui em casa.'],economy:['Devolver uma parte do valor','Devolveram parte do que paguei sem eu pedir. Respeito.']},CUSTO_VIRAR=25;
 const temaNota=r=>r.reason==='price'?'economy':GESTO[r.axis]?r.axis:'quality';
 function podeVirar(s,r){return !!s.prog&&r.stars<=3&&!r.virou&&!r.tentou&&s.prog.virada!==week(s);}
 function gestos(s,r){const t=temaNota(r),o=Object.keys(GESTO).filter(a=>a!==t).sort((a,b)=>hash(r.id+a)-hash(r.id+b)).slice(0,2);return[t,...o].sort((a,b)=>hash(r.id+b+'g')-hash(r.id+a+'g')).map(a=>({id:a,text:GESTO[a][0]}));}
 // 2.34 · quem deu nota baixa pode estar na praça no fim de semana. Pessoalmente sai de graça e, se der certo, a pessoa conta para os outros
 function clienteNaRua(s){if(!s.prog||s.weekly?.stage==='work'||s.prog.virada===week(s)||hash('cli'+week(s))>.75)return null;const l=(s.reviews||[]).filter(r=>podeVirar(s,r)&&r.feedback&&r.buyer).slice(-6);return l.length?l[Math.floor(hash('cl'+week(s))*l.length)]:null;}
 function virar(s,id,a,cara){const CUSTO_VIRAR=cara?0:25,r=(s.reviews||[]).find(x=>String(x.id)===id);if(!r||!podeVirar(s,r))throw Error('Só dá para resolver uma avaliação por semana.');if(s.cash<CUSTO_VIRAR)throw Error('Falta caixa para isso.');s.cash=Math.round((s.cash-CUSTO_VIRAR)*100)/100;s.operatingCost=Math.round(((s.operatingCost||0)+CUSTO_VIRAR)*100)/100;s.prog.virada=week(s);const ok=a===temaNota(r);if(ok){r.antes=r.stars;r.stars=Math.min(5,r.stars+2);r.virou=GESTO[a][1];const P=ensure(s);P.fans.bonus.m=Math.min(2,(P.fans.bonus.m||0)+1);}else r.tentou='Agradeceu o contato. Não era esse o problema.';s.prog.viradaOk=ok;}
 // vizinhos, equipe e donos de concorrentes também usam o Nexus
 const VIZPOST={duda:['Vôlei às 8h. Quem atrasar busca a bola no mar.','Joelho ralado, sorriso no rosto. Bom sábado.','Preciso de gente alta pro time. Não aceito desculpa.'],teo:['27 entregas hoje. A bike merece um troféu.','Ladeira da rua 4: eu te odeio.','Entreguei uma pizza pra um cachorro. Longa história.'],lia:['Chegou jaqueta nova. Já separei uma pra mim, foi mal.','Vesti o manequim com pijama e ninguém reparou.','Hoje eu vendi três chapéus. Três!'],ze:['Consertei um rádio de 1974. Ele só pega jogo antigo.','Cola quente não é conserto. Repitam comigo.','Achei um parafuso no chão. Agora tenho medo de tudo que consertei hoje.'],ro:['Coxinha às 17h. Fila às 16h.','O taco bom sumiu. Eu sei quem foi.','Hoje tem samba baixinho. Baixinho, gente.']};
 const EQPOST=['Meu chefe perdeu no pebolim. De novo.','Primeira semana boa do mês. A gente merece um bolo.','A cafeteira do trabalho fala comigo. Ou eu tô com sono.','Hoje eu embalei tanta caixa que sonhei com fita.'],EQRUIM=['Alguém conhece vaga? É pra um amigo.','Segunda-feira de novo. Como?'];
 function vidaNexus(s,publish,k,w){if(!(s.social?.posts||[]).length)return;const F=s.life?.friends||{},am=Object.keys(VIZPOST).filter(i=>(F[i]||0)>=1),nome={duda:'Duda',teo:'Téo',lia:'Lia',ze:'Zé',ro:'Rô'},R=s.reviews||[],nota=R.length?R.reduce((n,r)=>n+r.stars,0)/R.length:0;
  if(am.length&&hash(k+'viz')<.75){const v=pick(am,k+'vizq'),fa=(F[v]||0)>=3&&nota>=4&&hash(k+'vizf')<.6;publish(s,{id:k+':viz',origin:'amigo',author:nome[v],handle:v,context:'Seu vizinho',text:fa?'Meu amigo faz o '+s.name+'. Não é porque é amigo não, é bom mesmo.':pick(VIZPOST[v],k+'vizt'),reactions:8+Math.floor(hash(k+'vl')*40)+(fa?30:0),comments:[]});if(fa&&s.productId)s.prog.rivals.conv[s.productId]=(s.prog.rivals.conv[s.productId]||0)+2;}
  const st=eqp(s);if(st.length&&hash(k+'eq')<.4){const a=pick(st,k+'eqq'),mal=(a.motivation||0)<35;publish(s,{id:k+':eq',origin:'amigo',author:a.name,context:'Trabalha com você',text:pick(mal?EQRUIM:EQPOST,k+'eqt'),reactions:5+Math.floor(hash(k+'el')*25),comments:[]});}}
 // 2.20 · Zap: toda semana alguém conhecido manda mensagem. c = convite para o fim de semana, que precisa ser cumprido
 const ZAP={
  mom:[['Oi, meu amor. Você almoçou hoje?',[['Almocei! Arroz, feijão e salada.',2,'Que orgulho. Agora bebe água.'],['Café conta?',1,'CONTA NADA. Vou aí levar marmita.'],['Tô sem tempo, mãe.',0,'Tá bom. Bjs da mãe 💔']]],
   ['Contei pra vizinha que você tem uma empresa. Ela perguntou o que faz.',[['Fala que eu faço {p}.',2,'Falei! Ela quer um. Ela não sabe pra quê.'],['Fala que eu mando.',1,'Quem manda aqui sou eu.'],['Depois eu explico.',0,'Você sempre fala isso.']]],
   ['Como desliga a lanterna do celular? Tá ligada desde ontem.',[['Desliza de cima pra baixo e toca na lanterninha.',2,'CONSEGUI. Você é um gênio.'],['Liga aqui que eu te ajudo.',2,'Liguei, mas era só saudade mesmo.'],['Joga no Google.',0,'O que é jogar no Google?']]]],
  duda:[['Falta gente pro vôlei no fim de semana. Vem?',[['Vou! Me espera na areia.',2,'Fechou! Se não aparecer, eu te busco.','c'],['Esse não dá. No próximo?',1,'Tá, mas vou cobrar.'],['Tenho empresa pra tocar.',0,'E eu tenho joelho ralado. E daí?']]],
   ['Ganhei minha primeira partida valendo troféu. O troféu é de plástico.',[['Foto do troféu AGORA.',2,'Mandei. Ele já quebrou.'],['Parabéns!',1,'Valeu!!'],['Quanto vale?',0,'Valor emocional, conhece?']]]],
  teo:[['Tô treinando sinuca escondido do Rô. Passa no bar no fim de semana?',[['Passo. Quero ver esse treino.',2,'Boa. Não conta pro Rô.','c'],['Vou contar pro Rô.',1,'Traição. Pura traição.'],['Não curto sinuca.',0,'Ninguém curte até ganhar.']]],
   ['Entreguei um pacote seu hoje. A pessoa abriu na porta de tão ansiosa.',[['Que legal! O que ela falou?',2,'Falou "finalmente". Achei elogio.'],['Entregou no prazo?',1,'Cinco minutos antes, por favor.'],['Ok.',0,'Ok? Pedalei 9 km pra ouvir ok.']]]],
  lia:[['Chegou uma coleção nova. Preciso de opinião sincera no fim de semana.',[['Eu passo aí. Sinceridade garantida.',2,'Oba. Só não seja sincero demais.','c'],['Manda foto que eu voto.',1,'Mandei 14. Boa sorte.'],['Não entendo de roupa.',0,'Dá pra ver.']]],
   ['Uma cliente usou a jaqueta uma semana e quis devolver. O que você faria?',[['Trocaria por crédito na loja.',2,'Fiz isso. Ela saiu com duas.'],['Devolveria o dinheiro.',1,'Doeu, mas ela agradeceu.'],['Não aceitaria.',0,'Hum. Achei meio duro.']]]],
  ze:[['Achei uma caixa de peça antiga aqui. Quer ver no fim de semana?',[['Quero! Guarda pra mim.',2,'Tá guardado. Embaixo do gato.','c'],['O que tem dentro?',1,'Se eu soubesse, não era surpresa.'],['Peça velha não me interessa.',0,'Toda peça boa um dia foi velha.']]],
   ['Meu filho pediu pra trabalhar com tecnologia. Que conselho eu dou?',[['Deixa ele desmontar alguma coisa.',2,'Desmontou a TV. Obrigado, eu acho.'],['Que estude bastante.',1,'Foi o que eu falei. Ele revirou os olhos.'],['Que desista.',0,'Você tá bem?']]]],
  ro:[['No fim de semana tem samba baixinho aqui. Guardo uma mesa?',[['Guarda. Eu vou.',2,'Mesa do fundo é sua. E a coxinha também.','c'],['Tem música alta?',1,'BAIXINHO, eu falei.'],['Samba não é comigo.',0,'Samba é com todo mundo.']]],
   ['Mudei a receita da coxinha. O Téo parou de falar comigo.',[['Volta pra antiga.',2,'Voltei. Ele chorou. Comeu seis.'],['Deixa as duas no cardápio.',2,'Genial. Agora tem briga de torcida.'],['É só uma coxinha.',0,'SÓ?']]]]};
 const NOMEZ={mom:'Mãe',duda:'Duda',teo:'Téo',lia:'Lia',ze:'Zé',ro:'Rô'};
 const zapDe=s=>{const z=s.prog?.zap;if(!z?.who||!ZAP[z.who]?.[z.i])return null;const q=ZAP[z.who][z.i],f=x=>x.replaceAll('{p}',s.name||'produtos');return{who:z.who,nome:NOMEZ[z.who],texto:f(q[0]),opts:q[1].map(o=>[f(o[0]),o[1],o[2],o[3]]),feito:z.feito,antes:z.antes||null};};
 function novoZap(s,k,w){const P=s.prog,F=s.life?.friends||{};let antes=null;if(P.convite&&w>P.convite.week+1){const c=P.convite;P.convite=null;if((F[c.who]||0)>0)F[c.who]--;antes={who:c.who,nome:NOMEZ[c.who],texto:'Fiquei te esperando no fim de semana. Tudo bem, né? Acontece.'};}
  if(P.convite)return;const L=['mom',...Object.keys(NOMEZ).filter(i=>i!=='mom'&&(F[i]||0)>=1)],who=pick(L.length>1&&hash(k+'zm')<.72?L.slice(1):L,k+'zq'),C=P.zapN??={};C[who]=(C[who]??-1)+1;P.zap={who,i:C[who]%ZAP[who].length,week:w,antes};}
 function zapResp(s,i){const q=zapDe(s),o=q?.opts[i];if(!o||q.feito!=null)throw Error('Essa conversa já acabou.');s.prog.zap.feito=i;s.life??={};const F=s.life.friends??={};if(q.who!=='mom')F[q.who]=Math.max(0,Math.min(9,(F[q.who]||0)+(o[1]===2?1:0)));if(o[3]==='c')s.prog.convite={who:q.who,week:week(s)};}
 function cumpre(s){const c=s.prog.convite;if(!c)return;s.prog.convite=null;const F=s.life.friends;F[c.who]=Math.min(9,(F[c.who]||0)+1);}
 // 2.17 · vida no escritório: uma vez por semana alguém da equipe puxa um assunto. {a} fala, {b} é o colega.
 const PAPOS=[
  ['Chefe, meu irmão vai casar na sexta. Posso sair às três?',[['Vai cedo e aproveita.',2,'Valeu mesmo! Trago bolo na segunda.'],['Pode, mas adianta a semana.',1,'Combinado. Já comecei.'],['Sexta é complicado.',0,'Tá. Eu dou um jeito.']]],
  ['Errei uma conta ontem. Já consertei, mas preferi te contar.',[['Obrigado por contar.',2,'Ufa. Dormi mal por causa disso.'],['Acontece. Como a gente evita a próxima?',2,'Fiz uma lista de conferência. Te mostro.'],['Isso não pode acontecer.',0,'Eu sei. Desculpa.']]],
  ['Tive uma ideia no banho. Pode ser ruim.',[['Manda. Ruim também serve.',2,'Anotei no espelho com o dedo. Vou passar a limpo!'],['Escreve e me mostra depois.',1,'Beleza. Vou escrever antes de esquecer.'],['Agora não.',0,'Tá... depois eu esqueço mesmo.']]],
  ['Recebi uma proposta de outra empresa. Não respondi ainda.',[['O que faria você ficar?',2,'Sinceramente? Você ter perguntado já ajudou.'],['Quero você aqui.',2,'Era isso que eu queria ouvir.'],['Você que sabe.',0,'É. Eu que sei.']]],
  ['O ar-condicionado tá pingando na minha mesa.',[['Troca de lugar comigo hoje.',2,'Sério? Sua cadeira é bem melhor.'],['Vou chamar o técnico.',1,'Obrigado. Meu teclado agradece.'],['Põe um balde.',0,'Já tem um balde. Encheu.']]],
  ['Meu cachorro não tem com quem ficar amanhã.',[['Traz ele!',2,'Ele vai amar o tapete. Desculpa pelo tapete.'],['Trabalha de casa amanhã.',1,'Perfeito. Obrigado!'],['Aqui não dá.',0,'Tá, vou ver com a vizinha.']]],
  ['Fiz um curso no fim de semana por conta própria.',[['Conta o que você aprendeu.',2,'Senta que é bom! Tenho três coisas pra testar.'],['Boa. Continua assim.',1,'Vou continuar.'],['Legal. E a entrega de hoje?',0,'Tá quase. Já volto pra ela.']]],
  ['Posso te falar uma coisa? A cafeteira nova é ruim.',[['Concordo. Hoje eu pago o café da rua.',2,'Aí sim! O da esquina é ótimo.'],['Eu até gosto.',1,'Respeito. Discordo, mas respeito.'],['Café é café.',0,'Você acabou de me magoar.']]]];
 const DUPLAS=[
  ['{b} come meu iogurte da geladeira. Tem meu nome na tampa.',[['Vou propor uma prateleira pra cada um.',2,'Justo. {b} topou e ainda repôs o iogurte.'],['Resolvam entre vocês.',0,'Tá. Vou comprar um cadeado.'],['Compro iogurte pra todo mundo.',2,'Assim acaba a briga e começa o lanche.']]],
  ['Eu e {b} discordamos de tudo hoje. Quem decide?',[['Cada um defende o lado do outro por dois minutos.',2,'Que ideia boba. Funcionou.'],['Faz do seu jeito.',0,'Ganhei. Mas {b} nem olhou na minha cara.'],['Testem os dois jeitos.',1,'Boa. Amanhã a gente compara.']]],
  ['{b} me ajudou até tarde ontem. Queria agradecer.',[['Fala isso na frente de todo mundo.',2,'Falei. {b} ficou sem graça, mas gostou.'],['Paga o almoço, eu dou a tarde.',2,'Fechado! Já escolhemos o lugar.'],['Manda um e-mail.',0,'Um e-mail. Tá bom.']]],
  ['{b} canta o dia inteiro. O dia inteiro.',[['Dá um fone nosso pra cada um.',2,'Agora a gente canta junto. Piorou, mas é divertido.'],['Pede com jeitinho.',1,'Pedi. {b} agora só assobia.'],['Manda parar.',0,'Parou. Ficou um silêncio esquisito.']]],
  ['Apostei com {b} quem arruma a mesa mais rápido. Quer ser juiz?',[['Valendo! Já!',2,'Empate técnico. A mesa de vocês dois tá linda.'],['Só se eu puder competir.',2,'Você perdeu, chefe. De lavada.'],['Tem trabalho, gente.',0,'Tá bom, tá bom.']]]];
 const eqp=s=>s.team?.staff||[];
 function dupla(s){const st=eqp(s);if(st.length<2||!s.prog)return null;const O=s.prog.office??={},k=[st[0].id,st[1].id].sort().join('|');if(O.dupla?.k!==k)O.dupla={k,v:35+Math.floor(hash(k+s.id)*30),nivel:0};return O.dupla;}
 // 2.25 · dois assuntos que passam na frente dos outros: proposta de concorrente e aniversário
 const BOLO=60,ESPEC={
  // 2.36 · braço direito: quem ficou bastante tempo e gosta daqui pede a chave. Só cabe uma pessoa
  braco:['Já faz um tempo que eu tô aqui, né? Quando você sair, quem fecha a porta?',[['Você. Toma a chave.',2,'Vai pro meu chaveiro agora. Pode ir pra casa tranquilo.'],['Ainda sou eu. Me pergunta mês que vem.',1,'Combinado. Eu vou perguntar mesmo.'],['Ninguém mexe na minha porta.',0,'Tá certo. Era só uma pergunta.']]],
  poach:['A {n} me chamou. Querem que eu comece na segunda.',[['Fica. Subo seu salário em 10%.',2,'Fechado. Vou ligar pra {n} e dizer que não.'],['O que está ruim por aqui?',2,'Faz tempo que ninguém me pergunta isso. Me dá uma semana.'],['Boa sorte lá.',0,'Tá. Acho que isso já responde.']]],
  niver:['Hoje é meu aniversário. Achei que ninguém ia lembrar.',[['Bolo pra todo mundo! (R$ 60)',2,'Tem vela e tudo! Vou guardar um pedaço pra minha mãe.'],['Parabéns! Sai mais cedo hoje.',1,'Opa! Já tô de saída, então.'],['É hoje? Nossa.',0,'É. Todo ano, nesse mesmo dia.']]]};
 const niverDe=(s,w)=>w>1?eqp(s).find(x=>(w+Math.floor(hash(x.id+'niver')*10))%10===0):null;
 const bracoDe=s=>{const b=s.prog?.office?.braco;return b?eqp(s).find(x=>x.id===b.id)||null:null;};
 function papoEspecial(s,q,i){const a=q.a,O=s.prog.office;if(O.papo.tipo==='braco'){if(i===0){O.braco={id:a.id,week:week(s)};for(const x of eqp(s))animo(x,x===a?15:3);news(s,{kind:'fx',icon:'🔑',title:a.name.split(' ')[0]+' é seu braço direito',text:'Não desanima fácil e puxa o resto da equipe toda semana.'});}else{a.casa=i===1?4:0;animo(a,i===1?2:-8);}O.papo=null;return;}if(O.papo.tipo==='niver'){if(i===0){if(s.cash<BOLO)throw Error('Falta caixa para o bolo.');s.cash=Math.round((s.cash-BOLO)*100)/100;s.operatingCost=Math.round(((s.operatingCost||0)+BOLO)*100)/100;for(const x of eqp(s))animo(x,x===a?12:5);liga(s,8);O.festa={id:a.id,week:week(s)};}else animo(a,i===1?6:-6);}
  else if(i===0){a.salary=Math.round(a.salary*1.1);const o=s.weekly?.obligations?.find(x=>x.active&&(x.id==='salary:'+a.id||x.id.startsWith('salary:'+a.id+':')));if(o){o.active=false;s.weekly.obligations.push({id:'salary:'+a.id+':fica'+week(s),category:'salary',amount:a.salary,startDay:s.weekly.days,active:true});}a.motivation=Math.max(60,a.motivation||0);}
  else animo(a,i===1?14:-15);O.papo=null;}
 function novoPapo(s,k,w){const O=s.prog.office??={},st=eqp(s);O.papo=null;if(!s.office||!st.length)return;for(const x of st)x.casa=(x.casa||0)+1;const br=bracoDe(s);if(br){br.motivation=Math.max(45,br.motivation||0);for(const x of st)if(x!==br)animo(x,2);}else O.braco=null;const alvo=s.prog.rivals?.poach;if(alvo&&alvo.week===w&&st.some(x=>x.id===alvo.id)){O.papo={a:alvo.id,b:null,duo:false,tipo:'poach',nome:alvo.name,i:0};return;}if(!O.braco){const c=st.filter(x=>x.casa>=8&&(x.motivation||0)>=55).sort((a,b)=>b.casa-a.casa)[0];if(c){O.papo={a:c.id,b:null,duo:false,tipo:'braco',i:0};return;}}const nv=niverDe(s,w);if(nv){O.papo={a:nv.id,b:null,duo:false,tipo:'niver',i:0};return;}const duo=st.length>1&&hash(k+'duo')<.55,L=duo?DUPLAS:PAPOS,ch=duo?'nd':'np';let i=Math.floor(hash(s.id+ch)*L.length)+(O[ch]=(O[ch]||0)+1);const a=st[Math.floor(hash(k+'quem')*st.length)],b=duo?st.find(x=>x!==a):null;O.papo={a:a.id,b:b?.id||null,duo,i:i%L.length};}
 function papoDe(s){const q=s.prog?.office?.papo;if(!q||!s.office)return null;const st=eqp(s),a=st.find(x=>x.id===q.a),b=q.b?st.find(x=>x.id===q.b):null;if(!a||(q.duo&&!b))return null;const L=ESPEC[q.tipo]||(q.duo?DUPLAS:PAPOS)[q.i],f=x=>x.replaceAll('{b}',b?.name.split(' ')[0]||'').replaceAll('{n}',q.nome||'');return{a,b,texto:f(L[0]),opts:L[1].map(o=>[f(o[0]),o[1],f(o[2])])};}
 const animo=(p,d)=>{p.motivation=Math.max(0,Math.min(100,Math.round((p.motivation||0)+d)));};
 function liga(s,d){const D=dupla(s);if(!D)return;D.v=Math.max(0,Math.min(100,D.v+d));const n=D.v>=75?1:D.v<=25?-1:0,st=eqp(s);if(n!==D.nivel){D.nivel=n;if(n)news(s,{kind:'fx',icon:n>0?'🤝':'⚡',title:n>0?st[0].name+' e '+st[1].name+' viraram uma dupla':'Clima pesado entre '+st[0].name+' e '+st[1].name,text:n>0?'Os dois se animam toda semana, só de trabalhar juntos.':'Os dois perdem motivação toda semana, até se acertarem.'});}}
 function papo(s,i){const q=papoDe(s);if(!q)throw Error('Esse assunto já passou.');const o=q.opts[i];if(!o)throw Error('Escolha uma resposta.');if(s.prog.office.papo.tipo){papoEspecial(s,q,i);return;}const d=[-4,2,6][o[1]];animo(q.a,d);if(q.b){animo(q.b,Math.round(d/2));liga(s,[-12,4,14][o[1]]);}s.prog.office.papo=null;}
 function pebolim(s){const O=s.prog.office??={},st=eqp(s);if(!s.office||!st.length)throw Error('Falta gente para jogar.');if(O.jogo===week(s))throw Error('O pebolim desta semana já foi. Deixa a mesa esfriar.');O.jogo=week(s);for(const p of st)animo(p,2);liga(s,5);}
 function semanaEscritorio(s,k,w){const D=dupla(s);if(D?.nivel)for(const p of eqp(s))animo(p,D.nivel*2);novoPapo(s,k,w);}
 // 2.16 · quem é o dono de cada concorrente. Um deles passa o fim de semana na cidade.
 const DONO={sommax:'Dante',zuvi:'Íris',fonix:'Gil',klik:'Bia',kora:'Nilo',clicao:'Tuca',teclab:'Vera',tipo:'Caio',teklado:'Beto',boombox:'Max',nuvem:'Luna',zumbox:'Zeca'};
 const catViva=s=>s.productId&&RIVALS[s.productId]?s.productId:null;
 function rivalNaCidade(s){const cat=catViva(s);if(!cat||!s.prog||!vitrine(s).length)return null;const M=s.prog.rivals.m,l=RIVALS[cat],em=l.find(r=>M[r.id]?.camp>0),A=s.prog.rivals.aposta;const r=(A&&l.find(x=>x.id===A.id))||em||pick(l,s.id+':dono:'+week(s));return{...r,cat,dono:DONO[r.id],camp:em?em.id===r.id:feira(s)};}
 // sem campanha, o dono às vezes monta um estande por conta própria: não mexe no mercado
 const feira=s=>hash(s.id+':feira:'+week(s))<.35;
 const campanhaNaRua=s=>{const cat=catViva(s);if(!cat||!s.prog)return null;const r=RIVALS[cat].find(x=>s.prog.rivals.m[x.id]?.camp>0);return r?{...r,cat}:feira(s)?rivalNaCidade(s):null;};
 // aposta: o rival duvida que você venda uma quantidade na próxima semana. Vale clientes e orgulho, não dinheiro.
 const metaAposta=s=>{const h=(s.prog.rivals.hist[s.productId]||[]).at(-1);return Math.max(6,Math.round((h?.you||0)*1.3+2));};
 function apostar(s){const R=s.prog.rivals,r=rivalNaCidade(s);if(!r)throw Error('Não tem com quem apostar agora.');if(R.aposta)throw Error('Você já tem uma aposta valendo.');if(!((s.stock||0)>0))throw Error('Sem estoque não dá para apostar.');const n=metaAposta(s);R.aposta={id:r.id,cat:r.cat,n,week:week(s)};
  addFx(s,{id:'aposta',kind:'buff',icon:'🤝',name:'Aposta com '+r.dono+', da '+r.name,eff:'Venda '+n+' unidades até sexta',src:'Ganhou: 6 clientes da '+r.name+' trocam de marca. Perdeu: conversão −5% por uma semana',mult:1,tag:n+' un.',weeks:1,scope:'all'});}
 // 2.29 · sinuca com o dono: ganhou, ele conta um segredo da empresa dele. Perdeu, ele posta
 function sinuca(s,win,publish){const r=rivalNaCidade(s),T=s.prog.town;if(!r||T.sinuca===week(s))throw Error('A revanche fica para a semana que vem.');T.sinuca=week(s);T.sinucaDica=null;if(win){const k=s.prog.rivals.k[r.id];if(!k.weak){k.weak=true;T.sinucaDica='nosso ponto fraco é '+AXIS[r.weak].toLowerCase()+'.';}else if(!k.focus){k.focus=true;T.sinucaDica='a gente aposta tudo em '+AXIS[r.focus].toLowerCase()+'.';}}
  else rpost(s,publish,s.id+':sinuca:'+week(s),r,r.cat,{headline:DONO[r.id]+', da '+r.name+', ganhou na sinuca',text:'“Joguei com a '+(s.company||'concorrência')+' ontem no bar. Na mesa e no mercado, eu mato a última bola.”'});}
 function fimAposta(s,publish,k){const R=s.prog.rivals,A=R.aposta;if(!A||week(s)<=A.week)return;R.aposta=null;const r=RIVALS[A.cat].find(x=>x.id===A.id),row=(R.hist[A.cat]||[]).at(-1),v=row?.you||0,ok=v>=A.n,d=DONO[A.id];s.prog.town.aposta={ok,id:A.id,v,n:A.n};
  if(ok){s.prog.vitorias=(s.prog.vitorias||0)+1;R.conv[A.cat]=(R.conv[A.cat]||0)+6;rpost(s,publish,k+':aposta',r,A.cat,{headline:d+' pagou a aposta: "A '+(s.company||'concorrência')+' vendeu mesmo"',text:'Eu duvidei em público, então admito em público. '+v+' unidades numa semana. Parabéns.'});news(s,{kind:'fx',icon:'🏆',title:'Você ganhou a aposta',text:'Vendeu '+v+', e a meta era '+A.n+'. '+d+' admitiu no Nexus, e clientes da '+r.name+' estão trocando de marca.'});}
  else{addFx(s,{id:'perdeuaposta',kind:'debuff',icon:'🙃',name:'Perdeu a aposta',eff:'Conversão −5% em toda a empresa',src:d+' contou para todo mundo',mult:.95,weeks:1,scope:'all'});rpost(s,publish,k+':aposta',r,A.cat,{headline:d+' ganhou a aposta e contou para todo mundo',text:'Faltou pouco, '+(s.company||'pessoal')+'. Semana que vem tem mais?'});news(s,{kind:'fx',icon:'🙃',title:'Você perdeu a aposta',text:'Vendeu '+v+', e a meta era '+A.n+'. '+d+' não perdeu a chance de postar.'});}}
 // lembranças que o escritório ganha com o tempo
 const lembrancas=s=>({braco:s.prog?.office?.braco?eqp(s).findIndex(x=>x.id===s.prog.office.braco.id):-1,cao:(s.life?.flags?.caramelo||0)>=2,copas:[100,500,2000].filter(n=>(s.history||[]).filter(h=>h.cycle!==s.cycle).reduce((a,h)=>a+(h.sold||0),0)+(s.sold||0)>=n).length,aposta:s.prog?.vitorias||0,deco:['globo','violao','vitrola','aquario','arcade'].filter(i=>s.life?.flags?.['deco_'+i]),festa:!!s.prog?.office?.festa&&s.prog.office.festa.week===week(s)});
 // estande: você conversa com a fila do concorrente. Acertar o ponto fraco dele leva gente embora.
 function fila(s,axis){const R=s.prog.rivals,r=campanhaNaRua(s);if(!r)throw Error('O estande já foi embora.');if(R.filaWeek===week(s))throw Error('A fila já ouviu você neste fim de semana.');R.filaWeek=week(s);const K=R.k[r.id],ok=r.weak===axis;if(ok){K.weak=K.focus=true;R.conv[r.cat]=(R.conv[r.cat]||0)+5;}else if(!K.wrong.includes(axis))K.wrong.push(axis);s.prog.town.fila=ok;}
 const opcoesFila=s=>{const r=campanhaNaRua(s);if(!r)return[];const K=s.prog.rivals.k[r.id],o=Object.keys(AXIS).filter(a=>a!==r.weak&&!(K.wrong||[]).includes(a)).sort((a,b)=>hash(s.id+a+week(s))-hash(s.id+b+week(s))).slice(0,2);return[r.weak,...o].sort((a,b)=>hash(s.id+b+week(s)+'o')-hash(s.id+a+week(s)+'o'));};
 // trégua: com respeito, o dono topa parar a guerra de preço
 function tregua(s){const R=s.prog.rivals,r=rivalNaCidade(s);if(!r)throw Error('Ninguém para combinar.');const m=R.m[r.id];if((R.tregua||-9)>week(s))throw Error('A trégua já está valendo.');R.tregua=week(s)+4;R.treguaId=r.id;m.cut=0;m.under=0;}
 // 2.15 · pedido de vizinho: alguém procura um produto com um atributo. Mostrar um que serve rende um post e um amigo.
 const VIZ={duda:'durability',teo:'versatility',antonio:'practicality',ze:'economy',lia:'quality',kaique:'performance',ro:'durability',marina:'practicality'};
 const vitrine=s=>[...((s.sold||0)>0||s.phase==='selling'?[s]:[]),...(s.portfolio||[])].filter(x=>x&&x.attributes&&x.name);
 function pedido(s){const q=s.prog?.town?.pedido;return q&&q.until>=week(s)?q:null;}
 function novoPedido(s,k,w){const T=s.prog.town;if(T.pedido&&T.pedido.until>=w)return;T.pedido=null;if(!vitrine(s).length||hash(k+'ped')>.65)return;const who=pick(Object.keys(VIZ).filter(x=>x!==T.pedUlt),k+'pedw');T.pedUlt=who;T.pedido={who,axis:VIZ[who],min:(s.level||4)>=6?3:2,until:w+3};}
 function mostrar(s,publish){const T=s.prog.town,q=pedido(s);if(!q)throw Error('Ninguém está procurando nada agora.');const b=vitrine(s).sort((a,b)=>(b.attributes[q.axis]||0)-(a.attributes[q.axis]||0))[0];if(!b)throw Error('Você ainda não tem produto para mostrar.');
  T.ok=(b.attributes[q.axis]||0)>=q.min;T.nome=b.name;if(!T.ok)return;T.pedido=null;T.favores=(T.favores||0)+1;
  addFx(s,{id:'vizinhanca',kind:'buff',icon:'🏘',name:'O bairro indica você',eff:'Conversão +5% em toda a empresa',src:'Você resolveu o pedido de um vizinho',mult:1.05,weeks:2,scope:'all'});
  const N={duda:'Duda',teo:'Téo',antonio:'Antônio',ze:'Zé dos Gadgets',lia:'Lia',kaique:'Kaique',ro:'Rô do Bar',marina:'Marina'}[q.who];
  if(s.social?.posts)publish(s,{id:s.id+':viz:'+week(s)+':'+q.who,origin:'consumer',fan:true,sentiment:'positive',authorId:'viz-'+q.who,author:N,context:'Do seu bairro',text:{durability:'Derrubei o '+b.name+' duas vezes e ele nem ligou. Quem fez mora aqui do lado!',versatility:'Usei o '+b.name+' em tudo que tenho em casa. Funcionou em tudo.',practicality:'Liguei o '+b.name+' sozinho, sem chamar meu neto. Gostei.',economy:'O '+b.name+' cabe no bolso do meu cliente. Difícil achar isso hoje.',quality:'O '+b.name+' é bonito até do lado de dentro. Reparem no acabamento.',performance:'Testei o '+b.name+' no limite. Não travou nenhuma vez.'}[q.axis],reactions:40+Math.floor(hash(s.id+':vl:'+week(s))*160),comments:['Onde compra?','É daqui do bairro? Que legal.']});
  if(T.favores%3===0)grantPiece(s,'Presente de '+N+'. O bairro gosta de você.',s.id+':fav:'+T.favores);}
 function townAct(s,what,publish=()=>{}){const P=ensure(s),wk=week(s);
  if(what==='mostrar'){mostrar(s,publish);return;}
  if(what.startsWith('papo:')){papo(s,+what.slice(5));return;}
  if(what.startsWith('post:')){postar(s,+what.slice(5),publish);return;}
  if(what.startsWith('cliente:')){const[,id,a]=what.split(':');virar(s,id,a,true);if(s.prog.viradaOk){s.campFollowers=(s.campFollowers||0)+15;const r=s.reviews.find(x=>String(x.id)===id);publish(s,{id:'cara:'+week(s),origin:'buyer',author:r.buyer,context:'Na praça',text:'Reclamei do '+s.name+' e dei de cara com quem fez. A pessoa parou, ouviu e resolveu ali mesmo. Mudei minha nota.',reactions:48,comments:['Isso não se vê todo dia.','E eu achando que era robô respondendo.']});}return;}
  if(what.startsWith('virar:')){const[,id,a]=what.split(':');virar(s,id,a);return;}
  if(what.startsWith('zap:')){zapResp(s,+what.slice(4));return;}
  if(what==='vitrine2'){addFx(s,{id:'vitrine2',kind:'buff',icon:'🪟',name:'Vitrine do Zé e da Lia',eff:'Conversão +4% em toda a empresa',src:'O manequim Gerente usa o seu produto',mult:1.04,weeks:4,scope:'all'});return;}
  if(what==='cumpre'){cumpre(s);return;}
  if(what==='pebolim'){pebolim(s);return;}
  if(what==='deco'){for(const x of eqp(s))animo(x,5);return;}
  if(what==='apostar'){apostar(s);return;}
  if(what.startsWith('sinuca:')){sinuca(s,what.endsWith('1'),publish);return;}
  if(what==='tregua'){tregua(s);return;}
  if(what.startsWith('fila:')){fila(s,what.slice(5));return;}
  if(what==='cartaz'){if(P.town.cartazWeek===wk)throw Error('O cartaz desta semana já está na parede.');P.town.cartazWeek=wk;addFx(s,{id:'cartaz',kind:'buff',icon:'🍺',name:'Cartaz no bar do Rô',eff:'Conversão +4% em toda a empresa',src:'O Rô deixou você colar',mult:1.04,weeks:1,scope:'all'});return;}
  if(what==='treino'){if(!s.productId||!(s.sold>0||s.phase==='selling'))throw Error('Você precisa de um produto à venda.');if(P.town.treinoWeek===wk)throw Error('A turma da Duda já testou nesta semana.');P.town.treinoWeek=wk;P.rivals.conv[s.productId]=(P.rivals.conv[s.productId]||0)+4;return;}
  if(what==='zeBuy'){if(P.town.zeWeek===wk)throw Error('O Seu Zé só recebe peça nova uma vez por semana.');if(!lockedPieces(s).length)throw Error('Você já tem todas as peças.');P.town.zeWeek=wk;grantPiece(s,'Comprada na loja do Seu Zé.',s.id+':ze:'+wk);}
  else if(what==='zeGift'){if(P.town.zeGift)throw Error('O Seu Zé já te deu uma peça.');P.town.zeGift=true;grantPiece(s,'O Seu Zé guardou para você.',s.id+':zegift');}
  else if(what==='kaique'){if(P.town.kaiqueWeek===wk)throw Error('O Kaique já gravou um vídeo nesta semana.');P.town.kaiqueWeek=wk;P.fans.bonus.inf=Math.min(2,P.fans.bonus.inf+1);news(s,{kind:'fx',icon:'🎥',title:'O Kaique vai falar da sua marca',text:'Sua próxima campanha começa com uma carta de Influenciador a mais.'});}
  else if(what==='mate'){P.town.mateWeek=wk;{const l=RIVALS[s.productId]||[],r=l.find(x=>!P.rivals.k[x.id]?.focus)||l[wk%Math.max(1,l.length)];P.town.line=r?DONO[r.id]+', da '+r.name+', tava aqui na areia se gabando: em '+String(AXIS[r.focus]).toLowerCase()+' ninguém ganha deles. O resto, desconversou.':'Hoje a praia tá quieta. Ninguém falou de negócio.';if(r&&P.rivals.k[r.id])P.rivals.k[r.id].focus=true;}}
  else if(what==='zeGossip'){if(P.town.gossipWeek===wk)throw Error('O Seu Zé já contou as novidades desta semana.');P.town.gossipWeek=wk;P.town.line=gossip(s);}
  else throw Error('Ação indisponível.');}
 function onHire(s,person){if(person?.ex){const R=ensure(s).rivals,r=allRivals().find(x=>x.id===person.ex.id);if(r){R.k[r.id].focus=true;R.k[r.id].weak=true;R.m[r.id].camp=2;R.press[r.cat]=Math.min(2,(R.press[r.cat]||0)+1);news(s,{kind:'fx',icon:'🕵',title:(person.name||'Quem chegou')+' veio da '+r.name,text:'Contou que o foco deles é '+AXIS[r.focus].toLowerCase()+' e o ponto fraco é '+AXIS[r.weak].toLowerCase()+'. Está no livro. A '+r.name+' não gostou e entrou em campanha.'});}}if(person?.area==='product')grantPiece(s,(person.name||'Quem chegou')+' trouxe uma peça do antigo emprego.',s.id+':hire:'+person.id);else if(person?.area==='marketing')grantCard(s,(person.name||'Quem chegou')+' trouxe uma carta que usava no antigo emprego.',s.id+':hire:'+person.id);}
 // ================= CONCORRENTES (1.17) =================
 const charm=p=>Math.max(9.9,Math.round(p/10)*10-.1),stage2=s=>!!s.office||(s.marketingExp||0)>=RIVAL_AT,matIndex=s=>s.prog?.mat?.v??1,pn=c=>G.products.find(x=>x.id===c).name.toLowerCase();
 // preço do rival: preço de partida da categoria × perfil do foco × bolsa (raiz de 0,4) × corte de preço
 function rivalPrice(s,r,cat){const m=s.prog?.rivals?.m?.[r.id]||{cut:0};return charm(CAT_PRICE[cat]*(r.mult||FOCUS_MULT[r.focus]*.75)*Math.pow(matIndex(s),.4)*(1-(m.cut||0)));}
 function rivalPrices(s,cat=s.productId){return(RIVALS[cat]||[]).map(r=>({id:r.id,name:r.name,price:rivalPrice(s,r,cat),cut:s.prog?.rivals?.m?.[r.id]?.cut||0,out:!!s.prog?.rivals?.m?.[r.id]?.out,known:s.prog?.rivals?.k?.[r.id]||{}}));}
 function avgRivalPrice(s,cat=s.productId){return nearestRival(s,cat)?.price||0;}
 function nearestRival(s,cat=s.productId){const L=rivalPrices(s,cat).filter(x=>!x.out);if(!L.length||!(s.price>0))return null;return L.sort((a,b)=>Math.abs(a.price-s.price)-Math.abs(b.price-s.price))[0];}
 // estágio 2: (preço do concorrente mais próximo / seu preço) elevado a 0,25, limitado entre −12% e +8%
 function priceComp(s){if(!stage2(s)||!s.productId||!RIVALS[s.productId]||!(s.price>0))return 1;const pm=avgRivalPrice(s);if(!pm)return 1;return Math.round(Math.max(.88,Math.min(1.08,Math.pow(pm/s.price,.25)))*1000)/1000;}
 // bolsa de componentes (1.19): índice 100% = preço normal.
 // Todo dia: hoje = ontem + 15% × (onda − ontem) + embalo + demanda dos rivais + ruído de ±1,5%.
 // Onda: ciclo dos fornecedores de ~6 semanas (30 dias úteis) que leva a bolsa de ~85% a ~115%. Embalo: tendência que persiste alguns dias (até ±2,5%/dia).
 // Demanda: 2% × (compras dos rivais hoje / compras normais − 1). Notícias: ~1 por mês, ±12% a 18% de uma vez.
 // Sua compra não muda o preço do próprio lote (que tem desconto por volume): ela sobe a bolsa em lote/2.000 para as próximas compras.
 const LIQ=2000;
 function matPrice(s){return matIndex(s);}
 function onBuy(s,q){const P=ensure(s),dv=Math.max(0,q)/LIQ;P.mat.v=Math.round(Math.min(1.6,P.mat.v+dv)*1000)/1000;P.mat.hist[P.mat.hist.length-1]=P.mat.v;{const c=P.mat.candles?.at(-1);if(c){c.c=P.mat.v;c.h=Math.max(c.h,P.mat.v+.005);c.you=(c.you||0)+q;}}P.mat.why='Sua compra de '+q.toLocaleString('pt-BR')+' unidades subiu a bolsa em '+Math.round(dv*100)+' pontos.';}
 function onDay(s){const P=ensure(s),M=P.mat,d=s.weekly?.days||0,h=t=>hash(s.id+':mat:'+t+':'+d);
  M.phase??=hash(s.id+':phase')*Math.PI*2;M.m??=0;
  const wave=1+.26*Math.sin(2*Math.PI*d/30+M.phase);
  M.m=Math.max(-.025,Math.min(.025,.75*M.m+(h('m')-.5)*.02));
  let normal=0,today=0;for(const r of allRivals()){const x=P.rivals.m[r.id];normal+=r.pace;today+=r.pace*Math.pow(1/M.v,.8)*(x.camp>0?1.3:1)*(x.out>0?0:1);}
  const demand=normal?.02*(today/normal-1):0;
  const open=M.v;let v=M.v+.15*(wave-M.v)+M.m+demand+(h('n')-.5)*.03,why=null,rivalBuy=null;
  if(h('rb')<.07){const rr=pick(allRivals(),s.id+':rb:'+d),q=100+Math.round(h('rq')*300);v+=q/LIQ;rivalBuy={name:rr.name,q};}
  if(d-(M.lastEvent??-99)>=10&&h('ev')<.06){const up=h('dir')<.5,size=.12+h('sz')*.06,p=Math.round(size*100);v+=up?size:-size;M.lastEvent=d;
   why=up?pick(['Falta de chips no mundo: componentes subiram '+p+'% de uma vez.','Porto parado por greve: componentes subiram '+p+'% de uma vez.'],s.id+':evu:'+d):pick(['Fábrica nova de componentes abriu: preços caíram '+p+'% de uma vez.','Estoque encalhado nos fornecedores: componentes caíram '+p+'% de uma vez.'],s.id+':evd:'+d);
   news(s,{kind:'fx',icon:up?'📈':'📉',title:up?'Componentes em alta':'Componentes em baixa',text:why+(up?' Hora de segurar a mão nos lotes.':' Boa hora para estocar.')});}
  M.v=Math.round(Math.max(.7,Math.min(1.6,v))*1000)/1000;M.hist.push(M.v);if(M.hist.length>20)M.hist.shift();
  M.candles??=[];const wk=.006+h('w')*.02;M.candles.push({d,o:open,c:M.v,h:Math.round((Math.max(open,M.v)+wk)*1000)/1000,l:Math.round((Math.min(open,M.v)-wk*.8)*1000)/1000,rival:rivalBuy,news:why?(why.split(':')[0]):null});if(M.candles.length>30)M.candles.shift();
  if(rivalBuy&&!why)why=rivalBuy.name+' comprou '+rivalBuy.q+' unidades e a bolsa subiu.';
  if(why){M.why=why;return;}const t=M.hist.length>=5?M.v-M.hist[M.hist.length-5]:0;
  M.why=Math.abs(t)<.03?'Mercado estável nos últimos dias.':(t>0?'Em alta nos últimos dias':'Em baixa nos últimos dias')+(t<0&&today<normal*.92?': os concorrentes estão comprando menos.':t>0&&today>normal*1.08?': os concorrentes estão comprando mais.':(wave-1)*t>0?': o ciclo dos fornecedores está '+(t>0?'subindo.':'caindo.'):'.');}
 function catSold(s,cat){return(s.history||[]).filter(h=>h.productId===cat&&h.cycle!==s.cycle).reduce((n,h)=>n+(h.sold||0),0)+(s.productId===cat?s.sold||0:0)+(s.portfolio||[]).filter(p=>p.productId===cat).reduce((n,p)=>n+(p.sold||0),0);}
 // vendas da semana do rival = ritmo × (1/bolsa)^0,8 × campanha 1,3 × (0 se sem estoque) × vantagem de preço − clientes que você tirou + clientes que voltaram para ele
 function rivalWeek(s,cat){const R=s.prog.rivals,total=catSold(s,cat),mine=Math.max(0,total-(R.snap[cat]??0));R.snap[cat]=total;const M=matIndex(s),row={w:week(s),you:mine},conv=R.conv[cat]||0;R.conv[cat]=0;
  for(const r of RIVALS[cat]){const m=R.m[r.id],adv=s.productId===cat&&s.price>0?Math.max(.8,Math.min(1.25,Math.pow(s.price/rivalPrice(s,r,cat),.5))):1;row[r.id]=Math.max(0,Math.round(r.pace*Math.pow(1/M,.8)*(m.camp>0?1.3:1)*(m.out>0?0:1)*adv-conv*6/RIVALS[cat].length+(m.lost||0)));m.lost=0;}
  (R.hist[cat]??=[]).push(row);if(R.hist[cat].length>12)R.hist[cat].shift();}
 function ranking(s,cat=s.productId){const r=RIVALS[cat];if(!r)return[];const H=s.prog?.rivals?.hist?.[cat]||[];
  const sum=rows=>{const t={you:0};r.forEach(x=>t[x.id]=rows.length?0:x.pace);rows.forEach(z=>{t.you+=z.you||0;r.forEach(x=>t[x.id]+=z[x.id]||0);});return t;};
  const share=t=>{const tot=Object.values(t).reduce((a,b)=>a+b,0)||1;return k=>Math.round(t[k]/tot*100);},now=sum(H.slice(-4)),sn=share(now),sp=share(sum(H.slice(-5,-1))),tr=k=>H.length>=2?sn(k)-sp(k):0;
  return[...r.map(x=>({id:x.id,name:x.name,units:now[x.id],share:sn(x.id),trend:tr(x.id),rival:true})),{id:'you',name:s.company||'Você',units:now.you,share:sn('you'),trend:tr('you'),you:true}].sort((a,b)=>b.units-a.units);}
 function passCheck(s,cats,w){const R=s.prog.rivals;for(const cat of cats){if((R.hist[cat]||[]).length<2)continue;const rk=ranking(s,cat),me=rk.findIndex(x=>x.you);rk.slice(me+1).filter(x=>x.rival&&!R.passed[x.id]&&rk[me].units>0).forEach(x=>{R.passed[x.id]=w;const n=Object.keys(R.passed).length;news(s,{kind:'fx',icon:'🏆',title:'Você passou a '+x.name+' em '+pn(cat),text:'Nas últimas 4 semanas você vendeu mais que ela. De prêmio, '+(n%2?'uma carta nova':'uma peça nova')+'.'});(n%2?grantCard:grantPiece)(s,'Prêmio por passar a '+x.name+' no ranking.',s.id+':pass:'+x.id);});}}
 function rpost(s,publish,id,r,cat,o){publish(s,{id,origin:'media',mediaType:'rival',authorId:'rival-'+r.id,author:r.name,handle:r.id,verified:true,context:'Concorrente · '+G.products.find(x=>x.id===cat).name,product:r.name+' '+G.products.find(x=>x.id===cat).name,image:{kind:cat,color:r.color},reactions:30+Math.floor(hash(id+'lk')*220),comments:[],...o});}
 // o mercado da semana: estoque, preço, campanha, cópia, comparativo, provocação, fã do rival e assédio
 function market(s,publish,k,w){const P=s.prog,R=P.rivals,cur=s.productId&&RIVALS[s.productId]?s.productId:null;if(!cur)return;let ev=0;
  if(P.mat.v>=1.25&&hash(k+'out')<.5){const r=pick(RIVALS[cur],k+'outr');R.m[r.id].out=1;ev++;rpost(s,publish,k+':out',r,cur,{headline:r.name+' está sem estoque de '+pn(cur),text:'Com os componentes caros, a '+r.name+' não conseguiu produzir nesta semana.'});if(stage2(s))addFx(s,{id:'out-'+r.id,kind:'buff',icon:'📦',name:r.name+' sem estoque',eff:'Conversão +12% em '+pn(cur),src:'A bolsa de componentes passou de 125%',mult:1.12,weeks:1,scope:cur});}
  if(!stage2(s))return;
  const rk=ranking(s,cur),my=rk.find(x=>x.you)?.share||0,launched=P.lastLaunchWeek===w;
  if(s.price>0)for(const r of RIVALS[cur]){const m=R.m[r.id],rp=rivalPrice(s,r,cur);if(R.treguaId===r.id&&R.tregua>w)m.under=0;else if(s.price<rp*.95&&s.price>rp*.7){m.under++;if(m.under>=2&&m.cut<.2){m.cut=Math.round((m.cut+.1)*100)/100;m.under=0;R.k[r.id].react=true;ev++;rpost(s,publish,k+':cut:'+r.id,r,cur,{headline:r.name+' baixou o preço do '+pn(cur)+' para R$ '+rivalPrice(s,r,cur).toFixed(2).replace('.',','),text:'Ela passou duas semanas mais cara que você e cansou.'});}}else{m.under=0;if(m.cut>0)m.cut=Math.max(0,Math.round((m.cut-.05)*100)/100);}}
  if(ev<2&&(my>=20||launched)&&hash(k+'camp')<.35){const r=pick(RIVALS[cur],k+'cr');if(w-(R.lastCamp[r.id]??-9)>=3&&!R.m[r.id].camp){R.m[r.id].camp=2;R.lastCamp[r.id]=w;R.press[cur]=Math.min(2,(R.press[cur]||0)+1);ev++;rpost(s,publish,k+':camp',r,cur,{headline:r.name+' entra em campanha pesada de '+pn(cur),text:'Tem outdoor e influenciador dela por todo lado. Na sua próxima campanha, parte das pessoas já vai estar com a '+r.name+'.'});}}
  if(ev<2&&rk[0]?.you&&hash(k+'copy')<.25&&!P.fx.some(f=>f.id==='copiou-'+cur&&f.until>w)){const r=pick(RIVALS[cur],k+'cp');ev++;addFx(s,{id:'copiou-'+cur,kind:'debuff',icon:'🪞',name:r.name+' copiou você',eff:'Conversão −10% em '+pn(cur),src:'Você lidera o ranking e virou alvo',mult:.9,weeks:3,scope:cur,rival:r.id});rpost(s,publish,k+':copy',r,cur,{headline:r.name+' lança um '+pn(cur)+' parecido com o da '+(s.company||'concorrência'),text:'Você vende mais que todo mundo, então copiaram você.'});}
  const revs=s.reviews||[];if(ev<2&&revs.length>=5&&hash(k+'cmp')<.25){const r=pick(RIVALS[cur],k+'cmpr'),mine=revs.reduce((n,x)=>n+x.stars,0)/revs.length,f=v=>v.toFixed(1).replace('.',',');ev++;publish(s,{id:k+':cmp',origin:'media',mediaType:'seo',authorId:'media-seo',author:'Guia Compra Certa',handle:'guiacompracerta',verified:true,context:'Comparativo',headline:(s.name||'Seu produto')+' × '+r.name+': '+f(mine)+' contra '+f(r.rating),product:s.name,text:mine>r.rating+.1?'Na nota dos clientes, o '+s.name+' levou a melhor.':mine<r.rating-.1?'Na nota dos clientes, a '+r.name+' ainda está na frente.':'Empatou na nota dos clientes.',reactions:80+Math.floor(hash(k+'cmpl')*300),comments:[]});if(mine>r.rating+.1)addFx(s,{id:'cmp',kind:'buff',icon:'🥇',name:'Ganhou o comparativo',eff:'Conversão +8% em '+pn(cur),src:'Guia Compra Certa: '+f(mine)+' contra '+f(r.rating)+' da '+r.name,mult:1.08,weeks:2,scope:cur});else if(mine<r.rating-.1)addFx(s,{id:'cmp',kind:'debuff',icon:'🥈',name:'Perdeu o comparativo',eff:'Conversão −6% em '+pn(cur),src:'Guia Compra Certa: '+f(mine)+' contra '+f(r.rating)+' da '+r.name,mult:.94,weeks:2,scope:cur});}
  if(ev<2&&(my>=25||Object.values(R.passed).includes(w))&&hash(k+'prov')<.3){const r=pick(RIVALS[cur],k+'pv');ev++;rpost(s,publish,k+':prov',r,cur,{provoke:r.id,headline:pick(['Mais um '+pn(cur)+' querendo aparecer? A gente faz isso há anos 😏','Tem marca nova achando que entende de '+pn(cur)+'. Fica a dica: '+AXIS[r.focus].toLowerCase()+' não se improvisa.','Adoro concorrente novo. Rende umas boas risadas no almoço.'],k+'pvl'),text:'A '+r.name+' provocou você no Nexus. Vai responder?'});}
  if(hash(k+'rfan')<.3){const r=pick(RIVALS[cur],k+'rf'),who=pick(['Rafa Lins','Gabi Souza','Téo Martins','Lia Prado','Nando Reis','Cris Alves'],k+'rfw');publish(s,{id:k+':rfan',origin:'consumer',rivalFan:r.id,sentiment:'negative',authorId:'rf-'+who,author:who,context:'Cliente da '+r.name,text:WEAK_LINE[r.weak](r.name,pn(cur)),reactions:5+Math.floor(hash(k+'rfl')*60),comments:[]});}
  poach(s,w,k);}
 function poach(s,w,k){const R=s.prog.rivals,T=s.team;if(!T?.staff?.length)return;
  if(R.poach&&w>R.poach.week){const p=T.staff.find(x=>x.id===R.poach.id);if(p){if((p.motivation||0)<40){T.staff=T.staff.filter(x=>x!==p);const o=(s.weekly?.obligations||[]).find(x=>x.active&&(x.id==='salary:'+p.id||x.id.startsWith('salary:'+p.id+':')));if(o)o.active=false;news(s,{kind:'fx',icon:'🚪',title:p.name+' foi para a '+R.poach.name,text:'A motivação ficou abaixo de 40 e a outra empresa levou.'});}else news(s,{kind:'fx',icon:'🤝',title:p.name+' recusou a proposta da '+R.poach.name,text:'A motivação passou de 40 e ninguém saiu.'});}R.poach=null;return;}
  if(R.poach)return;const low=T.staff.filter(p=>(p.motivation||0)<40);if(!low.length||hash(k+'poach')>=.2)return;const p=pick(low,k+'pp'),r=pick(RIVALS[s.productId],k+'pr');R.poach={id:p.id,name:r.name,week:w};news(s,{kind:'fx',icon:'📨',title:'A '+r.name+' fez uma proposta para '+p.name,text:'Se a motivação de '+p.name+' não passar de 40 até o fim da próxima semana, a proposta é aceita. Treino e bons resultados ajudam.'});}
 // avaliações: nota baixa pode voltar para o rival; nota 5 pode ter vindo dele
 function onReview(s,e,rand){const r=RIVALS[s.productId];if(!r||!s.prog)return;const R=ensure(s).rivals;if(e.stars<=2&&rand('switch')<.35){const x=pick(r,s.id+':sw:'+s.sold);R.m[x.id].lost=(R.m[x.id].lost||0)+1;e.feedback=(e.feedback?e.feedback+' ':'')+'Voltei pra '+x.name+'.';e.switched=x.id;}else if(e.stars===5&&rand('won')<.3){const x=pick(r,s.id+':wn:'+s.sold);R.conv[s.productId]=(R.conv[s.productId]||0)+.25;e.feedback=(e.feedback?e.feedback+' ':'')+'Larguei a '+x.name+' por esse.';e.won=x.id;}}
 // tabuleiro: cada cliente do rival convertido tira 6 vendas dele na semana
 function onBoard(s,cat,n){if(!RIVALS[cat]||!(n>0))return;const R=ensure(s).rivals;R.conv[cat]=(R.conv[cat]||0)+n;}
 function boardPress(s){return stage2(s)&&s.productId?(s.prog?.rivals?.press?.[s.productId]||0):0;}
 function replyRival(s,post,tone){const P=s.prog,R=P.rivals,co='@'+(s.company||'empresa')+': ';let good;
  if(post.provoke){const r=allRivals().find(x=>x.id===post.provoke),revs=s.reviews||[],avg=revs.length?revs.reduce((n,x)=>n+x.stars,0)/revs.length:0;let fx;
   if(tone==='thanks'){good=true;fx=['elegancia','🎩','Resposta elegante',1.05];}else if(tone==='explain'){good=avg>=r.rating;fx=good?['numeros','📊','Respondeu com números',1.08]:['pegoumal','😬','Pegou mal',.94];}else{good=avg>=4.2;fx=good?['viral','🔥','Resposta viralizou',1.12]:['pegoumal','😬','Pegou mal',.92];}
   addFx(s,{id:'resp-'+fx[0],kind:fx[3]>=1?'buff':'debuff',icon:fx[1],name:fx[2],eff:'Conversão '+(fx[3]>=1?'+':'−')+Math.round(Math.abs(fx[3]-1)*100)+'% em toda a empresa',src:'Resposta à provocação da '+r.name,mult:fx[3],weeks:2,scope:'all'});
   post.comments=[...(post.comments||[]),co+tauntLines(s,r)[tone],good?'Mandou bem!':'Eita, essa doeu… em vocês.'];
   P.fans.replied[post.id]={tone,good,fx:fx[2]};if(good)post.reactions=(post.reactions||0)+40;return good;}
  const r=allRivals().find(x=>x.id===post.rivalFan);good=tone!=='joke';
  post.comments=[...(post.comments||[]),co+{thanks:'Poxa, que chato. Se quiser testar o nosso, me chama.',explain:'O nosso aguenta bem isso aí. Te mando o teste que a gente fez?',joke:'Clássico da '+r.name+' 😂'}[tone],good?post.author.split(' ')[0]+': Vou dar uma olhada no de vocês.':post.author.split(' ')[0]+': Não achei graça.'];
  if(good){P.fans.bonus.m=Math.min(2,P.fans.bonus.m+1);R.conv[r.cat]=(R.conv[r.cat]||0)+4;R.k[r.id].weak=true;}else P.fans.bonus.d=Math.min(3,P.fans.bonus.d+1);
  P.fans.replied[post.id]={tone,good};return good;}
 // segredos dos rivais: ponto fraco primeiro, depois o jeito de reagir a preço
 function nextSecret(s){const R=s.prog?.rivals;if(!R?.k)return null;const cats=[s.productId,...(s.unlocked||[])].filter((c,i,a)=>c&&RIVALS[c]&&a.indexOf(c)===i);for(const c of cats)for(const r of RIVALS[c]){const K=R.k[r.id]||{};if(!K.weak)return{r,cat:c,item:'weak'};}for(const c of cats)for(const r of RIVALS[c]){const K=R.k[r.id]||{};if(!K.react)return{r,cat:c,item:'react'};}return null;}
 function reveal(s,why){const n=nextSecret(s);if(!n){news(s,{kind:'fx',icon:'🕵',title:why,text:'Não sobrou nada para descobrir dos concorrentes liberados.'});return null;}const K=s.prog.rivals.k[n.r.id];K.focus=true;K[n.item]=true;const t=n.item==='weak'?'O ponto fraco da '+n.r.name+' em '+pn(n.cat)+' é '+AXIS[n.r.weak].toLowerCase()+'. Faça um produto forte nisso e os clientes dela vêm.':'A '+n.r.name+' baixa o preço em 10% quando você fica 5% mais barato por 2 semanas seguidas.';news(s,{kind:'fx',icon:'🕵',title:why+': '+n.r.name,text:t+' Está no livro.'});return t;}
 function gossip(s){const P=s.prog,R=P.rivals,cur=s.productId&&RIVALS[s.productId]?s.productId:(s.unlocked||[]).find(c=>RIVALS[c]);if(!cur)return 'Essa semana ninguém me contou nada.';const leader=RIVALS[cur][0];
  if(R.passed[leader.id]&&!P.town.zeVitrine){P.town.zeVitrine=true;return 'Tirei a '+leader.name+' da vitrine e botei o seu. Tá saindo mais, sabia?';}
  const soon=RIVALS[cur].find(r=>R.m[r.id].under===1);if(soon)return 'Ouvi do fornecedor que a '+soon.name+' tá pra baixar o preço. Vocês estão mais baratos e eles não gostaram.';
  const t=reveal(s,'Fofoca do Seu Zé');return t?'Conserto muita coisa aqui, sabe? '+t:'Dos concorrentes, já te contei tudo o que eu sei.';}
 function deduceRival(s,rid,axis){const slot=deduceSlot(s);if(!slot.ok)throw Error(slot.why);const r=allRivals().find(x=>x.id===rid),K=ensure(s).rivals.k[rid];if(!r)throw Error('Concorrente indisponível.');if(!AXIS[axis])throw Error('Escolha um atributo.');if(K.weak)throw Error('Já sabemos o ponto fraco.');if(K.wrong.includes(axis))throw Error('Esse atributo já foi descartado.');s.prog.tried[slot.window.id]=true;const ok=r.weak===axis;if(ok){K.weak=true;K.focus=true;}else K.wrong.push(axis);return ok;}
 function tagCandidates(s,list){if(!stage2(s)||!list?.length)return;const cats=(s.unlocked||[]).filter(c=>RIVALS[c]);if(!cats.length||hash(s.id+':cand:'+(s.team?.seq||0))>=.3)return;const cat=pick(cats,s.id+':cc:'+(s.team?.seq||0)),r=pick(RIVALS[cat],s.id+':cr:'+(s.team?.seq||0));list[0].ex={id:r.id,name:r.name};}
 return{clienteNaRua,hash,pick,RIVAL_AT,boardStage,boardScene,startLevel,devCostNew,nextGoal,ALL_PIECES,STARTER_PIECES,ALL_CARDS,STARTER_CARDS,CARD_NAMES,RIVALS,ACH,replyOptions,RESEARCH_COST,CREDIT_AT,LINE_KIND,LINE_SYM,AXIS,ensure,research,finishLab,onLaunch,onWeek,addFx,effects,factor,fit,achieve,checkAch,reply,countPost,consumerComments,boardBonus,useBoard,ranking,truth,deduceSlot,deduce,bookStats,townAct,onHire,allRivals,rivalPrices,avgRivalPrice,nearestRival,priceComp,matIndex,matPrice,onBuy,onDay,onReview,onBoard,boardPress,deduceRival,tagCandidates,catSold,stage2,nextSecret,lockedPieces,lockedCards,lockedCats,week,pedido,vitrine,rivalNaCidade,campanhaNaRua,metaAposta,opcoesFila,DONO,papoDe,dupla,emAlta,podeVirar,gestos,zapDe,NOMEZ,lembrancas,semana:week};
})();
if(typeof module!=='undefined')module.exports=Progress;
