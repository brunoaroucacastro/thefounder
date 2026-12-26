/* 2.61 · motor da história: lê os roteiros, confere condições, aplica consequências e decide o que acontece no bairro em cada dia.
   Não tem texto de história aqui. Tudo mora em s.life.hist.

   COMO ESCREVER UMA CENA
   @ID quem onde [hora-hora] [comb] [namoro|noivado|gravidez|casado] [♥] | Título
     quem: dono da cena (par = quem namora você, ex = quem já namorou, rua = desconhecidos, papo = conversa dos outros)
     onde: lugar de historia-gente.js · aqui = começa pelo menu de conversa, e só o jogador começa · fim = resultado de uma corrida
     comb: só acontece se foi combinada no Zap
   quem: quem aparece · pede: o que precisa ter acontecido · chama: o que a pessoa grita de longe
   nome: fala · eu: fala · penso: o que passa pela cabeça do jogador · ~ narração · * opção · ** segunda escolha · = todos os caminhos voltam a se juntar · recuo decide de quem é a linha
   [[condição]] no começo da linha: só aparece se valer. *♥ é opção romântica: só o jogador começa, e só com quem pode corresponder
   {o|a} masculino|feminino do jogador · @ no lugar do o/a de quem é o par · {p} produto · {par} · {bebe}

   CONDIÇÕES (espaço = e, | = ou, ! = não)
   ID já aconteceu · f:x marca · af>=N afinidade com o dono · af.theo>=N · pausa:N semanas desde a última cena dessa pessoa · pausad:N dias úteis desde o que foi pedido
   est:noivado · est.theo:namoro · par:theo · par · livre · rec · compat · nasceu · gravidez · semgrav>=N · eq<N · caixa>=N · semana>=N · diautil<=N
   vendeu · produto · lote · escritorio · equipe · revelado · genero · conhece:daniel · lemb:x · par-n2 (cena N2 da rota do par já aconteceu)

   CONSEQUÊNCIAS <<...>>
   af+5 · af.breno+3 · f:x liga · -f:x desliga · int sinal claro de interesse · rec rota recusada para sempre · est:namoro|noivado|casado · fim_amor
   eq+3 vida fora do trabalho · caixa-150 · seg+15 · equipe+4 · lemb:x vai para a caixa · vendas:Nome:1.05:2 · contrata:daniel · nome jogador escreve o nome do pai
   comb:5:CL-04:nome:desenho marca no calendário (só no Zap) · ir:lugar:segundos:ID_deu:ID_não · volta a cena não é gasta · vai:ID emenda em outra
   [caixa>=400] no começo: a opção só libera se valer */
