/* LightingSystem (1.78): iluminação 2D noturna da cidade, protótipo independente.
   Roda na resolução de pixel da arte (o mesmo buffer pequeno LOW do town.js) com Canvas 2D:
   1. ambiente: um buffer de luz começa com azul-acinzentado e multiplica a cena no fim;
   2. luzes locais: cada fonte tem posição, cor, intensidade, alcance, atenuação, tipo, altura e liga/desliga;
      a luz cai com (1-(d/R)^2)^att, sem borda, e é quantizada com dithering Bayer preso ao mundo (pixel art, sem gradiente liso);
   3. oclusão: polígono de visibilidade por raycasting contra prédios e árvores; objetos baixos fazem sombra finita,
      com direção a partir da luz e comprimento pela razão de alturas H/(H-h);
   4. sprites em pé (gente, árvores, postes) recebem a luz do próprio pé; fachadas recebem a luz das fontes que estão na frente;
   5. emissivos: janelas e vitrines acesas e a cabeça dos postes não escurecem.
   Os polígonos e as luzes de cada fonte ficam em cache (cenário estático); nada é recriado a cada quadro.
   Caster de visibilidade inspirado em lite-shadow (MIT, PeshoVurtoleta); luz aditiva num buffer separado inspirada em pixelfx (MIT, patch-gg).
   Para reverter: tirar lighting.js do index.html. O town.js volta sozinho para a luz da 1.77. */
