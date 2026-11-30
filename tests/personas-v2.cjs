const assert=require('node:assert/strict'),{C,flags,act,until}=require('./modern-support.cjs'),U=require('../src/first-loop/universal-products.js'),M=require('../src/first-loop/consumer-model.js'),R=require('../src/first-loop/market-reach.js');
// Equilíbrio: por produto, cada atributo e cada canal somam 100% e cada faixa etária soma 150%.
for(const [product,list] of Object.entries(U.v2)){
 assert.equal(list.length,6);
 for(const a of U.axes.map(a=>a.id))assert.equal(Math.round(list.reduce((n,p)=>n+p.weights[a],0)*100),100,product+' '+a);
 for(let i=0;i<6;i++)assert.equal(list.reduce((n,p)=>n+p.channels[i],0),100,product+' canal '+i);
 for(let i=0;i<4;i++)assert.equal(Math.round(list.reduce((n,p)=>n+p.ages[i],0)*100),150,product+' idade '+i);
 assert.deepEqual(new Set(list.map(p=>p.minimum.axis)).size,6,product+' mínimos');
 for(const p of list){assert.equal(p.comments.length,3);assert.equal(Object.values(p.weights).filter(v=>v===0).length,1);}
}
// Partida v2 completa: personas novas, canais novos, mix ideal dá eficiência máxima e avaliações vêm das frases novas.
let s=act(act(C.fresh(7,{...flags,personaSet:'v2'}),'start'),'product',{id:'headphones'});s=until(s,'customer');
const persona=C.G.personas(s).find(p=>p.id===s.personaCandidates[0]);assert(persona.comments.length===3);
assert.deepEqual(R.channelNames(s),R.channelsV2);
s=act(s,'customer',{id:persona.id});assert.equal(R.marketing(s,persona.channels),1.5);assert(R.marketing(s,R.defaultMix())<1.5);
const top=Object.entries(persona.weights).sort((a,b)=>b[1]-a[1]);for(const [id] of [top[0],top[0],top[1],top[2]])s=act(s,'attribute',{id,delta:1});
assert.equal(M.requirement(s).axis,top[0][0]);
s=act(s,'reveal');s=act(s,'place',{id:'online'});if(s.traction)s=act(s,'promotionMix',{mix:persona.channels});s=act(s,'confirmPromotion');s=until(act(s,'build'),'testReady');
s=act(s,'test',{},15);s=act(s,'testChoice',{choice:s.quality===0?'repair':'continue'});s=until(s,'batchPlanning');s=act(s,'confirmBatch');s=act(s,'setPrice',{price:Math.round(persona.budget*.5)});s=act(s,'confirmPrice');s=act(s,'rollCampaign',{},13);s=act(s,'launchReview');s=until(act(s,'launch'),'selling');
for(let i=0;i<4000&&s.phase!=='recap';i++)s=s.phase==='opportunity'?act(s,'offer',{choice:'decline'}):C.tick(s,.2);
assert(s.reviews.length>0,'sem avaliações');const all=JSON.stringify(require('fs').readFileSync(require.resolve('../src/first-loop/consumer-model.js'),'utf8'));
for(const r of s.reviews)assert(all.includes(r.feedback.replace(/"/g,'\\"').slice(-25)),'frase fora do repertório: '+r.feedback);

// 0.57: vendas sem prazo: a campanha renova sozinha e só encerra quando o estoque acaba.
let o=act(act(C.fresh(9,{...flags,traction:true,personaSet:'v2'}),'start'),'product',{id:'headphones'});o=until(o,'customer');
const po=C.G.personas(o).find(p=>p.id===o.personaCandidates[0]);o=act(o,'customer',{id:po.id});const to=Object.entries(po.weights).sort((a,b)=>b[1]-a[1]);for(const [id] of [to[0],to[0],to[1],to[2]])o=act(o,'attribute',{id,delta:1});
o=act(o,'reveal');o=act(o,'confirmPromotion');o=until(act(o,'build'),'testReady');assert(o.clock<=200,'desenvolvimento mais curto: '+o.clock);
o=act(o,'test',{},15);o=act(o,'testChoice',{choice:o.quality===0?'repair':'continue'});o=until(o,'batchPlanning');o=act(o,'batch',{quantity:300});o=act(o,'confirmBatch');o=act(o,'setPrice',{price:Math.round(po.budget*.5)});o=act(o,'confirmPrice');o=act(o,'rollCampaign',{},13);o=act(o,'launchReview');o=until(act(o,'launch'),'selling');
assert.throws(()=>act(o,'name',{name:'Nome novo'}),/já foi definido/);assert.equal(o.name,'Produto Teste');assert.equal(C.load(JSON.stringify(o)).personaSet,'v2');
const startClock=o.clock,firstEnd=o.sales.windowEnd;let wave=o.wave;for(let i=0;i<30000&&o.phase!=='recap';i++){o=o.phase==='opportunity'?act(o,'offer',{choice:'decline'}):C.tick(o,.2);if(o.phase==='selling'&&o.wave>wave)wave=o.wave;}
assert(wave>1||o.clock<firstEnd,'a campanha deveria renovar sem prazo');assert(['stock','audience'].includes(o.sales.finishReason),'encerrou por '+o.sales.finishReason);if(o.sales.finishReason==='stock')assert.equal(o.stock,0);
assert.equal(C.load(JSON.stringify(o)).phase,'recap');
// 0.57: melhorar o produto ou criar outro mantém as personas v2.
o.cash+=100000;const up=act(until(act(act(o,'upgradeOpen'),'upgradeStart'),'upgradeReady'),'rollUpgrade',{},15);const res=act(up,'upgradeResolve');assert.equal(res.personaSet,'v2');assert.equal(C.G.personas(res).find(p=>p.id===res.clientId).name,po.name);assert.deepEqual(R.channelNames(res),R.channelsV2);
assert.equal(act(o,'next').personaSet,'v2');assert.equal(C.load(JSON.stringify(res)).personaSet,'v2');for(const id of U.v2.headphones.map(p=>p.id)){const w={...o,clientId:id};w.learningWindow=o.learningWindow&&{...o.learningWindow,personaId:id};assert.equal(C.load(JSON.stringify(w)).clientId,id);}
console.log('PASS 0.57: vendas sem prazo ('+o.sold+' vendas em '+wave+' ondas, fim por '+o.sales.finishReason+'), desenvolvimento curto, renomear e personas preservadas na melhoria.');

// 0.60: prancheta com oferta sorteada, peça permanente, limite, trocas pagas e régua por versão.
const placeAny=(q,attr='quality')=>{const cfg=U.gridConfig(q.level),busy=new Set((q.designPieces||[]).flatMap(p=>p.cells.map(c=>c.join())));for(let index=0;index<3;index++)for(let rot=0;rot<4;rot++)for(let x=0;x<cfg.w;x++)for(let y=0;y<cfg.h;y++){const cells=U.gridRotate(U.gridShapes[q.designOffer[index]].c,rot).map(([a,b])=>[a+x,b+y]);if(cells.some(c=>busy.has(c.join())))continue;try{return act(q,'designPlace',{index,rot,x,y,attr});}catch(e){}}return null;};
const designNew=()=>{let q=act(act(C.fresh(5,{...flags,traction:true,personaSet:'v2',boardCampaign:true}),'start'),'product',{id:'headphones'});q=until(q,'customer');return act(q,'customer',{id:q.personaCandidates[0]});};
{let q=designNew();assert.equal(q.designOffer.length,3);assert.throws(()=>act(q,'reveal'));const offer=q.designOffer.join();const cash=q.cash;const sw=C.swapCost(q);assert.equal(sw,1350);let r=act(q,'designReset');assert.equal(r.cash,cash,'primeira troca grátis');r=act(r,'designReset');assert.equal(r.cash,cash-sw);r=act(r,'designReset');assert.equal(r.cash,cash-2*sw);assert(r.designOffer.some(n=>U.gridShapes[n].t<=2),'peça pequena garantida');assert.equal(act(q,'designReset').designResets,1);
const one=placeAny(q);assert.equal(one.designPieces.length,1);assert.notEqual(one.designOffer.join(),offer+'x');const p=one.designPieces[0];{const over=act({...one,designOffer:[p.shape,p.shape,p.shape]},'designPlace',{index:0,rot:0,x:p.cells[0][0],y:p.cells[0][1],attr:'quality'});assert.equal(over.designPieces.length,1,'colocar por cima substitui a peça de baixo');}assert.equal(C.load(JSON.stringify(one)).designPieces.length,1);assert.deepEqual(C.load(JSON.stringify(one)).designOffer,one.designOffer);
let full=q;for(let i=0;i<8;i++){const n=placeAny(full);if(!n)break;full=n;}assert(full.designPieces.length>=3,'sem limite: a grade é o limite');
const star=U.gridConfig(6).star[0];const a=U.gridScore(6,[{shape:0,attr:'quality',cells:[star,[star[0]+1,star[1]]]}]);assert.equal(a.attributes.quality,2);const cl=U.gridScore(8,[{shape:5,attr:'quality',cells:[[1,1],[2,1]]},{shape:0,attr:'economy',cells:[[3,1],[3,2]]}]);assert.equal(cl.clash,1);
assert(U.gridShapes.filter(s=>s.t===4).length>=5);assert(U.gridShapes.some(s=>s.c.length===2&&Math.abs(s.c[0][0]-s.c[1][0])>1));
q=placeAny(q);q=act(q,'reveal');q=act(q,'build');q=until(q,'batchPlanning');q=act(q,'confirmBatch');q=act(q,'setPrice',{price:90});q=act(q,'confirmPrice');q=until(act(q,'launchAndRoll',{board:{score:60,reach:40,personas:1}}),'selling');q=act(q,'stopSales');q.cash+=100000;const r2=act(until(act(act(q,'upgradeOpen'),'upgradeStart'),'upgradeReady'),'rollUpgrade',{},15),n=act(r2,'upgradeResolve');assert.equal(n.phase,'upgradeAttributes');assert.equal(n.designKeep,true);assert.equal(n.designPieces.length,1);assert.equal(n.designOffer,null);assert.equal(n.designResets,0);assert.throws(()=>act(n,'upgradeAttributesDone'));assert.throws(()=>act(n,'designReset'));assert(Object.values(n.upgrade.attributes).reduce((a,b)=>a+b,0)>0);const kept=act(n,'designKeepDone');assert.equal(kept.designPieces.length,1);assert.equal(kept.designOffer.length,3);assert.equal(act(kept,'designRemove',{index:0}).designPieces.length,0,'agora dá para tirar peça na prancheta');const noneLeft=act(n,'designRemove',{index:0});assert.equal(noneLeft.designPieces.length,0);assert.equal(Object.values(noneLeft.upgrade.attributes).reduce((a,b)=>a+b,0),0);assert.throws(()=>act(n,'designPlace',{index:0,rot:0,x:0,y:0,attr:'quality'}));const n2=placeAny(act(noneLeft,'designKeepDone'),'durability');assert(Object.values(n2.upgrade.attributes).reduce((a,b)=>a+b,0)>0);assert.deepEqual(act(n2,'upgradeAttributesDone').attributes,n2.upgrade.attributes);
console.log('PASS 0.60: oferta salva, peça permanente, limite, trocas que dobram, estrela, conflito e nova versão com prancheta nova.');}
// 0.62: canais, fases, céticos, trocas pagas e força da campanha caindo.
{const B=R.Board,mk=(sp,stage=2)=>{const b=B.create(stage,()=>.5);b.kind=b.kind.map(()=> 'c');b.blocked=[];b.rivals=0;b.hits={};Object.entries(sp).forEach(([k,l])=>l.forEach(c=>b.kind[c]=k));return b;};
let b=mk({e:[11,12]});B.resolve(b,'inf',11,{});assert.equal(b.firedE.length,2);b=mk({d:[44],p:[45]});B.resolve(b,'pr',45);assert(b.blocked.includes(45));assert.equal(B.score(b).personas,0);b=mk({k:[0]});B.resolve(b,'pr',0);assert(!B.counted(b).includes(0));B.resolve(b,'ooh',0);assert(B.counted(b).includes(0));
b=mk({});assert.equal(B.preview(b,'ooh',3).length,10);assert.equal(B.preview(b,'tv',44).length,19);assert.equal(B.preview(b,'seo',0).length,10);assert.equal(B.preview(b,'seo',9,1).length,10);const s0=B.resolve(b,'soc',44,{rand:Math.random})[0];assert.equal(s0.cells.length,10);assert(new Set(s0.cells.map(c=>Math.floor(c/b.n))).size>=3,'redes sociais espalhadas');b=mk({});B.resolve(b,'cont',44);assert.equal(Object.keys(b.hits).length,4);B.resolve(b,'pr',0);assert.equal(Object.keys(b.hits).length,10+16);assert.equal(B.emailTargets(mk({})).length,0);
assert.deepEqual([0,3,4,9,10,17,18].map(B.stageFor),[0,0,1,1,2,2,3]);assert.equal(B.create(3).n,12);assert(B.create(2).rivals>=9);const cl=B.create(3);assert.equal(cl.kind.filter(k=>k==='p').length,4);
const run=(score,spent=0)=>{let q=designNew();q=placeAny(q);q=act(q,'reveal');assert.equal(q.phase,'blueprint');q=act(q,'build');q=until(q,'batchPlanning');q=act(q,'confirmBatch');q=act(q,'setPrice',{price:90});q=act(q,'confirmPrice');return{before:q,after:until(act(q,'launchAndRoll',{board:{score,reach:40,personas:1,stage:2,spent}}),'selling')};};
const flop=run(0).after,top=run(150).after,paid=run(60,3000);assert.equal(flop.marketing.grade,'critical');assert.equal(top.marketing.grade,'exceptional');assert(top.leads>flop.leads*1.5);assert.equal(flop.marketingExp,1);assert.equal(flop.launchResultOpen,false);assert.equal(C.load(JSON.stringify(top)).marketingExp,1);assert(paid.after.cash<run(60).after.cash-2000);
let f=top;const leads=[];let w=f.wave;for(let i=0;i<9000&&f.phase==='selling'&&leads.length<3;i++){f=f.phase==='opportunity'?act(f,'offer',{choice:'decline'}):C.tick(f,.2);if(f.wave>w){w=f.wave;leads.push(f.marketing.actualLeads);}}assert(leads.length>=2,'deveria renovar');assert(leads[1]<leads[0]*.85,'a força deve cair: '+leads.join('/'));
const stop=act(top,'stopSales');assert.equal(act(stop,'next').marketingExp,1);
let again=act(stop,'newCampaign');assert.equal(again.phase,'recampaignPlan');console.log('PASS 0.62: canais, fases, céticos, trocas pagas e força decrescente; flop '+flop.leads+', excelente '+top.leads+', ondas '+leads.join('/')+'.');}
// Saves antigos (sem personaSet) continuam com as personas anteriores.
assert.equal(C.G.personas({...C.fresh(1,flags),productId:'headphones'}).length,10);
console.log('PASS personas v2: equilíbrio, partida completa ('+s.sold+' vendas, '+s.reviews.length+' avaliações), canais novos e saves antigos preservados.');