const Historia=(()=>{
 const Q=(n,a)=>a!==undefined?a:require('./'+n);
 const Ge=Q('historia-gente.js',typeof HistoriaGente!=='undefined'?HistoriaGente:undefined),Ba=Q('bairro.js',typeof Bairro!=='undefined'?Bairro:undefined),TX=[Q('historia-amores.js',typeof HistoriaAmores!=='undefined'?HistoriaAmores:undefined),Q('historia-vida.js',typeof HistoriaVida!=='undefined'?HistoriaVida:undefined),Q('historia-rua.js',typeof HistoriaRua!=='undefined'?HistoriaRua:undefined),Q('historia-festas.js',typeof HistoriaFestas!=='undefined'?HistoriaFestas:undefined)],TZ=Q('historia-zap.js',typeof HistoriaZap!=='undefined'?HistoriaZap:undefined);
 const G=Ge.gente,ROTA={clara:'CL',marina:'MA',theo:'TH',rafael:'RA'},APELIDO={mae:'mom',juca:'teo'},VOLTA={mom:'mae',teo:'juca'},IDRE=/^(CL|MA|TH|RA|BR|DA|NI|FA|MO|RO|RU|PP|IN|FE|Z|G)-/,ESTN=['namoro','noivado','casado'];
 const hash=t=>{let h=2166136261;for(const c of String(t)){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}h^=h>>>15;h=Math.imul(h,2246822507);h^=h>>>13;return(h>>>0)/4294967296;};
 // ---------- leitura dos roteiros
 const cond=t=>t.trim().split(/\s+/).filter(Boolean);
 function efs(t){const o={l:[]};t=t.trim();const m=t.match(/^\[([^\]]+)\]\s*/);if(m){o.exige=cond(m[1]);t=t.slice(m[0].length);}o.l=cond(t);return o;}
 function linha(t){const o={};let m=t.match(/^\[\[([^\]]+)\]\]\s*/);if(m){o.se=cond(m[1]);t=t.slice(m[0].length);}const e=t.match(/\s*<<([^>]*(?:>=?[^>]+)*)>>\s*$/);if(e){o.ef=efs(e[1]);t=t.slice(0,e.index);}o.t=t.trim();return o;}
 function corpo(linhas,id){let n=0;const raiz=[],pilha=[{r:-1,l:raiz}];
  for(const bruta of linhas){const r=bruta.match(/^ */)[0].length,t=bruta.trim();if(t==='='){pilha.length=1;continue;}
   const op=t.match(/^(\*\*?)(♥?)\s*(.*)$/);while(pilha.length>1&&r<=pilha.at(-1).r)pilha.pop();const L=pilha.at(-1).l;
   if(op){let resto=op[3],se;const c=resto.match(/^\[\[([^\]]+)\]\](♥?)\s*/);let rom=!!op[2];if(c){se=cond(c[1]);rom||=!!c[2];resto=resto.slice(c[0].length);}const o={...linha(resto),n:n++,corpo:[]};if(se)o.se=se;if(rom)o.rom=1;let g=L.at(-1);if(!g||!g.ops)L.push(g={ops:[]});g.ops.push(o);pilha.push({r,l:o.corpo});continue;}
   const x=linha(t);x.n=n++;if(!x.t){L.push(x);continue;}if(x.t[0]==='~'){x.t=x.t.slice(1).trim();x.narra=1;}else{const q=x.t.match(/^([\wà-ú_-]+):\s*(.*)$/);if(!q)throw Error(id+': linha sem dono "'+t+'"');x.q=q[1];x.t=q[2];}L.push(x);}
  return raiz;}
 function blocos(txt){const B=[];let b=null;for(const l of txt.split(/\r?\n/)){if(!l.trim()||/^\s*#/.test(l))continue;if(l[0]==='@')B.push(b={cab:l.slice(1).trim(),l:[]});else b.l.push(l);}return B;}
 const EV={},ZAP={},LISTA=[];
 for(const txt of TX)for(const b of blocos(txt)){const[a,titulo]=b.cab.split('|').length>2?[b.cab.slice(0,b.cab.lastIndexOf(' | ')),b.cab.slice(b.cab.lastIndexOf(' | ')+3)]:b.cab.split(' | '),p=a.trim().split(/\s+/),e={id:p[0],arco:p[1],onde:p[2],titulo:(titulo||'').trim(),pede:[]};
  if(e.arco==='fim'){e.arco='rua';e.onde='fim';}else if(e.arco==='rua')e.onde='rua';
  for(const x of p.slice(2)){if(/^\d+-\d+$/.test(x))e.h=x.split('-').map(Number);else if(x==='comb')e.comb=1;else if(/^(abre|festa)=/.test(x))e[x.split('=')[0]]=x.split('=')[1];else if(x==='♥')e.rom=1;else if(/^(namoro|noivado|casado|gravidez)/.test(x))e.est=x.split('|');}
  const L=[];for(const l of b.l){const m=l.match(/^(quem|pede|chama): ?(.*)$/);if(m&&!L.length){if(m[1]==='chama')e.chama=m[2];else e[m[1]]=cond(m[2]);}else L.push(l);}
  e.quem??=[e.arco];e.corpo=corpo(L,e.id);if(EV[e.id])throw Error('ID repetido '+e.id);EV[e.id]=e;LISTA.push(e);}
 // ---------- mensagens do Zap no formato do zap.js
 const baloes=(ls,de)=>ls.map(l=>{const x=linha(l.trim()),m=x.t.match(/^([\wà-ú_-]+|\{par\}):\s*(.*)$/),o={t:m[2]};if(m[1]!==de)o.quem=m[1];const f=o.t.match(/^\[(foto|local):([\w-]+)(?::([^\]]+))?\]\s*/);if(f){o.t=o.t.slice(f[0].length);if(f[1]==='foto')o.foto=f[2];else o.local={id:f[2],nome:f[3]};}if(x.ef)o.ef=x.ef.l;return o;});
 const combDe=l=>{const c=l.find(x=>x.startsWith('comb:'));if(!c)return null;const[,di,ev,nome,ic]=c.split(':');return{di:+di,ev,nome:nome.replaceAll('_',' '),ic};};
 for(const b of blocos(TZ)){const p=b.cab.split(/\s+/),m={id:p[0],de:APELIDO[p[1]]||p[1],prio:p[2]==='prio',hist:1,texto:[],pede:[]},L=[];let i=0;for(;i<b.l.length;i++){const q=b.l[i].match(/^(pede|prazo): (.*)$/);if(!q)break;if(q[1]==='pede')m.pede=cond(q[2]);else m.prazo=+q[2];}
  let alvo=null;const junta=()=>{};let fala=[];const fecha=()=>{if(!alvo)m.texto=baloes(fala,p[1]);else if(alvo.dep)alvo.dep.r=baloes(fala,p[1]);else alvo.o.r=baloes(fala,p[1]);fala=[];};
  for(;i<b.l.length;i++){const t=b.l[i].trim(),o=t.match(/^\*\s*(.*)$/),d=t.match(/^\+(\d+)d$/),s=t.match(/^some:\s*(.*)$/);
   if(o||s){fecha();let x;if(o){let resto=o[1],se;const c=resto.match(/^\[\[([^\]]+)\]\]\s*/);if(c){se=cond(c[1]);resto=resto.slice(c[0].length);}x=linha(resto);if(se)x.se=se;}else x=linha(s[1]);const q={t:x.t,se:x.se,ef:(x.ef?.l||[]).filter(e=>!e.startsWith('comb:')),r:[]},c=x.ef&&combDe(x.ef.l);if(c)q.comb=c;if(o)(m.opcoes??=[]).push(q);else m.some=q;alvo={o:q};}
   else if(d){fecha();alvo={o:alvo.o,dep:alvo.o.depois={dias:+d[1],r:[]}};}else fala.push(t);}
  fecha();if(ZAP[m.id])throw Error('ID repetido '+m.id);ZAP[m.id]=m;}
 // ---------- estado
 const dia=s=>s.weekly?.days||0,folga=s=>!!s.weekly&&s.weekly.stage!=='work',semana=s=>folga(s)?(s.weekly.reports||[]).length:Math.floor(dia(s)/5)+1;
 function est(s){s.life??={};s.life.friends??={};s.life.flags??={};if(!s.life.hist){const h=s.life.hist={g:null,v:{},ev:{},f:{},par:null,ex:null,eq:50,lemb:[],nome:null,dia:null};
   // quem já tinha uma empresa andando não recebe a carta de demissão de novo
   if(dia(s)>8)for(const f of['demitiu','revelado','reconhece'])h.f[f]=dia(s)+1;
   if(s.life.friends.marina!=null){s.life.friends.carol=s.life.friends.marina;delete s.life.friends.marina;}for(const p of[...(s.team?.staff||[]),...(s.team?.agenda||[])])if(p.town==='marina'){p.town='carol';p.name='Carol';}if(s.team?.talents?.marina){s.team.talents.carol={...s.team.talents.marina,name:'Carol',town:'carol'};delete s.team.talents.marina;}if(s.prog?.town?.pedido?.who==='marina')s.prog.town.pedido.who='carol';}
  return s.life.hist;}
 const vz=(s,w)=>est(s).v[w]??={},af=(s,w)=>w==='mae'?(s.life?.friends?.mom||0)*11:G[w]?est(s).v[w]?.af||0:(s.life?.friends?.[APELIDO[w]||w]||0)*11;
 const pessoa=(s,a)=>a==='par'?est(s).par:a==='ex'?est(s).ex:a;
 const feito=(s,id)=>est(s).ev[id]?.d||s.life.zap?.feitas?.[id]||0;
 const tem=w=>!!G[w]&&w!=='mae';
 function mexe(s,w,n){w=VOLTA[w]&&G[VOLTA[w]]?VOLTA[w]:w;if(!w||!n)return;const F=(est(s),s.life.friends);if(tem(w)){const v=vz(s,w);v.af=Math.max(0,Math.min(100,(v.af||0)+n));F[w]=Math.max(1,Math.min(9,Math.round(v.af/11)));}else{const id=APELIDO[w]||w,k=Math.sign(n)*Math.max(1,Math.round(Math.abs(n)/3));F[id]=Math.max(0,Math.min(9,(F[id]||0)+k));}}
 const livre=s=>!est(s).par,compat=(s,w)=>!!G[w]?.para&&G[w].para===est(s).g;
 const grav=s=>!!est(s).f.gravidez&&!est(s).f.nasceu;
 function um(s,t,a){const h=est(s),p=pessoa(s,a);let m;
  if(t[0]==='!')return !um(s,t.slice(1),a);if(IDRE.test(t))return !!feito(s,t);if(t.startsWith('f:'))return !!h.f[t.slice(2)];
  if(m=t.match(/^af(?:\.(\w+))?>=(\d+)$/))return af(s,m[1]||p)>=+m[2];if(m=t.match(/^pausa:(\d+)$/)){const u=h.v[a]?.u;return u==null||semana(s)-u>=+m[1];}
  if(m=t.match(/^est(?:\.(\w+))?:(\w+)$/))return h.v[m[1]||h.par]?.est===m[2];if(m=t.match(/^par:(\w+)$/))return h.par===m[1];if(m=t.match(/^par-(\w+)$/))return !!h.par&&!!feito(s,ROTA[h.par]+'-'+m[1].toUpperCase());
  if(m=t.match(/^conhece:(\w+)$/))return h.v[m[1]]?.u!=null;if(m=t.match(/^lemb:(\w+)$/))return h.lemb.includes(m[1]);if(m=t.match(/^semgrav>=(\d+)$/))return grav(s)&&Math.floor((dia(s)-(h.f.gravidez-1))/5)>=+m[1];
  if(m=t.match(/^(eq|caixa|semana|diautil)(>=|<=|<|>)(-?\d+)$/)){const v={eq:h.eq,caixa:s.cash||0,semana:semana(s),diautil:dia(s)%5}[m[1]],n=+m[3];return m[2]==='>='?v>=n:m[2]==='<='?v<=n:m[2]==='<'?v<n:v>n;}
  if(m=t.match(/^(aberto|abriu|festa|estacao):(\w+)$/)){const w=semana(s),f=Ba.festa(w);return m[1]==='aberto'?Ba.aberto(h,m[2]):m[1]==='abriu'?h.cid?.ab[m[2]]===w:m[1]==='festa'?f?.id===m[2]:Ba.estacao(w)===m[2];}if(m=t.match(/^fds>=(\d+)$/))return Ba.cid(h).n>=+m[1];
  const B={ex:()=>!!h.ex,vem:()=>!!Ba.festa(semana(s)+1),par:()=>!!h.par,livre:()=>livre(s),rec:()=>!!h.v[p]?.rec,compat:()=>compat(s,p),nasceu:()=>!!h.f.nasceu,gravidez:()=>grav(s),vendeu:()=>(s.sold||0)>0||(s.history||[]).some(x=>(x.sold||0)>0),produto:()=>(s.sold||0)>0||(s.history||[]).length>0,lote:()=>(s.batches||[]).length>0||(s.history||[]).length>0,escritorio:()=>!!s.office,equipe:()=>(s.team?.staff||[]).length>0,revelado:()=>!!h.f.revelado,genero:()=>!!h.g};
  if(B[t])return B[t]();if(/^pausad:/.test(t))return true;throw Error('Condição desconhecida: '+t);}
 const ou=(s,t,a)=>t.split('|').some(x=>um(s,x,a)),vale=(s,L,a)=>(L||[]).every(t=>ou(s,t,a));
 // dias desde a última coisa que a mensagem exige
 function esperou(s,L){const p=(L||[]).find(t=>t.startsWith('pausad:'));if(!p)return true;const h=est(s);let u=0;for(const t of L)for(const x of t.split('|')){if(IDRE.test(x))u=Math.max(u,feito(s,x));else if(x.startsWith('f:'))u=Math.max(u,h.f[x.slice(2)]||0);else if(h.f[x])u=Math.max(u,h.f[x]);}return !u||dia(s)-(u-1)>=+p.slice(7);}
 function estado(s,e){if(!e.est)return true;const h=est(s),p=h.par;if(!p)return false;if(ROTA[e.arco]&&e.arco!==p)return false;const v=h.v[p]?.est;return e.est.some(x=>x==='gravidez'?grav(s)&&v==='casado':v===x);}
 // cena em lugar que ainda não abriu espera
 const cabeAqui=(h,e)=>{const x=Ba.LUGAR[e.onde];return!x||Ba.aberto(h,x);};
 function pode(s,e){const h=est(s);if(h.ev[e.id]||e.onde==='fim'||(e.arco==='par'&&!h.par)||(e.arco==='ex'&&!h.ex)||(e.arco==='ex'&&h.ex===h.par))return false;if(h.f.luto&&(e.arco==='pai'||e.quem.includes('pai')))return false;if(!estado(s,e))return false;
  if(!cabeAqui(h,e)||e.abre&&h.cid?.ab[e.abre]!==semana(s)||e.festa&&Ba.festa(semana(s))?.id!==e.festa)return false;
  // sinal e pedido: só com quem pode corresponder, sem outra pessoa na sua vida e sem rota recusada
  if(e.rom){const v=h.v[e.arco]||{};if(!compat(s,e.arco)||v.rec||(e.est?h.par!==e.arco:!!h.par))return false;}
  return vale(s,e.pede,e.arco);}
 function valeZap(s,m){if(s.life.zap?.feitas?.[m.id])return false;if(est(s).f.luto&&m.de==='pai')return false;for(const o of m.opcoes||[])if(o.comb&&EV[o.comb.ev]&&!cabeAqui(est(s),EV[o.comb.ev]))return false;return vale(s,m.pede,VOLTA[m.de]&&G[VOLTA[m.de]]?VOLTA[m.de]:m.de)&&esperou(s,m.pede);}
 // ---------- consequências
 let X={};const liga=o=>{X={...X,...o};};
 function aplica(s,L,a){const h=est(s),hoje=dia(s)+1,p=pessoa(s,a);let m;for(const t of L||[]){
  if(m=t.match(/^(?:af(?:\.(\w+))?|(pai|mae))([+-]\d+)$/))mexe(s,m[1]||m[2]||p,+m[3]);
  else if(t.startsWith('-f:'))delete h.f[t.slice(3)];else if(t.startsWith('f:'))h.f[t.slice(2)]??=hoje;
  else if(m=t.match(/^(eq|caixa|seg|equipe)([+-]\d+)$/)){const n=+m[2];if(m[1]==='eq')h.eq=Math.max(0,Math.min(100,h.eq+n));else if(m[1]==='caixa'){s.cash=Math.round((s.cash+n)*100)/100;if(n<0)s.operatingCost=Math.round(((s.operatingCost||0)-n)*100)/100;}else if(m[1]==='seg')s.campFollowers=Math.max(0,(s.campFollowers||0)+n);else X.equipe?.(s,n);}
  else if(t==='int')vz(s,p).int=hoje;else if(t==='rec')vz(s,p).rec=hoje;
  else if(m=t.match(/^est:(\w+)$/)){const v=vz(s,p);v.est=m[1];v.desde=semana(s);if(m[1]==='namoro'){h.par=p;if(h.ex===p)h.ex=null;}}
  else if(t==='fim_amor'){const q=h.par;if(q){const v=vz(s,q);v.est=null;v.rec=hoje;h.ex=q;h.par=null;vz(s,'ex').u=semana(s);for(const f of['alianca','al_fina','al_cara','al_fio','festa','x_fase'])delete h.f[f];}}
  else if(m=t.match(/^g:([mf])$/))h.g=m[1];else if(t.startsWith('lemb:')){const x=t.slice(5);if(!h.lemb.includes(x))h.lemb.push(x);}
  else if(t.startsWith('vendas:')){const[,n,mu,w]=t.split(':'),nome=n.replaceAll('_',' ');X.addFx?.(s,{id:'hist:'+n,kind:mu<1?'debuff':'buff',icon:'✉️',name:nome,eff:'Conversão '+(mu<1?'−':'+')+Math.round(Math.abs(mu-1)*100)+'%',src:'Aconteceu na rua',mult:+mu,weeks:+w,scope:'all'});}
  else if(t.startsWith('contrata:'))X.contrata?.(s,t.slice(9));
  else if(t==='volta'||t==='nome'||/^(vai|ir|comb):/.test(t));else throw Error('Consequência desconhecida: '+t);}}
 // ---------- cenas: a tela pede, o motor responde
 const NOS={};const nos=id=>NOS[id]??=(()=>{const L=[],v=l=>{for(const x of l){if(x.ops)for(const o of x.ops){L[o.n]=o;v(o.corpo);}else L[x.n]=x;}};v(EV[id].corpo);return L;})();
 function marca(s,id){const h=est(s),e=EV[id],w=semana(s);h.ev[id]??={w,d:dia(s)+1};if(e.onde==='fim')return;const dona=pessoa(s,e.arco);
  if(e.arco==='par'||e.arco==='ex')vz(s,e.arco).u=w;if(G[dona]){vz(s,dona).u=w;if(tem(dona))s.life.friends[dona]??=1;}
  // a primeira cena apresenta todo mundo que aparece nela
  if(/-01$/.test(id))for(const q of e.quem)if(G[q]&&est(s).v[q]?.u==null){vz(s,q).u=w;if(tem(q))s.life.friends[q]??=1;}}
 function act(s,what){const a=what.split(':');est(s);if(a[0]==='op'){const[,id,n]=a,x=nos(id)[+n];if(!x?.ef)throw Error('Essa cena já passou.');if(x.ef.exige&&!vale(s,x.ef.exige,EV[id].arco))throw Error('Agora não dá.');if(!x.ef.l.includes('volta'))marca(s,id);else delete est(s).ev[id];const e=est(s).ev[id];if(e&&x.corpo)(e.o??=[]).push(+n);aplica(s,x.ef.l,EV[id].arco);return;}
  if(a[0]==='fim'){marca(s,a[1]);return;}if(a[0]==='g'&&/^[mf]$/.test(a[1])){const h=est(s);if(h.par||Object.values(h.v).some(v=>v.int))throw Error('Essa história já começou.');h.g=a[1];return;}
  if(a[0]==='nome'){const n=what.slice(5).trim().replace(/\s+/g,' ').slice(0,18);if(!/^[\p{L}][\p{L} '-]*$/u.test(n))throw Error('Escreva um nome.');est(s).nome=n.replace(/\p{L}+/gu,(x,i)=>i&&x.length<3?x:x[0].toUpperCase()+x.slice(1));return;}
  if(a[0]==='oi'){const v=vz(s,a[1]);if(v.oi===a[2])return;v.oi=a[2];mexe(s,a[1],2);if(a[1]===est(s).par)est(s).eq=Math.min(100,est(s).eq+4);return;}
  if(a[0]==='dia'){dono(s,+a[1]);return;}if(a[0]==='pe'){jaPensou(est(s))[a[1]]=1;return;}throw Error('Ação desconhecida.');}
 // ---------- textos
 function diz(s,t,quem){const h=est(s),i=h.g==='f'?1:0,p=G[quem==='par'?h.par:quem==='ex'?h.ex:quem],f=p?.k.mulher?'a':'o';return String(t).replace(/\{([^{}|]*)\|([^{}|]*)\}/g,(_,a,b)=>i?b:a).replaceAll('{p}',s.name||'produto').replaceAll('{par}',G[h.par]?.nome||'').replaceAll('{bebe}',h.nome||'O bebê').replaceAll('su@',f==='a'?'sua':'seu').replaceAll('@',f);}
 // T: {get,act,fala(quem,texto,segue),narra(texto,segue),escolhe(ops,segue),nome(segue),fim(res)}
 function toca(id,T){const e=EV[id],a=e.arco,res={};let mudou=false;
  const efeito=(x,segue)=>{const L=x.ef?.l;if(!L)return segue();T.act('op:'+id+':'+x.n);mudou=true;if(L.includes('volta')){res.volta=1;}const v=L.find(t=>t.startsWith('vai:')),ir=L.find(t=>t.startsWith('ir:'));if(v)res.vai=v.slice(4);if(ir){const[,lugar,seg,ok,nao]=ir.split(':');res.ir={lugar,seg:+seg,ok,nao};}T.sentiu?.(L,a);if(L.includes('nome'))return T.nome(segue);segue();};
  const anda=(L,i,fim)=>{const x=L[i];if(!x)return fim();const segue=()=>anda(L,i+1,fim),s=T.get();
   if(x.ops){const ops=x.ops.filter(o=>vale(s,o.se,a)&&(!o.ef?.exige||vale(s,o.ef.exige,a)||(o.ef.exige.every(t=>t.startsWith('caixa'))))).map(o=>{const c=-(o.ef?.l.find(t=>/^caixa-/.test(t))?.slice(5)||0),t=diz(s,o.t);return{t:t+(c&&!t.includes('R$')?' (R$ '+c+')':''),rom:o.rom,preso:c>(s.cash||0)||!!o.ef?.exige&&!vale(s,o.ef.exige,a),o};});if(!ops.length)return segue();return T.escolhe(ops,k=>efeito(ops[k].o,()=>anda(ops[k].o.corpo,0,segue)));}
   if(!vale(s,x.se,a))return segue();const depois=()=>efeito(x,segue);if(!x.t)return depois();if(x.q==='penso')return res.volta?depois():(T.pensa||T.narra)(diz(s,x.t),depois);const q=pessoa(s,x.q);if(x.narra)return T.narra(diz(s,x.t),depois);T.fala(q,diz(s,x.t,x.q),depois);};
  anda(e.corpo,0,()=>{if(!res.volta&&!jaFoi(T.get(),id))T.act('fim:'+id);T.fim(res);});}
 const jaFoi=(s,id)=>!!s.life?.hist?.ev[id];
 // ---------- o dia no bairro: poucas cenas por fim de semana e uma pessoa nova de cada vez. Quem está há mais tempo sem aparecer vem primeiro
 const ENTRA=['CL-01','TH-01','BR-01','MA-01','RA-01','DA-02','NI-01','MO-03'];
 function dono(s,di){const h=est(s),w=semana(s);if(h.dia?.w===w&&h.dia.di===di)return h.dia;const cid=Ba.entra(h,w,L=>vale(s,L),x=>Object.keys(h.ev).some(i=>EV[i]&&Ba.LUGAR[EV[i].onde]===x)),FS=di===5?Ba.festa(w):null;if(h.conta?.w!==w)h.conta={w,n:0,novo:0};const teto=Ba.teto(cid.n),cabem=cid.n===1?1:di===5?Math.ceil(teto/2):Math.min(2,teto-h.conta.n);const k=s.id+':'+w+':'+di,usados=new Set(),cenas=[];
  const elenco=e=>[...new Set([e.arco,...e.quem].map(q=>pessoa(s,q)).filter(q=>G[q]))],cabe=e=>elenco(e).every(q=>!usados.has(q)),poe=e=>{elenco(e).forEach(q=>usados.add(q));cenas.push(e.id);};
  for(const c of s.life.zap?.comb||[])if(c.ref?.startsWith('h:')&&c.w===w&&c.di===di&&!c.foi){const e=EV[c.ref.slice(2)];if(e&&!h.ev[e.id])poe(e);}
  const C=LISTA.filter(e=>Ge.lugares[e.onde]&&!e.comb&&e.arco!=='papo'&&e.arco!=='rua'&&(!e.festa||di===5)&&pode(s,e));
  const peso=e=>{if(e.festa||e.abre)return -200;const u=h.v[e.arco]?.u,i=ENTRA.indexOf(e.id);return(e.arco===h.par||e.arco==='par'||e.arco==='mae'&&h.f.luto?-60:0)+(u==null?(i<0?-2:i*.8-2):u)+hash(k+e.id)*.7;};
  C.sort((a,b)=>peso(a)-peso(b));const casa=C.find(e=>e.onde==='casa'&&cabe(e));if(casa)poe(casa);
  for(const e of C){if(cenas.length>=cabem&&!e.festa&&!e.abre)break;if(e.onde==='casa'||!cabe(e))continue;const novo=!e.festa&&!e.abre&&ENTRA.includes(e.id);if(novo&&h.conta.novo&&cid.n>1)continue;if(novo)h.conta.novo=1;poe(e);}h.conta.n+=cenas.length;
  const papos=[];for(const e of LISTA.filter(e=>e.arco==='papo'&&pode(s,e)&&conhecidos(s,e)).sort((a,b)=>hash(k+a.id)-hash(k+b.id)))if(papos.length<1&&cabe(e)){elenco(e).forEach(q=>usados.add(q));papos.push(e.id);}
  const rua=LISTA.filter(e=>e.arco==='rua'&&e.onde==='rua'&&pode(s,e)&&!e.quem.some(q=>usados.has(q))).sort((a,b)=>hash(k+a.id)-hash(k+b.id)-(/B$/.test(a.id)?1:0)+(/B$/.test(b.id)?1:0)).slice(0,FS||cid.n<2?0:1).map((e,i)=>({id:e.id,h:Math.round(11*60+hash(k+'h'+i)*360)}));
  return h.dia={w,di,cenas,papos,rua,festa:FS?.id||null};}
 const conhecidos=(s,e)=>e.quem.some(q=>G[q]?est(s).v[q]?.u!=null:(s.life.friends[APELIDO[q]||q]||0)>0);
 // quem você já conhece e não tem cena hoje fica na rotina
 function rotina(s,di){const h=est(s),D=dono(s,di),fora=new Set([...D.cenas,...D.papos].flatMap(id=>[EV[id].arco,...EV[id].quem].map(q=>pessoa(s,q)))),L=[];for(const w of Object.keys(G)){if(fora.has(w)||h.v[w]?.u==null&&w!=='mae'||w==='pai'&&h.f.luto)continue;if(w===h.par&&h.v[w].est==='casado'&&hash(semana(s)+w+di)<.5){L.push({w,onde:'casa',h:[10,23]});continue;}
   const R=w==='theo'&&h.f.cida?G[w].rotinaCida:w==='nina'&&feito(s,'NI-05')?G[w].rotinaEstudio:G[w].rotina,r=R[Math.floor(hash(s.id+semana(s)+w+di)*R.length)];const abre=Ba.LUGAR[r[0]];if(D.festa){L.push({w,onde:Ba.festa(D.w).onde,h:[11,22]});continue;}L.push({w,onde:abre&&!Ba.aberto(h,abre)?'praca':r[0],h:[r[1],r[2]]});}return L;}
 function frase(s,w,n){const h=est(s),p=G[w],f=af(s,w)>=60?2:af(s,w)>=30?1:0,L=h.par===w?p.par:p.oi[f];return diz(s,L[n%L.length],w);}
 // o que o jogador pode puxar na conversa: sinal, pedido, ou uma conversa difícil
 function puxa(s,w){const h=est(s),o=[];for(const e of LISTA)if(e.onde==='aqui'&&(e.arco===w||e.arco==='par'&&h.par===w)&&pode(s,e))o.push({id:e.id,t:(e.rom?'♥ ':'')+e.titulo,rom:!!e.rom});return o;}
 // pensamentos soltos: um por vez, cada um só uma vez
 const jaPensou=h=>Ba.cid(h).pe;
 function pensa(s,onde){const h=est(s),p=Ba.PENSA.find(([id,o,c])=>onde.includes(o)&&!jaPensou(h)[id]&&vale(s,cond(c)));return p?{id:p[0],t:diz(s,p[3])}:null;}
 function segunda(s){const h=est(s),i=Ba.SEGUNDA.findIndex(([c],i)=>!jaPensou(h)['x'+i]&&vale(s,cond(c)));return i<0?null:{id:'x'+i,t:diz(s,Ba.SEGUNDA[i][1])};}
 // o que tem de especial neste fim de semana, para o cartão de abertura
 function manchete(s,di){const h=est(s),w=semana(s),f=Ba.festa(w),a=Ba.abriu(h,w);return di===5&&f?f.nome+(f.onde==='orla'?' na orla.':' na praça.'):di===5&&a?a.frase:'';}
 // fim de semana que passou: vida fora do trabalho sobe e desce
 function passou(s,choice){const h=est(s);h.eq=Math.max(0,Math.min(100,h.eq+(choice==='work'?-7:1)-(h.par?2:0)));h.dia=null;}
 // combinado de história no calendário
 const FALTOU={'CL-04':'cl_faltou','TH-06':'th_faltou','BR-05':'br_faltou','FA-04':'fa4_faltou'},AVISOU={'CL-04':['cl_avisou'],'TH-06':['th_avisou'],'BR-05':['br_avisou','br_faltou'],'FA-04':['pai_talvez']};
 function faltou(s,id,avisou){const h=est(s);for(const f of avisou?AVISOU[id]||[]:[FALTOU[id]])if(f)h.f[f]??=dia(s)+1;}
 // ---------- contatos do Zap
 const nomeDe=w=>G[w]?.nome||Ge.passantes[w]?.nome||{ro:'Rô',juca:'Juca',duda:'Duda',lia:'Lia',ze:'Zé',bene:'Seu Bené',antonio:'Seu Antônio',kaique:'Kaique'}[w]||w;
 function nome(s,w){w=VOLTA[w]||w;const h=s.life?.hist;return w==='pai'&&!(h?.f.reconhece)?G.pai.apelido:w==='par'?nomeDe(h?.par):nomeDe(w);}
 function contato(s,w){const h=est(s);if(Ge.grupos[w])return vale(s,[Ge.grupos[w].quando],w);if(w==='pai')return !!h.g||!!h.f.revelado;if(w==='daniel')return !!h.f.demitiu;return h.v[w]?.u!=null;}
 const contatos={};for(const[w,p]of Object.entries(G))if(w!=='mae')contatos[w]={nome:p.nome,cara:w,quando:'hist',cancela:p.cancela,furou:p.furou,convites:p.convites||[]};for(const[w,g]of Object.entries(Ge.grupos))contatos[w]={nome:g.nome,cara:'',quando:'hist',grupo:1,convites:[]};
 return{Ba,pensa,segunda,manchete,G,Ge,EV,ZAP,LISTA,ROTA,APELIDO,VOLTA,est,af,act,aplica,vale,pode,valeZap,toca,diz,dono,rotina,frase,puxa,passou,faltou,mexe,tem,nome,nomeDe,contato,contatos,compat,liga,feito,pessoa,semana,nos,grav};
})();
if(typeof module!=='undefined')module.exports=Historia;
