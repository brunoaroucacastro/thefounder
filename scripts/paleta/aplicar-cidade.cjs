// Etapa 4: a cidade (ruas, calçadas, prédios, praças, praia, plantas, carros e interiores) pelo sistema de cores, por material.
// Personagens, bichos, ícones do mapa, prêmios e minijogos ficam para a etapa 5; céu, tinta da hora e luz para a etapa 6.
// Cada cor vai para a família do material (semw.cjs). Para não apagar textura de chão e fachada, a luminosidade original é mantida
// em degraus de um quarto entre os tons da mesma família (meio-tons do material).
const fs=require('fs');const {TOK,lab}=require('./base.cjs');const SEMW=require('./semw.cjs')(lab,TOK),SEM=require('./sem.cjs')(lab,TOK);
const file=process.argv[2];const s=fs.readFileSync(file,'utf8');
const ROLE={};
for(const f of ['interior','wallWindow','frameOnWall','newScene','buildHome','cityData','ctile','tile','cobj','cwin','ctelhado','predio','igreja','shopping','coreto','banca','quiosque','guardaSol','mesaBar','salvaVidas','balanco','pontoOnibus','railH','railV','alambrado','redeVolei','lixeira','chafariz','cityLamp','semaforo','lampPost','bench','groundLayer','buildBar','buildGallery'])ROLE[f]='build';
for(const f of ['tree','flowers','pine','bush','palm'])ROLE[f]='veg';
for(const f of ['buildStreet','carroV','drawCar','placa'])ROLE[f]='street';
for(const f of ['label','dialog','toast','hud','contacts','homeShop','studyWeekend','sleep','ensureDom'])ROLE[f]='ui';
const KEEP_CONST=/^(PEOPLE|OUTFITS|PRIZES|KEYS|CIPAL|CICONS|MQS|POOL_LEVELS|MOUTH|TALENT_NPC|INVITES|MOM|LINES|START)$/;
const norm=h=>{h=h.toLowerCase();if(h.length===4)h='#'+[...h.slice(1)].map(c=>c+c).join('');return h;};
const toRgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),toHex=a=>'#'+a.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('').toUpperCase();
const mixH=(a,b,t)=>{const A=toRgb(a),B=toRgb(b);return toHex(A.map((v,i)=>v+(B[i]-v)*t));};
// fachadas pintadas: cada prédio fica com a cor clara de uma família, para a rua não virar tudo bege
const OVR={'#cfe0c9':'#83C4D6','#f0c9a0':'#FFD477','#e9b7a0':'#F5C1C4','#efd08c':'#FFD477','#d8cbb2':'#D2B98C','#c98b6b':'#F49A70','#b8cbb0':'#84917A','#ece6da':'#F3E3BD','#e8c9a9':'#D7C79A','#b7c9d8':'#9AD7FF','#8c4a3c':'#9F3C20','#3a2018':'#4B3020','#f3d6dc':'#F5C1C4','#ffe1b0':'#FFD477','#e9e1fb':'#C9ACDD','#9aa3b5':'#929C9D','#2c3a4e':'#252D49','#5b86ab':'#3983A3'};
const pickFam=(fam,L)=>{const c=TOK.filter(t=>t.fam===fam);let b=c[0];for(const t of c)if(Math.abs(t.lab[0]-L)<Math.abs(b.lab[0]-L))b=t;return b;};
function ramp(hex,role){const h=norm(hex);if(role==='ui')return SEM(h).t.hex.toUpperCase();if(OVR[h])return OVR[h];
 const [L0,a0,b0]=lab(h),C0=Math.hypot(a0,b0),hu=(Math.atan2(b0,a0)*180/Math.PI+360)%360;
 // metal (postes, semáforo, grades) é cinza; vidro e vitrine azulada é turquesa
 let r;if(C0<6&&hu>180&&hu<320&&L0>=33&&L0<=72)r={t:pickFam('Cinza',L0)};else if(hu>=200&&hu<280&&C0>=5&&C0<=12&&L0>=40&&L0<=80)r={t:pickFam('Turquesa',L0)};else r=SEMW(h,role);
 if(r.keep)return hex;const T=r.t;if(!T.fam||!TOK.includes(T))return T.hex.toUpperCase();
 const fam=TOK.filter(t=>t.fam===T.fam);const L=lab(h)[0],LT=T.lab[0];const i=fam.indexOf(T),nb=L>LT?fam[i-1]:fam[i+1];
 if(!nb||Math.abs(L-LT)<4)return T.hex.toUpperCase();const k=Math.min(.5,Math.abs(L-LT)/Math.abs(nb.lab[0]-LT));const q=Math.round(k*4)/4;return q?mixH(T.hex,nb.hex,q):T.hex.toUpperCase();}
const fnIdx=[],tbIdx=[];let m;const fr=/function\s+([A-Za-z0-9_$]+)\s*\(/g;while((m=fr.exec(s)))fnIdx.push([m.index,m[1]]);const tr=/(?:const|let)\s+([A-Z][A-Z0-9_]{2,})\s*=/g;while((m=tr.exec(s)))tbIdx.push([m.index,m[1]]);
const log={},pairs={};
let out=s.replace(/#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![0-9a-fA-F\w-])/g,(hx,_,i)=>{let fn='',fi=-1;for(let k=fnIdx.length-1;k>=0;k--)if(fnIdx[k][0]<i){fn=fnIdx[k][1];fi=fnIdx[k][0];break;}let tb='';for(let k=tbIdx.length-1;k>=0;k--)if(tbIdx[k][0]<i){if(tbIdx[k][0]>fi)tb=tbIdx[k][1];break;}
 if(tb&&KEEP_CONST.test(tb)){log['mantida '+tb]=(log['mantida '+tb]||0)+1;return hx;}
 const role=ROLE[fn];if(!role){log['fora: '+fn]=(log['fora: '+fn]||0)+1;return hx;}
 const v=ramp(hx,role);log[role]=(log[role]||0)+1;pairs[norm(hx)+'→'+v]=(pairs[norm(hx)+'→'+v]||0)+1;return v;});
// sombras de contato e de chão: azul-noite em vez de roxo-preto
out=out.replace(/rgba\(24,14,40,/g,'rgba(21,27,48,').replace(/rgba\(28,30,40,/g,'rgba(21,27,48,');
fs.writeFileSync(file,out);
const keys=Object.keys(log).sort((a,b)=>log[b]-log[a]);console.log(keys.map(k=>k+':'+log[k]).join(' | '));
console.log('cores novas distintas:',new Set(Object.keys(pairs).map(p=>p.split('→')[1])).size,'de',new Set(Object.keys(pairs).map(p=>p.split('→')[0])).size);