const LightingSystem=window.LightingSystem=(()=>{
 const MODES=['A','B','C','D','E'];
 const NAME={A:'A · original, sem efeitos',B:'B · ambiente noturno',C:'C · ambiente + postes',D:'D · ambiente + postes + oclusão',E:'E · completo, com vitrines e janelas'};
 let mode='E',badgeT=0,shown=false;
 const TT=16,ZH=12,LEV=6,NIGHT=[120,132,168];
 const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
 const th=(x,y)=>(BAY[(((y%4)+4)%4)*4+(((x%4)+4)%4)]+.5)/16;
 const cl=v=>v<0?0:v>1?1:v;
 const fall=(d,R,att)=>d>=R?0:Math.pow(1-(d*d)/(R*R),att);
 const rgb=c=>'rgb('+c[0]+','+c[1]+','+c[2]+')';
 const mk=(w,h)=>{const k=document.createElement('canvas');k.width=Math.max(1,w|0);k.height=Math.max(1,h|0);const x=k.getContext('2d',{willReadFrequently:true});x.imageSmoothingEnabled=false;return [k,x];};

 /* ---------- cena: fontes de luz e obstáculos ---------- */
 function segsOf(o){if(o.r){const s=[];for(let i=0;i<8;i++){const a=(i+.5)/8*Math.PI*2,b=(i+1.5)/8*Math.PI*2;s.push(o.cx+Math.cos(a)*o.r,o.cy+Math.sin(a)*o.r,o.cx+Math.cos(b)*o.r,o.cy+Math.sin(b)*o.r);}return s;}
  const x0=o.x,y0=o.y,x1=o.x+o.w,y1=o.y+o.d;return [x0,y0,x1,y0,x1,y0,x1,y1,x1,y1,x0,y1,x0,y1,x0,y0];}
 const bboxOf=o=>o.r?[o.cx-o.r,o.cy-o.r,o.cx+o.r,o.cy+o.r]:[o.x,o.y,o.x+o.w,o.y+o.d];
 function setup(S){if(S._ls)return S._ls;const lights=[];
  for(const lp of S.lamps||[]){if(lp.indoor)continue;
   if(lp.win){if(lp.k)lights.push({x:lp.x*TT,y:lp.y*TT,z:.5,col:[255,178,84],int:.5,R:Math.round(lp.r*.95),att:2,type:'janela',on:true});}
   else lights.push({x:lp.x*TT,y:lp.y*TT,z:lp.z||2.6,col:[255,198,104],int:.62,R:66,att:1.6,type:'poste',on:true});}
  for(const v of S.lightExtra||[])lights.push({...v});
  const occ=(S.occ||[]).map(o=>({...o,seg:segsOf(o),bb:bboxOf(o)}));
  return S._ls={lights,occ};}
 // obstáculos perto de cada luz: altos (mais altos que a luz) entram no polígono; baixos fazem sombra finita
 function near(S,L){if(L.segs)return;const R=L.R;L.tall=[];L.short=[];L.segs=[];
  for(const o of S._ls.occ){const b=o.bb;if(b[2]<L.x-R||b[0]>L.x+R||b[3]<L.y-R||b[1]>L.y+R)continue;(o.ht>=L.z?L.tall:L.short).push(o);}
  for(const o of L.tall)for(const v of o.seg)L.segs.push(v);}

 /* ---------- raycasting ---------- */
 function visPoly(lx,ly,R,segs){const S=segs.concat([lx-R,ly-R,lx+R,ly-R,lx+R,ly-R,lx+R,ly+R,lx+R,ly+R,lx-R,ly+R,lx-R,ly+R,lx-R,ly-R]),ang=[];
  for(let i=0;i<S.length;i+=2){const a=Math.atan2(S[i+1]-ly,S[i]-lx);ang.push(a-1e-4,a,a+1e-4);}
  ang.sort((a,b)=>a-b);const out=[];
  for(const a of ang){const dx=Math.cos(a),dy=Math.sin(a);let best=Infinity;
   for(let i=0;i<S.length;i+=4){const x1=S[i],y1=S[i+1],sx=S[i+2]-x1,sy=S[i+3]-y1,den=dx*sy-dy*sx;if(Math.abs(den)<1e-9)continue;
    const wx=x1-lx,wy=y1-ly,t=(wx*sy-wy*sx)/den,u=(wx*dy-wy*dx)/den;if(t>1e-6&&u>=0&&u<=1&&t<best)best=t;}
   if(best<Infinity)out.push(lx+dx*best,ly+dy*best);}
  return out;}
 function blocked(ax,ay,bx,by,segs){const dx=bx-ax,dy=by-ay;
  for(let i=0;i<segs.length;i+=4){const x1=segs[i],y1=segs[i+1],sx=segs[i+2]-x1,sy=segs[i+3]-y1,den=dx*sy-dy*sx;if(Math.abs(den)<1e-9)continue;
   const wx=x1-ax,wy=y1-ay,t=(wx*sy-wy*sx)/den,u=(wx*dy-wy*dx)/den;if(t>0&&t<1&&u>=0&&u<=1)return true;}
  return false;}

 /* ---------- luz de cada fonte no chão (cache por fonte, com e sem oclusão) ---------- */
 function lampCanvas(L,occl){const key=occl?'_co':'_cn';if(L[key])return L[key];
  const R=L.R,ox=Math.round(L.x-R),oy=Math.round(L.y-R),W=2*R+1,[mk1,mx]=mk(W,W);
  mx.fillStyle='#fff';
  if(occl&&L.segs.length){const p=visPoly(L.x,L.y,R+2,L.segs);mx.beginPath();for(let i=0;i<p.length;i+=2){if(i)mx.lineTo(p[i]-ox,p[i+1]-oy);else mx.moveTo(p[i]-ox,p[i+1]-oy);}mx.closePath();mx.fill();}
  else mx.fillRect(0,0,W,W);
  if(occl&&L.short.length){const [sk,sx]=mk(W,W),H=L.z;sx.fillStyle='#000';
   for(const o of L.short){const f=H/Math.max(.05,H-o.ht),s=o.seg;
    for(let i=0;i<s.length;i+=4){const q=[];for(const [px,py] of [[s[i],s[i+1]],[s[i+2],s[i+3]]]){const vx=px-L.x,vy=py-L.y,d=Math.hypot(vx,vy)||1,len=Math.min(d*f,R*1.6);q.push([px-ox,py-oy,L.x+vx/d*len-ox,L.y+vy/d*len-oy]);}
     sx.beginPath();sx.moveTo(q[0][0],q[0][1]);sx.lineTo(q[1][0],q[1][1]);sx.lineTo(q[1][2],q[1][3]);sx.lineTo(q[0][2],q[0][3]);sx.closePath();sx.fill();}}
   mx.globalAlpha=.72;mx.drawImage(sk,0,0);mx.globalAlpha=1;}
  const md=mx.getImageData(0,0,W,W).data,out=mx.createImageData(W,W),od=out.data,[r,g,b]=L.col;
  for(let j=0;j<W;j++)for(let i=0;i<W;i++){const d=Math.hypot(i+ox-L.x,j+oy-L.y);if(d>=R)continue;const k=(j*W+i)*4,m=md[k]*md[k+3]/65025;if(m<=0)continue;
   const q=Math.floor(fall(d,R,L.att)*m*LEV+th(i+ox,j+oy))/LEV;if(q<=0)continue;od[k]=r;od[k+1]=g;od[k+2]=b;od[k+3]=Math.round(Math.min(1,q)*L.int*255);}
  mx.clearRect(0,0,W,W);mx.putImageData(out,0,0);return L[key]={k:mk1,ox,oy};}

 /* ---------- sprites em pé ---------- */
 const INFO=new WeakMap(),FAC=new WeakMap(),EMI=new WeakMap();let TINT=new WeakMap(),tintN=0;
 function tag(img,info){if(!INFO.has(img))INFO.set(img,info);}
 function tinted(img,c){if(tintN>2500){TINT=new WeakMap();tintN=0;}let m=TINT.get(img);if(!m){m=new Map();TINT.set(img,m);}
  const q=v=>Math.min(255,(v>>3)<<3|4),key=(c[0]>>3)<<10|(c[1]>>3)<<5|(c[2]>>3);let k=m.get(key);if(k)return k;
  const [kc,x]=mk(img.width,img.height);x.drawImage(img,0,0);x.globalCompositeOperation='source-in';x.fillStyle='rgb('+q(c[0])+','+q(c[1])+','+q(c[2])+')';x.fillRect(0,0,kc.width,kc.height);m.set(key,kc);tintN++;return kc;}
 // luz no pé do sprite, vinda das fontes ativas; quem está atrás ilumina menos a face que vemos
 function lightAt(px,py,act,occl,amb){let r=amb[0],g=amb[1],b=amb[2];
  for(const a of act){const L=a.L,vx=L.x-px,vy=L.y-py,d0=Math.hypot(vx,vy);if(d0>=L.R)continue;
   const sx=d0>8?px+vx/d0*8:px,sy=d0>8?py+vy/d0*8:py,d=Math.hypot(L.x-sx,L.y-sy),I=fall(d,L.R,L.att)*L.int*a.k*(.45+.55*Math.max(0,vy/(d0||1)));if(I<=.01)continue;
   if(occl&&L.segs.length&&blocked(L.x,L.y,sx,sy,L.segs))continue;
   r+=L.col[0]*I;g+=L.col[1]*I;b+=L.col[2]*I;}
  return [Math.min(255,Math.round(r)),Math.min(255,Math.round(g)),Math.min(255,Math.round(b))];}
 // fachada: a luz das fontes na frente do prédio, no plano da parede, centrada na altura da fonte
 function facade(img,dx,dy,base,S,type){let f=FAC.get(img);if(!f){f={};FAC.set(img,f);}if(f[type]!==undefined)return f[type];
  const w=img.width,h=img.height,ls=S._ls.lights.filter(L=>L.type===type&&L.y>base&&L.y-base<L.R&&L.x>dx-L.R&&L.x<dx+w+L.R);
  if(!ls.length)return f[type]=null;
  const sd=img.getContext('2d').getImageData(0,0,w,h).data,acc=new Float32Array(w*h),[k,x]=mk(w,h),out=x.createImageData(w,h),od=out.data,ref=ls[0];
  for(const L of ls){const dep=L.y-base,re=Math.sqrt(L.R*L.R-dep*dep),cx=L.x-dx,cy=base-dy-L.z*ZH;
   for(let j=0;j<h;j++){const vy=(j-cy)*TT/ZH;if(Math.abs(vy)>=re)continue;for(let i=0;i<w;i++){const d=Math.hypot(i-cx,vy);if(d<re)acc[j*w+i]+=fall(d,re,L.att)*(L.int/ref.int)*(re/L.R);}}}
  let n=0;for(let p=0;p<w*h;p++){if(sd[p*4+3]<128||acc[p]<=0)continue;const q=Math.floor(Math.min(1,acc[p])*LEV+th(dx+p%w,dy+(p/w|0)))/LEV;if(q<=0)continue;
   od[p*4]=ref.col[0];od[p*4+1]=ref.col[1];od[p*4+2]=ref.col[2];od[p*4+3]=Math.round(Math.min(1,q)*ref.int*255);n++;}
  if(!n)return f[type]=null;x.putImageData(out,0,0);return f[type]=k;}
 // emissivos: o que acende à noite (compara o sprite da noite com o da tarde) ou um retângulo marcado
 function emissive(img,info){const e=EMI.get(img);if(e!==undefined)return e;
  const w=img.width,h=img.height,a=img.getContext('2d').getImageData(0,0,w,h).data,[k,x]=mk(w,h),out=x.createImageData(w,h),od=out.data;let n=0;
  const on=p=>{od[p]=od[p+1]=od[p+2]=od[p+3]=255;n++;};
  if(info.emitRect){const [rx,ry,rw,rh]=info.emitRect;for(let j=ry;j<ry+rh;j++)for(let i=rx;i<rx+rw;i++){const p=(j*w+i)*4;if(a[p+3]>=128&&a[p]+a[p+1]+a[p+2]>=540)on(p);}}
  else if(info.alt){const alt=info.alt();if(alt&&alt.width===w&&alt.height===h){const b=alt.getContext('2d').getImageData(0,0,w,h).data;
   for(let p=0;p<a.length;p+=4){if(a[p+3]<128||a[p]*.3+a[p+1]*.59+a[p+2]*.11<150)continue;if(Math.abs(a[p]-b[p])+Math.abs(a[p+1]-b[p+1])+Math.abs(a[p+2]-b[p+2])>=30)on(p);}}}
  if(!n){EMI.set(img,null);return null;}x.putImageData(out,0,0);EMI.set(img,k);return k;}

 /* ---------- captura: o town.js desenha os itens normalmente; guardamos sprite, posição e pé ---------- */
 function capture(g){const cap={sy:0,list:[],dots:[],end(){delete g.drawImage;}},orig=g.drawImage;
  g.drawImage=function(img,x,y){if(arguments.length===3&&img&&img.width)cap.list.push(img,x,y,cap.sy);return orig.apply(this,arguments);};
  return cap;}

 /* ---------- composição ---------- */
 let LB=null;
 function render(g,S,Lr,lw,lh,cx,cy,cap){if(mode==='A')return;
  setup(S);const n=Lr.night,t=Lr.tint,ta=Math.min(1,t[3]*.9);
  const amb=[0,1,2].map(i=>{const v=255+(t[i]-255)*ta;return Math.round(v+(NIGHT[i]-v)*n);});
  const lampK=cl((n-.2)/.35),winK=mode==='E'?cl((n-.35)/.3):0;
  if(mode==='B'||lampK<=0){if(amb[0]+amb[1]+amb[2]>=762)return;g.save();g.globalCompositeOperation='multiply';g.fillStyle=rgb(amb);g.fillRect(0,0,lw,lh);g.restore();return;}
  if(!shown){shown=true;badgeT=performance.now()+4000;}
  if(!LB||LB[0].width!==lw||LB[0].height!==lh)LB=mk(lw,lh);const [lk,lx]=LB,occl=mode!=='C';
  lx.globalCompositeOperation='source-over';lx.globalAlpha=1;lx.fillStyle=rgb(amb);lx.fillRect(0,0,lw,lh);
  const act=[];
  for(const L of S._ls.lights){const k=L.type==='poste'?lampK:winK;if(k<=0||!L.on)continue;if(L.x+L.R<cx||L.x-L.R>cx+lw||L.y+L.R<cy||L.y-L.R>cy+lh+40)continue;near(S,L);act.push({L,k});}
  lx.globalCompositeOperation='lighter';
  for(const a of act){const c=lampCanvas(a.L,occl);lx.globalAlpha=a.k;lx.drawImage(c.k,c.ox-cx,c.oy-cy);}
  lx.globalAlpha=1;lx.globalCompositeOperation='source-over';
  if(cap){const Ls=cap.list;
   for(let i=0;i<Ls.length;i+=4){const img=Ls[i],x=Ls[i+1],y=Ls[i+2],base=Ls[i+3],w=img.width,h=img.height;
    if(x+w<cx||x>cx+lw||y+h<cy||y>cy+lh)continue;
    const info=INFO.get(img),X=Math.round(x-cx),Y=Math.round(y-cy);
    if(info&&info.facade){lx.drawImage(tinted(img,amb),X,Y);lx.globalCompositeOperation='lighter';
     const fp=facade(img,x,y,base,S,'poste');if(fp){lx.globalAlpha=lampK;lx.drawImage(fp,X,Y);}
     if(winK>0){const fj=facade(img,x,y,base,S,'janela');if(fj){lx.globalAlpha=winK;lx.drawImage(fj,X,Y);}}
     lx.globalAlpha=1;lx.globalCompositeOperation='source-over';}
    else lx.drawImage(tinted(img,lightAt(x+w/2,base,act,occl,amb)),X,Y);
    if(info&&mode==='E'){const e=emissive(img,info);if(e){lx.globalAlpha=info.emitRect?lampK:winK;lx.drawImage(e,X,Y);lx.globalAlpha=1;}}}}
  g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='multiply';g.drawImage(lk,0,0);g.restore();
  if(cap&&winK>0){const D=cap.dots;g.save();g.globalAlpha=winK;for(let i=0;i<D.length;i+=3){g.fillStyle=D[i+2];g.fillRect(Math.round(D[i]-cx),Math.round(D[i+1]-cy),2,2);}g.restore();}}

 function cycle(){mode=MODES[(MODES.indexOf(mode)+1)%MODES.length];badgeT=performance.now()+3500;return mode;}
 function setMode(m){if(MODES.includes(m))mode=m;return mode;}
 const badge=()=>performance.now()<badgeT?'Luz '+NAME[mode]+' · tecla L alterna':'';
 return {render,capture,tag,cycle,setMode,mode:()=>mode,badge,NAME};
})();

