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
