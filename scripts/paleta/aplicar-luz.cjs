// Etapa 6: luz por material (docs/ID-VISUAL.md 3.6), sem filtro de cor sobre o cenário inteiro.
// Cada pixel acha a família do material dele e: à noite desce para o tom escuro da família e esfria com azul-noite (véu de 15%);
// no fim da tarde as superfícies claras puxam para amarelo solar claro; perto de luminária e janela acesa, 3 anéis em degrau devolvem o tom de dia
// e esquentam; tela de computador esfria com azul céu claro. A hora muda em degraus de 15 minutos.
const fs=require('fs'),path=require('path');const {TOK}=require('./base.cjs');
const SRC=process.argv[2];const rd=f=>fs.readFileSync(path.join(SRC,f),'utf8'),wr=(f,s)=>fs.writeFileSync(path.join(SRC,f),s);
function once(s,a,b){const c=s.split(a).length-1;if(c!==1)throw 'achei '+c+'x: '+a.slice(0,70);return s.replace(a,()=>b);}
const rgbA=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const fams=[...new Set(TOK.map(t=>t.fam))];const T=TOK.map(t=>[...rgbA(t.hex),fams.indexOf(t.fam)]);const FAM=fams.map(f=>TOK.filter(t=>t.fam===f).map(t=>rgbA(t.hex)));
const LUZ=` // 1.77 · luz por material (etapa 6): sem filtro de cor sobre tudo; cada pixel desce ou sobe dentro da própria família
 const LUZ=(()=>{const T=${JSON.stringify(T)},FAM=${JSON.stringify(FAM)},NO2=[37,45,73],NO3=[21,27,48],SOL1=[255,212,119],CEU1=[154,215,255],near=new Map();
  function fam(r,g,b){const k=r<<16|g<<8|b;let v=near.get(k);if(v!==undefined)return v;let bd=1e9,bi=0;for(let i=0;i<T.length;i++){const t=T[i],d=(t[0]-r)**2+(t[1]-g)**2+(t[2]-b)**2;if(d<bd){bd=d;bi=i;}}v=T[bi][3];near.set(k,v);return v;}
  const mx=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
  function tone(r,g,b,n,w,ring,cool){let c=[r,g,b];const F=FAM[fam(r,g,b)],nn=ring&&!cool?n*(1-ring/3):n;
   if(nn>0){c=mx(c,F[2],nn*.5);c=mx(c,NO2,nn*.28);c=mx(c,NO3,nn*.15);}
   if(w>0){const l=(.3*r+.59*g+.11*b)/255;if(l>.5)c=mx(c,SOL1,w*.24*(l-.5)*2);}
   if(ring)c=mx(c,cool?CEU1:SOL1,(cool?.07:.1)*ring*(n>.2?1:.5));
   return [Math.round(c[0]),Math.round(c[1]),Math.round(c[2])];}
  // anéis em degrau: 1 fora, 2 meio, 3 centro; +4 quando é luz de tela
  function ring(mask,w,h,cx,cy,rx,ry,cool){for(const [k,lv] of [[1,1],[.66,2],[.38,3]]){const a=Math.max(1,Math.round(rx*k)),b=Math.max(1,Math.round(ry*k));
   for(let y=Math.max(0,cy-b);y<=Math.min(h-1,cy+b);y++){const dy=(y-cy)/(b+.5),half=Math.round(a*Math.sqrt(Math.max(0,1-dy*dy)));for(let x=Math.max(0,cx-half);x<=Math.min(w-1,cx+half);x++){const p=y*w+x,v=lv|(cool?4:0);if((mask[p]&3)<lv)mask[p]=v;}}}}
  // passada rápida: tabela por estado (noite, tarde, anel) com chave de 24 bits; pixels iguais em sequência reaproveitam o último resultado
  const maps=[];
  function pass(ctx,w,h,n,wm,mask){n=Math.round(Math.max(0,Math.min(1,n))*4)/4;wm=Math.round(Math.max(0,Math.min(1,wm))*4)/4;if(n<=0&&wm<=0&&!mask)return;
   const id=ctx.getImageData(0,0,w,h),u=new Uint32Array(id.data.buffer),base=((n*4)*5+(wm*4))*8;let lastIn=-1,lastM=-1,lastOut=0;
   for(let p=0,L=u.length;p<L;p++){const px=u[p];if(px<16777216)continue;const m=mask?mask[p]:0;if(px===lastIn&&m===lastM){u[p]=lastOut;continue;}
    const mp=maps[base+m]||(maps[base+m]=new Map()),k=px&16777215;let o=mp.get(k);if(o===undefined){const v=tone(px&255,(px>>8)&255,(px>>16)&255,n,wm,m&3,m>>2);o=v[0]|(v[1]<<8)|(v[2]<<16);if(mp.size>60000)mp.clear();mp.set(k,o);}
    lastIn=px;lastM=m;lastOut=((px&4278190080)|o)>>>0;u[p]=lastOut;}
   ctx.putImageData(id,0,0);}
  return {pass,ring};})();
`;
// ---------- cidade ----------
let t=rd('town.js');
if(!t.includes('const LUZ=(()=>')){
 t=once(t,' function light(min){',LUZ+' function light(min){min=Math.floor(min/15)*15;');
 t=once(t,"const mkc=(w,h)=>{const k=document.createElement('canvas');k.width=w;k.height=h;const x=k.getContext('2d');","const mkc=(w,h)=>{const k=document.createElement('canvas');k.width=w;k.height=h;const x=k.getContext('2d',{willReadFrequently:true});");
 // sombra no chão: no fim da tarde fica mais comprida e cai para o leste
 t=once(t,"for(const s of S.shades||[])O(s[0],s[1],s[2],s[3],","for(const s of S.shades||[])O(s[0]+(m==='tarde'?Math.round(s[2]*.25):0),s[1],Math.round(s[2]*(m==='tarde'?1.35:1)),s[3],");
 const a=t.indexOf(' function lightPass(S,L,lw,lh,cx,cy){'),b=t.indexOf('\n function draw(){',a);if(a<0||b<0)throw 'lightPass';
 t=t.slice(0,a)+` function lightPass(S,L,lw,lh,cx,cy){
  // noite: interior com luz acesa escurece menos; bar é sempre quente
  const n=S.warm?.25+L.night*.25:L.night*(S.indoor?.6:1),wm=S.warm?.6:(S.indoor?0:Math.min(1,L.tint[3]/.14)*(1-L.night));
  let mask=null;const on=[];for(const lp of S.lamps||[]){if(lp.win&&(!lp.k||L.night<.35))continue;if(!lp.indoor&&!lp.win&&L.night<.25)continue;const [x,y]=P(lp.x,lp.y,lp.win?0:Math.min(lp.z,.4)),r=Math.round(lp.r*(lp.win?1:.62));if(x-cx<-r||y-cy<-r||x-cx>lw+r||y-cy>lh+r)continue;on.push([Math.round(x-cx),Math.round(y-cy),r]);}
  if(on.length&&(n>0||S.indoor)){mask=new Uint8Array(lw*lh);for(const [x,y,r] of on)LUZ.ring(mask,lw,lh,x,y,r,Math.round(r*.7),false);}
  LUZ.pass(g,lw,lh,n,wm,mask);}`+t.slice(b);
 wr('town.js',t);}