/* LightingSystem.Grid (1.79): luz por células para cenas fechadas (começa pelo quarto).
   Adaptado dos princípios do claude-pxl (MIT, crsolver), sem usar o código nem a DSL dele:
   - a cena vira uma grade de células (2, 4 ou 8 px); célula sólida quando a maioria dos pixels bloqueia;
   - cada fonte espalha luz por Dijkstra de máximo: no ar perde cell/r por passo (diagonal ×√2); em sólido guarda keep^passo,
     keep=(1-bloqueio)^(cell/8), então a profundidade do bloqueio não depende do tamanho da célula; abaixo de 0.02 a luz para;
   - diagonal não atravessa quina com os dois vizinhos sólidos, então não há vazamento por parede;
   - as fontes se combinam por máximo (não soma) e o ambiente é um piso de luz igual em toda a cena.
   Composição própria do jogo (não multiplica RGB): o nível de luz de cada pixel vira um degrau (0 a 8, com dithering Bayer só onde há luz local)
   e o tom do pixel desce dentro da família do próprio material (tabela LUZ do world.js); luz quente ou fria só tinge de leve.
   Pixels marcados como sem luz (telas, cúpula, vidro da janela, lâmpadas) ficam com a cor original. */
LightingSystem.Grid=(()=>{
 const SQ2=Math.SQRT2,CUT=.02,BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
 const D8=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,SQ2],[1,-1,SQ2],[-1,1,SQ2],[-1,-1,SQ2]];
 function spread(gw,gh,solid,keep,seeds,start,air){const best=new Float64Array(gw*gh),hv=[],hi=[];
  const swap=(a,b)=>{let t=hv[a];hv[a]=hv[b];hv[b]=t;t=hi[a];hi[a]=hi[b];hi[b]=t;};
  const push=(v,i)=>{hv.push(v);hi.push(i);let c=hv.length-1;while(c>0){const p=(c-1)>>1;if(hv[p]>=hv[c])break;swap(p,c);c=p;}};
  const pop=()=>{const v=hv[0],i=hi[0],lv=hv.pop(),li=hi.pop();if(hv.length){hv[0]=lv;hi[0]=li;let c=0;for(;;){const l=2*c+1,r=l+1;let m=c;if(l<hv.length&&hv[l]>hv[m])m=l;if(r<hv.length&&hv[r]>hv[m])m=r;if(m===c)break;swap(m,c);c=m;}}P.v=v;P.i=i;},P={v:0,i:0};
  for(const s of seeds)if(s>=0&&s<best.length&&start>best[s]){best[s]=start;push(start,s);}
  while(hv.length){pop();const v=P.v,i=P.i;if(v<best[i])continue;const x=i%gw,y=(i/gw)|0;
   for(const [dx,dy,k] of D8){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=gw||ny>=gh)continue;if(dx&&dy&&solid[y*gw+nx]&&solid[ny*gw+x])continue;
    const j=ny*gw+nx;let nv=v-air*k;if(solid[j])nv=Math.min(nv,v*Math.pow(keep[j],k));if(nv>best[j]&&nv>CUT){best[j]=nv;push(nv,j);}}}
  return best;}
 function create(w,h){
  const S={w,h,cell:4,mode:'D',map:false,amb:1,lights:[],gain:[1,.9,1],geo:'',
   blk:new Float32Array(w*h),wall:new Uint8Array(w*h),cls:new Uint8Array(w*h),unlit:new Uint8Array(w*h),
   fields:new Map(),gridKey:'',grid:null,stKey:'',sun:new Float32Array(w*h),sunKey:'',sunRing:3,ST:new Uint8Array(w*h),LVP:new Float32Array(w*h),maps:[],mapKey:'',ms:0};
  // geometria: retângulos de pixel com bloqueio (0 a 1), parede (bloqueia também sem oclusão de móveis), classe de superfície e "sem luz"
  S.geometry=(sig,fill)=>{if(sig===S.geo)return;S.geo=sig;S.blk.fill(0);S.wall.fill(0);S.cls.fill(0);S.unlit.fill(0);
   const rect=(x,y,ww,hh,o)=>{x=Math.round(x);y=Math.round(y);const x1=Math.min(w,x+Math.round(ww)),y1=Math.min(h,y+Math.round(hh));
    for(let j=Math.max(0,y);j<y1;j++)for(let i=Math.max(0,x);i<x1;i++){const p=j*w+i;if(o.block!==undefined){S.blk[p]=o.block;S.wall[p]=o.wall?1:0;}if(o.cls!==undefined)S.cls[p]=o.cls;if(o.unlit!==undefined)S.unlit[p]=o.unlit?1:0;}};
   fill({rect});S.fields.clear();S._cc={};S.gridKey='';S.stKey='';};
  function cells(occl){const c=S.cell,gw=Math.ceil(w/c),gh=Math.ceil(h/c),solid=new Uint8Array(gw*gh),keep=new Float32Array(gw*gh);
   for(let gy=0;gy<gh;gy++)for(let gx=0;gx<gw;gx++){let n=0,t=0,b=0;
    for(let j=gy*c;j<Math.min(h,gy*c+c);j++)for(let i=gx*c;i<Math.min(w,gx*c+c);i++){const p=j*w+i;t++;const bl=occl||S.wall[p]?S.blk[p]:0;if(bl>0){n++;b+=bl;}}
    const k=gy*gw+gx;if(n*2>=t&&n){solid[k]=1;keep[k]=Math.pow(1-Math.min(.999,b/n),c/8);}}
   return {gw,gh,solid,keep};}
  function field(L,occl){const c=S.cell,key=[S.geo,c,occl?1:0,L.id,L.x,L.y,L.r,L.power,(L.seeds||[]).length].join('|');let f=S.fields.get(key);if(f)return f;
   const ck=c+(occl?'o':'n'),G=(S._cc||(S._cc={}))[ck]||(S._cc[ck]=cells(occl)),pts=L.seeds||[[L.x,L.y]];
   f=spread(G.gw,G.gh,G.solid,G.keep,pts.map(([x,y])=>Math.floor(y/c)*G.gw+Math.floor(x/c)),L.power,c/L.r);S.fields.set(key,f);return f;}
  // luz do sol pela janela: um mapa por pixel (0..1), refeito só quando a chave muda (ângulo do sol, cortina)
  S.setSun=(key,ring,fill)=>{if(key===S.sunKey)return;S.sunKey=key;S.sunRing=ring;S.sun.fill(0);if(fill)fill(S.sun);};
  S.setCell=c=>{if(c!==S.cell){S.cell=c;S.gridKey='';S.stKey='';}};
  // combinação por célula: máximo entre fontes (com suavização 1-(1-f)^2) e piso de ambiente
  function grid(){const c=S.cell,gw=Math.ceil(w/c),gh=Math.ceil(h/c),occl=S.mode==='D',on=S.lights.filter(L=>L.on&&L.power>0);
   const key=[S.geo,c,S.mode,on.map(L=>L.id+':'+L.power.toFixed(2)).join(',')].join('|');if(S.gridKey===key)return S.grid;
   const LV=new Float32Array(gw*gh),TK=new Uint8Array(gw*gh);
   if(S.mode==='C'||S.mode==='D')for(const L of on){const f=field(L,occl);for(let k=0;k<f.length;k++){const v0=f[k];if(v0<=0)continue;const v=(v0>=1?v0:1-(1-v0)*(1-v0));if(v>LV[k]){LV[k]=v;TK[k]=L.cool?2:1;}}}
   S.ms++;S.gridKey=key;S.stKey='';return S.grid={gw,gh,LV,TK};}
  // estado de cada pixel: degrau de escuro (0..8), degrau de tinta da luz (0..3) e se a luz é fria; 255 = pixel sem luz
  function states(){const G=grid(),c=S.cell,amb=S.amb,key=S.gridKey+'|'+amb.toFixed(3)+'|'+S.sunKey;if(S.stKey===key)return;S.stKey=key;
   const {gw,gh,LV,TK}=G,ST=S.ST,LVP=S.LVP,nbA=Math.round((1-amb)*8);
   for(let y=0;y<h;y++){const fy=Math.max(0,Math.min(gh-1,(y+.5)/c-.5)),y0=fy|0,y1=Math.min(gh-1,y0+1),ty=fy-y0;
    for(let x=0;x<w;x++){const p=y*w+x,fx=Math.max(0,Math.min(gw-1,(x+.5)/c-.5)),x0=fx|0,x1=Math.min(gw-1,x0+1),tx=fx-x0;
     const a=LV[y0*gw+x0]+(LV[y0*gw+x1]-LV[y0*gw+x0])*tx,b=LV[y1*gw+x0]+(LV[y1*gw+x1]-LV[y1*gw+x0])*tx,lv=a+(b-a)*ty;
     const loc=Math.max(0,lv-amb)*S.gain[S.cls[p]]||0,sl=S.sun[p],level=Math.max(Math.min(1,amb+loc),amb+(1-amb)*sl);LVP[p]=level;
     if(S.unlit[p]){ST[p]=255;continue;}
     const t1=(BAY[(y&3)*4+(x&3)]+.5)/16,t2=(BAY[((y+2)&3)*4+((x+1)&3)]+.5)/16,fr=Math.max(sl,amb<1?Math.min(1,loc/(1-amb)):0),nb=Math.min(nbA,Math.floor(nbA*(1-fr)+t1)),sun=sl>0&&sl*S.sunRing>=fr*3-.01,ring=sun?Math.min(3,Math.floor(sl*S.sunRing+t2)):Math.min(3,Math.floor(fr*3+t2));
     ST[p]=nb<<3|ring<<1|(!sun&&TK[Math.round(fy)*gw+Math.round(fx)]===2?1:0);}}}
  // composição: troca o tom de cada pixel dentro da família do material (tone vem da cena); cache por estado e cor
  S.compose=(ctx,tone,toneKey)=>{if(S.mode==='A')return;if(S.amb>=.999&&S.mode==='B')return;states();
   if(S.mapKey!==toneKey){S.maps=[];S.mapKey=toneKey;}
   const id=ctx.getImageData(0,0,w,h),u=new Uint32Array(id.data.buffer),ST=S.ST;
   // mapa de luz para depuração: cinza = nível; quente puxa para âmbar, fria para azul; pixels sem luz em rosa
   if(S.map){const LVP=S.LVP;for(let p=0;p<u.length;p++){const v=LVP[p]*255,st=ST[p];let r=v,g=v,b=v;
     if(st===255){r=255;g=120;b=200;}else if(((st>>1)&3)>0){if(st&1){r=v*.7;g=v*.86;}else{g=v*.86;b=v*.6;}}
     u[p]=((255<<24)|Math.round(r)|(Math.round(g)<<8)|(Math.round(b)<<16))>>>0;}
    ctx.putImageData(id,0,0);return;}
   let lastIn=-1,lastSt=-1,lastOut=0;
   for(let p=0,L=u.length;p<L;p++){const st=ST[p];if(st===255)continue;const px=u[p];if(px<16777216)continue;
    if(px===lastIn&&st===lastSt){u[p]=lastOut;continue;}
    const mp=S.maps[st]||(S.maps[st]=new Map()),k=px&16777215;let o=mp.get(k);
    if(o===undefined){const v=tone(px&255,(px>>8)&255,(px>>16)&255,(st>>3)/8,(st>>1)&3,st&1);o=v[0]|(v[1]<<8)|(v[2]<<16);if(mp.size>40000)mp.clear();mp.set(k,o);}
    lastIn=px;lastSt=st;lastOut=((px&4278190080)|o)>>>0;u[p]=lastOut;}
   ctx.putImageData(id,0,0);};
  return S;}
 return {create};
})();

