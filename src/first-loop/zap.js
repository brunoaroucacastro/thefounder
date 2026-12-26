/* 2.60 · motor do Zap: laços, prazos, convites, combinados e o calendário. Não tem texto de história aqui, ele fica em zap-historias.js.
   Tudo mora em s.life.zap. Dia útil d: semana = floor(d/5)+1, dia da semana = d%5. Sábado = 5, domingo = 6. */
const Zap=(()=>{
 const H=typeof ZapHistorias!=='undefined'?ZapHistorias:require('./zap-historias.js'),Hi=typeof Historia!=='undefined'?Historia:require('./historia.js');
 Object.assign(H.contatos,Hi.contatos);const HISTM=Object.values(Hi.ZAP);// 2.61 · as conversas da história entram na mesma lista de contatos
 const MSG=Object.fromEntries([...H.mensagens,...HISTM].map(m=>[m.id,m])),DIAS=['segunda','terça','quarta','quinta','sexta','sábado','domingo'],GUARDA=60;
 const hash=t=>{let h=2166136261;for(const c of String(t)){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}h^=h>>>15;h=Math.imul(h,2246822507);h^=h>>>13;return(h>>>0)/4294967296;};
 const dia=s=>s.weekly?.days||0,folga=s=>s.weekly&&s.weekly.stage!=='work',fds=s=>folga(s)||!!s.weekly?.effect?.weekend;
 const semana=s=>folga(s)?(s.weekly.reports||[]).length:Math.floor(dia(s)/5)+1;
 const agora=s=>dia(s)*60+(s.weekly?.minute||0);
 function est(s){s.life??={};s.life.friends??={};s.life.flags??={};if(!s.life.zap){s.life.zap={c:{},f:[],comb:[],marcos:[],mem:{},feitas:{},ult:null,tk:0,seq:0,usado:null,av:null};for(const m of MARCOS)if(m.v(s)&&dia(s)>1)s.life.zap.marcos.push({id:m.id});}return s.life.zap;}
 const ct=(z,who)=>z.c[who]??={m:[],n:0,q:null,cv:0};
 // ---------- laço: 0 conhecido, 1 próximo, 2 de casa. Não existe barra na tela, só o jeito de falar
 const laco=(s,who)=>s.life?.friends?.[who]||0,fase=(s,who)=>laco(s,who)>=6?2:laco(s,who)>=3?1:0;
 const soma=(s,who,n)=>{if(n&&Hi.tem(who))Hi.mexe(s,who,n*3);else if(n&&!H.contatos[who]?.grupo)s.life.friends[who]=Math.max(who==='mom'||who==='nilton'?0:1,Math.min(9,laco(s,who)+n));};
 const ativo=(s,who)=>{const c=H.contatos[who];return!!c&&!!c.nome&&(c.quando==='hist'&&Hi.contato(s,who)||c.quando==='sempre'||c.quando==='lote'&&!!s.life?.flags?.lote||c.quando==='cidade'&&laco(s,who)>=1);};
 const ativos=s=>Object.keys(H.contatos).filter(w=>ativo(s,w));
 const nome=(s,who)=>H.contatos[who]?.quando==='hist'&&!H.contatos[who].grupo?Hi.nome(s,who):H.contatos[who]?.nome||'';
 const nomeDia=(s,d)=>DIAS[d%5]+(Math.floor(d/5)>Math.floor(dia(s)/5)?' que vem':'');
 const diz=(s,t,d,who)=>Hi.diz(s,String(t).replaceAll('{dia}',d||''),Hi.VOLTA[who]||who);
 // ---------- balões
 function balao(s,who,b,eu,d){const z=est(s),c=ct(z,who),o=typeof b==='string'?{t:b}:b,m={t:diz(s,o.t||'',d,who),w:semana(s),di:folga(s)?5:dia(s)%5,h:s.weekly?.minute||0};if(eu)m.eu=1;if(o.foto)m.foto=o.foto;if(o.local)m.local=o.local;if(o.quem)m.quem=o.quem==='{par}'?Hi.nome(s,'par'):Hi.nome(s,o.quem);m.b=(s.batches||[]).length;c.m.push(m);if(c.m.length>GUARDA)c.m.splice(0,c.m.length-GUARDA);if(!eu){c.n++;z.av={k:++z.seq,who,q:m.quem||nome(s,who),t:m.t||'Mandou uma foto'};}}
 // r = resposta de conversa (anda até com o jogo pausado); at = hora marcada
 function fala(s,who,list,o={}){const z=est(s);let k=o.at??null,r=z.tk+(o.peso?16:6);for(const x of z.f)if(x.who===who&&x.r!=null&&k==null)r=Math.max(r,x.r+4);(list||[]).forEach((b,i)=>{const it={who,b,d:o.d};if(b.ef)it.ef=b.ef;if(k!=null){it.at=k;k+=3;}else{it.r=r;r+=5+Math.min(6,Math.round(String(b.t||b).length/12));}if(o.peso)it.peso=1;if(i===list.length-1&&o.fim)it.fim=o.fim;z.f.push(it);});}
 function entrega(s,it){const z=est(s),c=ct(z,it.who);if(it.b)balao(s,it.who,it.b,0,it.d);if(it.efeito)efeito(s,it.efeito);if(it.ef)Hi.aplica(s,it.ef,Hi.VOLTA[it.who]||it.who);if(it.laco)soma(s,it.who,it.laco);if(it.fim)c.q=it.fim;}
 function anda(s,so){const z=s.life?.zap;if(!z?.f.length)return;z.tk++;if(!so&&fds(s))so=true;const n=agora(s),vai=z.f.filter(x=>x.r!=null?x.r<=z.tk:!so&&x.at<=n);if(!vai.length)return;z.f=z.f.filter(x=>!vai.includes(x));for(const it of vai)entrega(s,it);}
 // ---------- consequências
 let X={};// progress.js entrega addFx, carta e ânimo aqui
 const liga=o=>{X=o;Hi.liga(o);};
 function efeito(s,e){if(!e)return;if(e.caixa){s.cash=Math.round((s.cash+e.caixa)*100)/100;if(e.caixa<0)s.operatingCost=Math.round(((s.operatingCost||0)-e.caixa)*100)/100;}
  if(e.vendas&&X.addFx)X.addFx(s,{id:'zap:'+e.vendas.nome,kind:e.vendas.mult<1?'debuff':'buff',icon:'✉️',name:e.vendas.nome,eff:'Conversão '+(e.vendas.mult<1?'−':'+')+Math.round(Math.abs(e.vendas.mult-1)*100)+'%',src:'Uma conversa no Zap',mult:e.vendas.mult,weeks:e.vendas.semanas||1,scope:'all'});
  if(e.seguidores)s.campFollowers=Math.max(0,(s.campFollowers||0)+e.seguidores);if(e.roupa)s.life.owned=[...new Set([...(s.life.owned||['basic']),e.roupa])];if(e.carta&&X.carta)X.carta(s);if(e.equipe&&X.equipe)X.equipe(s,e.equipe);}
 function aplica(s,who,o,ref,peso){const z=est(s);soma(s,who,o.laco||0);if(o.ef)Hi.aplica(s,o.ef,Hi.VOLTA[who]||who);if(o.lembra)z.mem[o.lembra]=dia(s)+1;efeito(s,o.efeito);fala(s,who,o.r,{peso});
  if(o.comb)combina(s,who,{...o.comb,ref:o.comb.ev?'h:'+o.comb.ev:ref});if(o.depois){const D=o.depois,at=(dia(s)+D.dias)*60+6+Math.floor(hash(s.id+ref)*30);fala(s,who,D.r,{at});const u=z.f.at(-1);u.efeito=D.efeito;u.laco=D.laco;}}
 // ---------- a pessoa puxa assunto
 function manda(s,m){const z=est(s),c=ct(z,m.de),due=m.prazo?dia(s)+m.prazo:null,at=dia(s)*60+4+Math.floor(hash(s.id+m.id+dia(s))*28);z.feitas[m.id]=dia(s)+1;z.ult=m.de;c.q=null;
  fala(s,m.de,m.texto,{at,d:due!=null?nomeDia(s,due):'',fim:m.opcoes?{id:m.id,due}:null});}
 function serve(s,m,z){if(z.feitas[m.id]||!ativo(s,m.de)||fase(s,m.de)<(m.fase||0)||semana(s)<(m.semana||1)||m.se&&!z.mem[m.se]||m.senao&&z.mem[m.senao])return false;const c=z.c[m.de];if(c?.q?.due!=null||z.f.some(x=>x.who===m.de))return false;
  if((m.opcoes||[]).some(o=>o.comb)&&(dia(s)%5>2||s.life.flags.momLunch==='yes'&&m.de==='mom'||z.comb.some(k=>k.who===m.de)))return false;return true;}
 function escolhe(s){const z=est(s),L=ativos(s),d=dia(s),k=s.id+':zap:'+d;if(!L.length)return;const abertas=Object.values(z.c).filter(c=>c.q?.due!=null).length;let M=H.mensagens.filter(m=>serve(s,m,z)&&(abertas<2||!m.prazo));if(!M.length)return;
  // poucos contatos, poucas mensagens: cerca de uma por semana no começo e três com o bairro todo
  if(z.ult!=null&&hash(k)>Math.min(.6,.2+.09*L.length))return;const outros=M.filter(m=>m.de!==z.ult);if(outros.length)M=outros;const quem=[...new Set(M.map(m=>m.de))],w=quem[Math.floor(hash(k+'q')*quem.length)];manda(s,M.find(m=>m.de===w));}
 // história: o que é importante chega primeiro, e grupo não disputa lugar com conversa
 const combH=(s,z)=>z.comb.some(c=>c.ref.startsWith('h:')&&c.w>=semana(s));
 function historia(s){const z=est(s),d=dia(s),k=s.id+':hist:'+d;let foi=false;Hi.est(s);
  const pronta=m=>{const c=z.c[m.de];if(c?.q&&(c.q.due!=null||/^Z-(MAE0|PAI0)$/.test(c.q.id))||z.f.some(x=>x.who===m.de)||!ativo(s,m.de)||!Hi.valeZap(s,m))return false;return!(m.opcoes||[]).some(o=>o.comb)||d%5<=2&&!combH(s,z);};
  const L=HISTM.filter(pronta),um=L.filter(m=>!H.contatos[m.de].grupo),gr=L.filter(m=>H.contatos[m.de].grupo),abertas=Object.values(z.c).filter(c=>c.q?.due!=null).length;
  const pr=um.find(m=>m.prio);if(pr){manda(s,pr);foi=true;}else{const M=um.filter(m=>(!m.prazo||abertas<2)&&(m.de!==z.ult||um.every(x=>x.de===z.ult))),q=[...new Set(M.map(m=>m.de))];if(q.length&&hash(k)<.55){const w=q[Math.floor(hash(k+'w')*q.length)];manda(s,M.find(m=>m.de===w));foi=true;}}
  const g=gr.find(m=>m.prio)||(hash(k+'g')<.35?gr[Math.floor(hash(k+'gw')*gr.length)]:null);if(g)manda(s,g);return foi;}
 function onDia(s){const z=est(s),d=dia(s);
  for(const who of Object.keys(z.c)){const q=z.c[who].q;if(q?.due!=null&&d>q.due){z.c[who].q=null;const m=MSG[q.id];if(m?.some){soma(s,who,m.some.laco||0);if(m.some.lembra)z.mem[m.some.lembra]=d+1;if(m.some.ef)Hi.aplica(s,m.some.ef,Hi.VOLTA[who]||who);efeito(s,m.some.efeito);fala(s,who,m.some.r,{at:d*60+3});}}}
  for(const m of MARCOS)if(!z.marcos.some(x=>x.id===m.id)&&m.v(s))marco(s,m.id,m.ic,m.t,Math.floor((d-1)/5)+1,(d-1)%5);
  if(!historia(s))escolhe(s);}
 function responde(s,who,i){const z=est(s),c=ct(z,who),q=c.q;if(!q)throw Error('Essa conversa já passou.');const list=opcoes(s,who),o=list[i];if(!o)throw Error('Escolha uma resposta.');c.q=null;c.n=0;balao(s,who,o.t,1);
  if(q.troca){if(i===0){fala(s,who,[o.sim]);combina(s,who,{ic:o.v.ic,nome:o.v.nome,di:o.di,ref:'v:'+o.v.id});}else fala(s,who,['Tá bom. Fica pra outra.']);return;}
  aplica(s,who,o,q.id+':'+i,MSG[q.id].peso);}
 function opcoes(s,who){const q=s.life?.zap?.c[who]?.q;if(!q)return[];if(q.troca){const v=H.contatos[who].convites.find(x=>x.id===q.troca);return[{t:DIAS[q.di][0].toUpperCase()+DIAS[q.di].slice(1)+' então.',sim:v.sim,v,di:q.di},{t:'Deixa pra outra.'}];}return(MSG[q.id]?.opcoes||[]).filter(o=>Hi.vale(s,o.se,Hi.VOLTA[who]||who)).map(o=>({...o,t:diz(s,o.t)}));}
 // ---------- convites e combinados
 function podeChamar(s,who){const z=s.life?.zap,c=z?.c[who];if(who==='pai'&&s.life?.hist?.f.luto)return false;return!!s.weekly&&!folga(s)&&ativo(s,who)&&H.contatos[who].convites.length>0&&c?.cv!==semana(s)&&(!c?.q||c.q.due==null&&!/^Z-(MAE0|PAI0)$/.test(c.q.id))&&!z?.f.some(x=>x.who===who&&x.r!=null)&&!z?.comb.some(k=>k.who===who&&k.w>=semana(s));}
 function convida(s,who,id,di){if(!podeChamar(s,who))throw Error('Você já chamou nesta semana.');const v=H.contatos[who].convites.find(x=>x.id===id);if(!v||![5,6].includes(di))throw Error('Convite inválido.');const z=est(s),c=ct(z,who);c.cv=semana(s);balao(s,who,v.t,1,DIAS[di]);
  if(fase(s,who)<(v.fase||0)){fala(s,who,[v.nao||'Essa semana não consigo.']);return;}
  if(!v.dias.includes(di)){fala(s,who,[v.outro||'Nesse dia não dá. E '+DIAS[v.dias[0]]+'?'],{fim:{troca:v.id,di:v.dias[0],due:null}});return;}
  fala(s,who,[v.sim]);combina(s,who,{ic:v.ic,nome:v.nome,di,ref:'v:'+v.id});}
 function combina(s,who,o){const z=est(s);z.comb.push({k:++z.seq,who,ic:o.ic,nome:o.nome,di:o.di,w:semana(s),ref:o.ref});}
 function cancela(s,k){const z=est(s),i=z.comb.findIndex(x=>x.k===k&&!x.foi);if(i<0)throw Error('Esse combinado já passou.');const[c]=z.comb.splice(i,1);if(c.ref.startsWith('h:'))Hi.faltou(s,c.ref.slice(2),true);soma(s,c.who,-1);balao(s,c.who,'Não vou conseguir ir no '+DIAS[c.di]+'.',1);fala(s,c.who,[H.contatos[c.who].cancela||'Tudo bem.']);}
 const cenaDe=c=>c.ref.startsWith('h:')?null:c.ref.startsWith('v:')?H.contatos[c.who].convites.find(v=>'v:'+v.id===c.ref)?.cena:(()=>{const[m,i]=c.ref.split(':');return MSG[m]?.opcoes[+i]?.comb?.cena;})();
 const usado=(s,di)=>{const u=s.life?.zap?.usado;return!!u&&u.w===semana(s)&&!!u[di];};
 const doDia=(s,di)=>folga(s)?(s.life?.zap?.comb||[]).filter(c=>c.w===semana(s)&&!c.foi&&(di==null||c.di===di)&&!usado(s,c.di)):[];
 function vai(s,k){const z=est(s),c=doDia(s).find(x=>x.k===k);if(!c)throw Error('Esse combinado já passou.');c.foi=1;if(z.usado?.w!==semana(s))z.usado={w:semana(s)};z.usado[c.di]=1;soma(s,c.who,2);marco(s,'comb'+k,c.ic,c.nome,c.w,c.di);const e=cenaDe(c);if(e?.lembra)z.mem[e.lembra]=dia(s)+1;efeito(s,e?.efeito);}
 // fim do fim de semana: quem ficou esperando manda mensagem na segunda. Sumir custa um pouco mais que avisar
 function fimDeSemana(s){const z=s.life?.zap;if(!z)return;const w=(s.weekly.reports||[]).length;for(const c of z.comb)if(c.w<=w&&!c.foi){if(c.ref.startsWith('h:')){Hi.faltou(s,c.ref.slice(2));continue;}soma(s,c.who,-2);fala(s,c.who,H.contatos[c.who].furou||['Fiquei te esperando.'],{at:dia(s)*60+4});}z.comb=z.comb.filter(c=>c.w>w);}
 const livres=s=>[5,6].filter(d=>!usado(s,d));
 // ---------- calendário
 const MARCOS=[{id:'lote',ic:'caixa',t:'Primeiro lote',v:s=>(s.batches||[]).length>0},{id:'venda',ic:'estrela',t:'Primeira venda',v:s=>(s.sold||0)>0},{id:'sala',ic:'chave',t:'Escritório novo',v:s=>!!s.office},{id:'equipe',ic:'gente',t:'Primeira contratação',v:s=>(s.team?.staff||[]).length>0}];
 function marco(s,id,ic,t,w,di){est(s).marcos.push({id,ic,t,w,di});}
 function agenda(s){const z=s.life?.zap,L=[],w=semana(s);for(const m of z?.marcos||[])if(m.w)L.push({tipo:'marco',w:m.w,di:m.di,ic:m.ic,t:m.t});
  for(const[who,c]of Object.entries(z?.c||{}))if(c.q?.due!=null)L.push({tipo:'prazo',w:Math.floor(c.q.due/5)+1,di:c.q.due%5,who,t:'Responder '+nome(s,who)});
  for(const c of z?.comb||[])if(!c.foi)L.push({tipo:'comb',w:c.w,di:c.di,ic:c.ic,who:c.who,t:c.nome[0].toUpperCase()+c.nome.slice(1)});
  for(let i=0;s.office&&i<6;i++){const f=Hi.Ba.festa(w+i);if(f)L.push({tipo:'marco',w:w+i,di:5,ic:f.ic,t:f.nome});}
  if(s.weekly&&!folga(s)){if(s.loan)L.push({tipo:'conta',w,di:4,ic:'moeda',t:'Parcela do banco'});if(s.prog?.lab)L.push({tipo:'conta',w,di:4,ic:'frasco',t:'Pesquisa pronta'});}return L;}
 // o numerozinho do calendário: prazos e combinados de hoje ou de amanhã
 function perto(s){if(!s.weekly)return 0;const h=(semana(s)-1)*7+(folga(s)?5:dia(s)%5);return agenda(s).filter(a=>a.tipo==='prazo'||a.tipo==='comb').filter(a=>{const n=(a.w-1)*7+a.di-h;return n>=0&&n<=1;}).length;}
 // ---------- o que a tela precisa
 const conversas=s=>{const z=s.life?.zap;if(!z)return[];return ativos(s).filter(w=>z.c[w]?.m.length).map(w=>({who:w,...H.contatos[w],nome:nome(s,w),novo:z.c[w].n,ultima:z.c[w].m.at(-1)}));};
 const digita=(s,who)=>{const z=s.life?.zap,x=z?.f.find(x=>x.who===who&&x.r!=null&&x.r-z.tk<(x.peso?15:5));return x?x.peso?2:1:0;};
 function act(s,what){const a=what.split(':');if(a[0]==='r')return responde(s,a[1],+a[2]);if(a[0]==='conv')return convida(s,a[1],a[2],+a[3]);if(a[0]==='canc')return cancela(s,+a[1]);if(a[0]==='ir')return vai(s,+a[1]);if(a[0]==='leu'){const c=s.life?.zap?.c[a[1]];if(c)c.n=0;return;}if(a[0]==='passa')return anda(s,true);if(a[0]==='pino'){est(s).pino=a[1]||null;return;}throw Error('Ação desconhecida.');}
 return{H,MSG,DIAS,Hi,nome,act,anda,onDia,manda,fimDeSemana,liga,opcoes,conversas,digita,podeChamar,ativos,fase,laco,doDia,usado,livres,cenaDe,agenda,perto,semana,est,novas:s=>conversas(s).reduce((n,c)=>n+c.novo,0)};
})();
if(typeof module!=='undefined')module.exports=Zap;