// ---------- quarto ----------
let w=rd('world.js');
if(!w.includes('const LUZ=(()=>')){
 w=once(w," const mk=(w,h)=>{const k=document.createElement('canvas');k.width=w;k.height=h;const x=k.getContext('2d');",LUZ+" const mk=(w,h)=>{const k=document.createElement('canvas');k.width=w;k.height=h;const x=k.getContext('2d',{willReadFrequently:true});");
 w=once(w,"return 8+((w.minute||0)+Math.min(1,(w.elapsed||0)/.4))*10/60;}","return Math.floor((8+((w.minute||0)+Math.min(1,(w.elapsed||0)/.4))*10/60)*4)/4;}");
 const a=w.indexOf(' function lightsPx(g,s,t,v){'),b=w.indexOf('\n\n /* ---------- hora do dia',a);if(a<0||b<0)throw 'lightsPx';
 w=w.slice(0,a)+` function lightsPx(g,s,t,v){
  // quarto: a noite vem do céu da janela (até 55%, a luminária segura o resto); fim da tarde esquenta as superfícies claras
  const h=hourOf(s),sk=skyAt(h),n=sk.lit*.55,wm=h<14.5?0:h<16.8?(h-14.5)/2.3:Math.max(0,1-(h-16.8)/1.2),mask=new Uint8Array(AW*AH);
  if(s.office){const [mx,my]=A(4.8,.45,1.4);LUZ.ring(mask,AW,AH,Math.round(mx),Math.round(my+6),20,12,true);}
  else{const [lx,ly]=A(5.75,.7,.75),[mx,my]=A(4.8,.6,1.2);LUZ.ring(mask,AW,AH,Math.round(lx),Math.round(ly),46,32,false);LUZ.ring(mask,AW,AH,Math.round(mx),Math.round(my),26,18,true);}
  LUZ.pass(g,AW,AH,n,wm,mask);
  if((v.saleFlash||0)>.7){g.globalCompositeOperation='lighter';const [x,y]=A(4.8,.45,1.4);O(g,x,y,26,18,'rgba(127,255,190,.18)');g.globalCompositeOperation='source-over';}}`+w.slice(b);
 wr('world.js',w);}
console.log('luz aplicada');