/* LightingSystem.Sun (1.80): trajetória do sol para janelas internas e sombras externas.
   O sol anda numa linha de 0° (nasce na esquerda) a -90° (alto, meio do dia) e -180° (se põe na direita).
   Direção no chão: d=(cos θ, -sin θ): de manhã a luz e as sombras vão para a direita, ao meio-dia para baixo, no fim da tarde para a esquerda.
   Altura do sol: até 60° ao meio-dia; o comprimento por unidade de altura é 1/tan(altura), então a luz e as sombras se alongam quando ele baixa. */
LightingSystem.Sun=(()=>{
 // h em horas; rise e set em horas. Devolve null quando o sol está abaixo do horizonte
 function at(h,rise,set){const t=(h-rise)/(set-rise);if(!(t>0&&t<1))return null;const deg=-180*t,r=deg*Math.PI/180,s=Math.sin(-r),el=Math.max(7,60*s);
  return {deg,t,dx:Math.cos(r),dy:s,len:Math.min(4.5,1/Math.tan(el*Math.PI/180)),str:Math.min(1,t/.07,(1-t)/.12),warm:1-s};}
 // faixa de sol de uma janela na parede do fundo. win: {a,b,zb,zt,floorY} em px de tela (zb e zt = altura do vidro acima do chão);
 // cada pixel do chão volta pela direção do sol até a parede; se cair no vidro (fora do caixilho em cruz), recebe sol
 function shaft(buf,w,h,win,sun,clip){if(!sun||sun.dy<=.02)return;const k=sun.len*16/12,mid=(win.a+win.b)/2,zm=(win.zb+win.zt)/2;
  const x0=Math.max(0,clip.x0),x1=Math.min(w,clip.x1),y0=Math.max(0,clip.y0),y1=Math.min(h,clip.y1);
  for(let y=y0;y<y1;y++){const dep=y-win.floorY;if(dep<=0)continue;const z=dep/(sun.dy*k);if(z<win.zb||z>win.zt||Math.abs(z-zm)<.7)continue;
   const sx=sun.dx*k*z;for(let x=x0;x<x1;x++){const wx=x-sx;if(wx<win.a||wx>=win.b||Math.abs(wx-mid)<1)continue;const p=y*w+x;if(sun.str>buf[p])buf[p]=sun.str;}}}
 // casca convexa (cadeia monótona), para a sombra de um volume varrido pela direção do sol
 function hull(P){P=P.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),lo=[],up=[];
  for(const p of P){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p);}
  for(let i=P.length-1;i>=0;i--){const p=P[i];while(up.length>=2&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p);}
  return lo.slice(0,-1).concat(up.slice(0,-1));}
 return {at,shaft,hull};
})();
