/* Quarto e escritório do fundador: pixel art 2D, vista de cima em 3/4 (0.86).
   Mesma API de antes: width, height, render, actors, hit, project, headphones, spots.
   A renderização só lê o estado do jogo; nunca altera regras nem a partida. */
const PilotWorld=(()=>{
 const width=760,height=520;
 const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
 const mix=(a,b,t)=>'#'+rgb(a).map((v,i)=>Math.round(v+(rgb(b)[i]-v)*t).toString(16).padStart(2,'0')).join('');
 const lit=(c,t)=>mix(c,'#fff4dc',t),dk=(c,t)=>mix(c,'#1d1530',t);
 const hexOk=c=>typeof c==='string'&&/^#[0-9a-f]{6}$/i.test(c);
 const FONT='800 11px "Nunito Sans","Segoe UI",system-ui,sans-serif';
 function path(c,pts){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();}
 function grad(c,kind,args,stops,fallback){const g=kind==='r'?c.createRadialGradient&&c.createRadialGradient(...args):c.createLinearGradient&&c.createLinearGradient(...args);if(!g||!g.addColorStop)return fallback;stops.forEach(([o,col])=>g.addColorStop(o,col));return g;}
 function circle(c,x,y,r,fill,stroke,lw=1){c.beginPath();c.arc(x,y,r,0,Math.PI*2);if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke();}}
 function ellipse(c,x,y,rx,ry,fill,stroke,lw=1){c.beginPath();c.ellipse?c.ellipse(x,y,rx,ry,0,0,Math.PI*2):c.arc(x,y,rx,0,Math.PI*2);if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke();}}
 function rrect(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
 function stroke(c,pts,col,lw,cap='round'){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.strokeStyle=col;c.lineWidth=lw;c.lineCap=cap;c.lineJoin='round';c.stroke();}
 function curve(c,a,q,b,col,lw){c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo(q[0],q[1],b[0],b[1]);c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.stroke();}
 const SEATS=[{x:1.7,y:5.15},{x:3.8,y:5.15}];
 /* ---------- pixel art 2D (0.86): vista de cima em 3/4 ----------
    A sala tem 8×8 tiles de 16 pixels de arte e a parede do fundo aparece acima da linha y=0.
    A arte é desenhada numa tela de 254×174 e ampliada 3× sem suavizar; P devolve coordenadas do canvas (760×520),
    então pontos clicáveis, marcadores e balões continuam usando a mesma projeção do desenho. */
 const AX=63,AY=46,K=3,AW=254,AH=174;
 const A=(x,y,z=0)=>[AX+x*16,AY+y*16-z*12];
 // 2.03 · no quarto low poly a posição na tela vem da câmera 3D
 let L3=false,SALA3='';const P3C={};
 const P=(x,y,z=0)=>{if(L3)return P3C[x+','+y+','+z]??=globalThis.LowPoly.projeta(x,y,z,760,520);const a=A(x,y,z);return [a[0]*K,a[1]*K];};
 // 1.77 · luz por material (etapa 6): sem filtro de cor sobre tudo; cada pixel desce ou sobe dentro da própria família
 const LUZ=(()=>{const T=[[154,215,255,0],[65,173,251,0],[22,118,185,0],[195,214,90,1],[136,165,27,1],[82,107,13,1],[242,238,131,2],[223,220,33,2],[167,165,26,2],[255,212,119,3],[244,171,45,3],[200,117,22,3],[244,154,112,4],[221,93,45,4],[159,60,32,4],[255,245,223,5],[243,227,189,5],[210,185,140,5],[181,138,97,6],[126,85,54,6],[75,48,32,6],[131,196,214,7],[57,131,163,7],[32,86,111,7],[132,145,122,8],[63,76,58,8],[38,48,39,8],[215,199,154,9],[172,153,101,9],[117,97,61,9],[70,81,111,10],[37,45,73,10],[21,27,48,10],[242,154,145,11],[214,83,79,11],[145,55,53,11],[201,172,221,12],[152,118,183,12],[96,69,111,12],[213,217,216,13],[146,156,157,13],[80,92,96,13],[245,217,154,14],[201,155,75,14],[128,92,45,14],[245,193,196,15],[217,133,150,15],[147,78,101,15],[165,230,181,16],[72,184,117,16],[38,115,71,16],[196,174,255,17],[137,105,219,17],[81,58,155,17],[246,217,189,18],[232,185,145,18],[188,134,98,18],[223,167,126,19],[187,128,90,19],[134,83,55,19],[169,111,80,20],[117,70,48,20],[73,45,37,20]],FAM=[[[154,215,255],[65,173,251],[22,118,185]],[[195,214,90],[136,165,27],[82,107,13]],[[242,238,131],[223,220,33],[167,165,26]],[[255,212,119],[244,171,45],[200,117,22]],[[244,154,112],[221,93,45],[159,60,32]],[[255,245,223],[243,227,189],[210,185,140]],[[181,138,97],[126,85,54],[75,48,32]],[[131,196,214],[57,131,163],[32,86,111]],[[132,145,122],[63,76,58],[38,48,39]],[[215,199,154],[172,153,101],[117,97,61]],[[70,81,111],[37,45,73],[21,27,48]],[[242,154,145],[214,83,79],[145,55,53]],[[201,172,221],[152,118,183],[96,69,111]],[[213,217,216],[146,156,157],[80,92,96]],[[245,217,154],[201,155,75],[128,92,45]],[[245,193,196],[217,133,150],[147,78,101]],[[165,230,181],[72,184,117],[38,115,71]],[[196,174,255],[137,105,219],[81,58,155]],[[246,217,189],[232,185,145],[188,134,98]],[[223,167,126],[187,128,90],[134,83,55]],[[169,111,80],[117,70,48],[73,45,37]]],NO2=[37,45,73],NO3=[21,27,48],SOL1=[255,212,119],CEU1=[154,215,255],near=new Map();
  function fam(r,g,b){const k=r<<16|g<<8|b;let v=near.get(k);if(v!==undefined)return v;let bd=1e9,bi=0;for(let i=0;i<T.length;i++){const t=T[i],d=(t[0]-r)**2+(t[1]-g)**2+(t[2]-b)**2;if(d<bd){bd=d;bi=i;}}v=T[bi][3];near.set(k,v);return v;}
  const mx=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
  function tone(r,g,b,n,w,ring,cool,raw){let c=[r,g,b];const F=FAM[fam(r,g,b)],nn=ring&&!cool&&!raw?n*(1-ring/3):n;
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
  return {pass,ring,tone};})();
 const mk=(w,h)=>{const k=document.createElement('canvas');k.width=w;k.height=h;const x=k.getContext('2d',{willReadFrequently:true});x.imageSmoothingEnabled=false;return [k,x];};
 function F(g,x,y,w,h,col){if(!(w>0&&h>0))return;const x0=Math.round(x),y0=Math.round(y),x1=Math.round(x+w),y1=Math.round(y+h);if(x1<=x0||y1<=y0)return;g.fillStyle=col;g.fillRect(x0,y0,x1-x0,y1-y0);}
 function O(g,cx,cy,rx,ry,col){g.fillStyle=col;cx=Math.round(cx);cy=Math.round(cy);rx=Math.max(1,Math.round(rx));ry=Math.max(1,Math.round(ry));for(let dy=-ry;dy<=ry;dy++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(dy/(ry+.5))**2)));g.fillRect(cx-w,cy+dy,w*2+1,1);}}
 // 1.76 · contorno pelo material: a borda usa o tom escuro da família da cor vizinha (pele e cabelo: madeira escuro)
 const EDGE=[[154,215,255,"#1676B9"],[65,173,251,"#1676B9"],[22,118,185,"#164975"],[195,214,90,"#526B0D"],[136,165,27,"#526B0D"],[82,107,13,"#34431F"],[242,238,131,"#A7A51A"],[223,220,33,"#A7A51A"],[167,165,26,"#5E6025"],[255,212,119,"#C87516"],[244,171,45,"#C87516"],[200,117,22,"#6F4823"],[244,154,112,"#9F3C20"],[221,93,45,"#9F3C20"],[159,60,32,"#5A2C28"],[255,245,223,"#D2B98C"],[243,227,189,"#D2B98C"],[210,185,140,"#746A5E"],[181,138,97,"#4B3020"],[126,85,54,"#4B3020"],[75,48,32,"#302628"],[131,196,214,"#20566F"],[57,131,163,"#20566F"],[32,86,111,"#1B3950"],[132,145,122,"#263027"],[63,76,58,"#263027"],[38,48,39,"#1E262C"],[215,199,154,"#75613D"],[172,153,101,"#75613D"],[117,97,61,"#453E37"],[70,81,111,"#151B30"],[37,45,73,"#151B30"],[21,27,48,"#151B30"],[242,154,145,"#913735"],[214,83,79,"#913735"],[145,55,53,"#532933"],[201,172,221,"#60456F"],[152,118,183,"#60456F"],[96,69,111,"#3B3050"],[213,217,216,"#505C60"],[146,156,157,"#505C60"],[80,92,96,"#333C48"],[245,217,154,"#805C2D"],[201,155,75,"#805C2D"],[128,92,45,"#4B3C2F"],[245,193,196,"#934E65"],[217,133,150,"#934E65"],[147,78,101,"#54354B"],[165,230,181,"#267347"],[72,184,117,"#267347"],[38,115,71,"#1E473C"],[196,174,255,"#513A9B"],[137,105,219,"#513A9B"],[81,58,155,"#332B66"],[246,217,189,"#4B3020"],[232,185,145,"#4B3020"],[188,134,98,"#4B3020"],[223,167,126,"#4B3020"],[187,128,90,"#4B3020"],[134,83,55,"#4B3020"],[169,111,80,"#4B3020"],[117,70,48,"#4B3020"],[73,45,37,"#4B3020"]],EDGEC=new Map();
 function edgeOf(r,g,b){const key=r<<16|g<<8|b;let e=EDGEC.get(key);if(e)return e;let best=EDGE[0],bd=1e9;for(const t of EDGE){const d=(t[0]-r)**2+(t[1]-g)**2+(t[2]-b)**2;if(d<bd){bd=d;best=t;}}e=rgb(best[3]);EDGEC.set(key,e);return e;}
 function outl(k,col){const x=k.getContext('2d'),w=k.width,h=k.height,d=x.getImageData(0,0,w,h),a=d.data,s=new Uint8Array(w*h),q=col?rgb(col):null;
  for(let i=0;i<w*h;i++)s[i]=a[i*4+3]>140?1:0;
  for(let y=0;y<h;y++)for(let xx=0;xx<w;xx++){const i=y*w+xx;if(s[i])continue;{const j=xx>0&&s[i-1]?i-1:xx<w-1&&s[i+1]?i+1:y>0&&s[i-w]?i-w:y<h-1&&s[i+w]?i+w:-1;if(j>=0){const e=q||edgeOf(a[j*4],a[j*4+1],a[j*4+2]);a[i*4]=e[0];a[i*4+1]=e[1];a[i*4+2]=e[2];a[i*4+3]=255;}}}
  x.putImageData(d,0,0);}
 // caixa em 3/4: tampo e frente, com bordas
 // 1.74 · rampa por material: [tampo, contorno]. Cor fora da tabela segue o jeito antigo até a etapa da luz.
 const RAMP={'#996F4B':['#B58A61','#4B3020'],'#7E5536':['#996F4B','#4B3020'],'#AC9965':['#D7C79A','#75613D'],'#3983A3':['#83C4D6','#20566F'],'#FFF5DF':['#FFF5DF','#D2B98C'],'#F5C1C4':['#F5C1C4','#D98596'],'#FFD477':['#FFD477','#C87516'],'#D5D9D8':['#D5D9D8','#505C60'],'#DD5D2D':['#F49A70','#9F3C20'],'#F4AB2D':['#FFD477','#C87516'],'#1676B9':['#41ADFB','#20566F']};
 function B(g,x,y,z,w,d,h,col,o={}){const R=RAMP[String(col).toUpperCase()],[x0,top]=A(x,y,z+h),x1=x0+w*16,mid=A(x,y+d,z+h)[1],bot=A(x,y+d,z)[1],tp=o.top||(R?R[0]:lit(col,.18)),fr=o.front||col;
  F(g,x0,top,x1-x0,mid-top,tp);F(g,x0,mid,x1-x0,bot-mid,fr);
  if(o.edge!==false&&R){const e=R[1];F(g,x0,bot-1,x1-x0,1,e);F(g,x0,top,1,bot-top,e);F(g,x1-1,top,1,bot-top,e);F(g,x0,top,x1-x0,1,e);}
  else if(o.edge!==false){F(g,x0,mid,x1-x0,1,lit(tp,.28));F(g,x0,bot-1,x1-x0,1,dk(fr,.32));F(g,x0,top,1,bot-top,dk(col,.3));F(g,x1-1,top,1,bot-top,dk(col,.36));F(g,x0,top,x1-x0,1,dk(tp,.25));}
  return {x0,x1,top,mid,bot};}
 const MEMO={};
 function memo(key,w,h,paint,line){let m=MEMO[key];if(m)return m;const [k,x]=mk(w+2,h+2);x.translate(1,1);paint(x);if(line!==false)outl(k,line||null);return (MEMO[key]=k);}
 /* ---------- gente (16×24, 4 direções, 3 quadros) ---------- */
 function paintChar(x2,k,dir,f){const P2=(x,y,w,h,col)=>F(x2,x+1,y+1,w,h,col);
  const skin=k.skin,skD=dk(skin,.2),hair=k.hair,hairL=lit(hair,.25),shirt=k.shirt,shD=dk(shirt,.2),pants=k.pants||'#46516F',shoes='#252D49',st=k.style||'short',eye='#4B3020',blush=mix(skin,'#EE8B5F',.4);
  if(dir!=='left'){const L2=f===1?1:0,R3=f===2?1:0,up=dir==='up';
   P2(5,17,7,2,pants);P2(5,18,3,4-L2,pants);P2(9,18,3,4-R3,pants);P2(5,22-L2,3,2,shoes);P2(9,22-R3,3,2,shoes);
   const a=f===1?1:f===2?-1:0;P2(2,11+(a>0?1:0),2,5,up?shD:shirt);P2(2,16+(a>0?1:0),2,2,skin);P2(13,11+(a<0?1:0),2,5,shD);P2(13,16+(a<0?1:0),2,2,skin);
   P2(4,11,9,7,shirt);P2(11,11,2,7,shD);P2(4,17,9,1,shD);if(up)P2(5,9,7,3,dk(shirt,.12));else P2(7,10,3,1,skD);
   P2(5,2,7,1,skin);P2(4,3,9,7,skin);P2(5,10,7,1,skD);P2(3,6,1,2,skin);P2(13,6,1,2,skin);
   if(!up){P2(6,6,1,2,eye);P2(10,6,1,2,eye);P2(5,8,1,1,blush);P2(11,8,1,1,blush);P2(8,9,1,1,dk(skin,.45));}
   P2(5,1,7,1,hair);P2(4,2,9,up?7:3,hair);P2(3,3,1,up?4:3,hair);P2(13,3,1,up?4:3,hair);if(!up){P2(4,5,2,1,hair);P2(10,5,2,1,hair);}P2(6,2,3,1,hairL);return;}
  if(f===0){P2(6,17,5,5,pants);P2(5,22,6,2,shoes);}else{const fw=f===1;P2(6,17,5,2,pants);P2(fw?4:8,18,3,4,pants);P2(fw?8:5,18,3,3,dk(pants,.15));P2(fw?3:8,22,4,2,shoes);P2(fw?8:4,21,4,2,dk(shoes,.2));}
  P2(5,11,7,7,shirt);P2(10,11,2,7,shD);P2(5,17,7,1,shD);P2(9,9,3,3,dk(shirt,.12));const sw=f===1?-1:f===2?1:0;P2(7+sw,12,2,5,shD);P2(7+sw,17,2,2,skin);
  P2(5,2,7,1,skin);P2(4,3,8,7,skin);P2(5,10,6,1,skD);P2(3,7,1,1,skin);P2(5,6,1,2,eye);P2(5,8,1,1,blush);P2(4,9,1,1,dk(skin,.45));P2(9,6,1,2,skD);
  P2(5,1,7,1,hair);P2(4,2,8,3,hair);P2(9,2,3,7,hair);P2(12,3,1,4,hair);P2(4,5,1,1,hair);P2(6,2,3,1,hairL);}
 // o fundador usa o fone de ouvido laranja
 function phones(x2,dir){const P2=(x,y,w,h,col)=>F(x2,x+1,y+1,w,h,col);
  if(dir==='left'){P2(6,0,5,1,'#4B3020');P2(8,5,3,4,'#F4AB2D');P2(8,5,3,1,'#F3E3BD');return;}if(dir==='right'){P2(6,0,5,1,'#4B3020');P2(6,5,3,4,'#F4AB2D');P2(6,5,3,1,'#F3E3BD');return;}
  P2(4,0,9,1,'#4B3020');P2(2,5,2,4,'#F4AB2D');P2(13,5,2,4,'#F4AB2D');P2(2,5,2,1,'#F3E3BD');P2(13,5,2,1,'#F3E3BD');}
 function charSprite(k,dir,f,ph){const key='ch'+[k.shirt,k.hair,k.skin,k.pants].join('|')+dir+f+(ph?'p':'');if(MEMO[key])return MEMO[key];
  if(dir==='right'){const src=charSprite(k,'left',f,false),[c2,x2]=mk(18,26);x2.translate(18,0);x2.scale(-1,1);x2.drawImage(src,0,0);x2.setTransform(1,0,0,1,0,0);if(ph){phones(x2,'right');outl(c2,null);}return (MEMO[key]=c2);}
  const [c2,x2]=mk(18,26);paintChar(x2,k,dir,f);if(ph)phones(x2,dir);outl(c2,null);return (MEMO[key]=c2);}
 function person(g,k,x,y,dir,f,ph,lift=0){const [sx,sy]=A(x,y);O(g,sx,sy-1,6,2,'rgba(32,22,44,.3)');g.drawImage(charSprite(k,dir,f,ph),Math.round(sx)-9,Math.round(sy)-25-lift);}
 function chairBack(g,x,y,col){const [sx,sy]=A(x,y);F(g,sx-7,sy-12,14,9,col);F(g,sx-7,sy-12,14,1,lit(col,.25));F(g,sx-7,sy-4,14,1,dk(col,.35));F(g,sx-1,sy-3,2,3,'#505C60');O(g,sx,sy+1,6,2,'#252D49');}

 /* ---------- cena fixa ---------- */
 function floorWood(g){for(let j=0;j<32;j++){const y=AY+j*4;let x=0;let n=0;while(x<128){const len=Math.min(128-x,24+((j*7+n*13)%5)*6);const tone=((j*3+n)%3)===1?'#8C6241':'#7E5536';F(g,AX+x,y,len,3,tone);F(g,AX+x,y+3,len,1,'#4B3020');F(g,AX+x+len-1,y,1,3,'#4B3020');x+=len;n++;}}}
 function floorTiles(g){for(let i=0;i<8;i++)for(let j=0;j<8;j++){const x=AX+i*16,y=AY+j*16;F(g,x,y,16,16,(i+j)%2?'#929C9D':'#828C8E');F(g,x,y,16,1,'#929C9D');F(g,x,y,1,16,'#929C9D');F(g,x+15,y,1,16,'#717C7F');F(g,x,y+15,16,1,'#717C7F');}}
 function shell(g,wall,wains,cap,office){
  // base da sala e paredes laterais finas
  F(g,AX-6,AY+128,140,8,dk(cap,.2));F(g,AX-6,AY+128,140,2,lit(cap,.15));
  F(g,AX,AY-40,128,40,wall);for(let x=4;x<128;x+=8)for(let y=AY-36;y<AY-16;y+=7)F(g,AX+x+((y>>1)&4),y,1,1,dk(wall,.07));
  if(wains){F(g,AX,AY-15,128,15,wains);for(let x=4;x<128;x+=8)F(g,AX+x,AY-13,1,11,dk(wains,.2));F(g,AX,AY-16,128,2,lit(wains,.3));}
  F(g,AX,AY-3,128,3,office?'#929C9D':'#3F4C3A');F(g,AX,AY-43,128,3,cap);
  F(g,AX-6,AY-43,6,179,cap);F(g,AX+128,AY-43,6,179,dk(cap,.15));F(g,AX-6,AY-43,6,2,lit(cap,.25));F(g,AX+128,AY-43,6,2,lit(cap,.25));
  F(g,AX,AY,128,3,'rgba(21,27,48,.25)');F(g,AX,AY,3,128,'rgba(21,27,48,.2)');}
 function windowWall(g,x0,x1,dusk){const a=AX+x0*16,b=AX+x1*16,top=AY-36,h=22;F(g,a-2,top-2,b-a+4,h+4,dusk?'#F3E3BD':'#505C60');
  for(let i=0;i<h;i++)F(g,a,top+i,b-a,1,dusk?mix(i<h*.55?'#3E4866':'#DD5D2D',i<h*.55?'#DD5D2D':'#F4AB2D',(i%(h*.55))/(h*.55)):mix('#83C4D6','#F3E3BD',i/h));
  for(let x=a;x<b;){const w=4+((x*7)%6),hh=4+((x*13)%9);F(g,x,top+h-hh,Math.min(w,b-x),hh,dusk?'#252D49':'#929C9D');for(let k=0;k<3;k++){const wx=x+1+((x+k*5)%Math.max(1,w-2)),wy=top+h-hh+2+k*3;if(wy<top+h-1&&((x+k)%3))F(g,wx,wy,1,1,dusk?'#FFD477':'#D5D9D8');}x+=w+1;}
  if(dusk)O(g,b-7,top+5,2,2,'#FFF5DF');F(g,(a+b)/2-1,top,2,h,dusk?'#F3E3BD':'#505C60');F(g,a,top+h/2-1,b-a,1,dusk?'#F3E3BD':'#505C60');F(g,a-3,top+h+1,b-a+6,2,dusk?'#D2B98C':'#D5D9D8');
  if(!dusk){F(g,a+2,top+2,6,1,'#FFF5DF');F(g,a+2,top+3,1,5,'#FFF5DF');}}
 function plantPot(g,x,y,big,pot){const [sx,sy]=A(x,y),s=big?1.2:1;F(g,sx-5*s,sy-9*s,10*s,9*s,pot);F(g,sx-6*s,sy-10*s,12*s,2,lit(pot,.2));F(g,sx+2*s,sy-8*s,2,8*s,dk(pot,.18));
  for(const [dx,dy,c] of [[-6,-16,'#526B0D'],[5,-17,'#88A51B'],[-2,-22,'#C3D65A'],[3,-26,'#88A51B'],[-5,-28,'#526B0D'],[0,-31,'#C3D65A']]){const lx=sx+dx*s,ly=sy+dy*s;F(g,lx-2,ly-4,4,9,c);F(g,lx-1,ly-5,2,1,c);F(g,lx,ly-4,1,4,lit(c,.3));}}
 function bedroom(g){floorWood(g);shell(g,'#D2B98C','#84917A','#252D49',false);windowWall(g,.7,2.6,true);
  for(const x of [AX+.7*16-8,AX+2.6*16+1]){F(g,x,AY-40,7,32,'#DD5D2D');for(let k=1;k<7;k+=2)F(g,x+k,AY-40,1,32,'#9F3C20');}F(g,AX+.7*16-10,AY-41,2.6*16-.7*16+20,2,'#4B3020');
  // relógio e mural de clientes de cortiça
  {const cx=Math.round(AX+4.775*16),cy=AY-36;O(g,cx,cy,4,4,'#7E5536');O(g,cx,cy,3,3,'#FFF5DF');}
  {const cork=(a,b,top,h)=>{F(g,a,top,b-a,h,'#7E5536');F(g,a+1,top+1,b-a-2,h-2,'#B58A61');for(let i=0;i<(b-a)*h/9;i++)F(g,a+2+(i*7)%(b-a-4),top+2+(i*5)%(h-4),1,1,'#996F4B');},pin=(x,y,c)=>{F(g,x,y,2,2,c||'#DD5D2D');F(g,x,y,1,1,'#F49A70');};
   // mural da criação de produto, quase do tamanho da mesa: ficha da persona, planta azul, post-its e a ficha do produto
   {const a=Math.round(AX+3.3*16),b=Math.round(AX+6.25*16),top=AY-31;cork(a,b,top,20);
    F(g,a+3,top+3,9,12,'#FFF5DF');F(g,a+3,top+3,9,2,'#3983A3');F(g,a+5,top+6,3,3,'#E8B991');F(g,a+5,top+6,3,1,'#7E5536');F(g,a+9,top+7,2,1,'#AC9965');F(g,a+5,top+10,6,1,'#AC9965');F(g,a+5,top+12,5,1,'#AC9965');pin(a+7,top+2);
    F(g,a+14,top+2,15,13,'#1676B9');for(let i=0;i<5;i++)F(g,a+14+i*3,top+2,1,13,'#41ADFB');for(let i=0;i<4;i++)F(g,a+14,top+2+i*4,15,1,'#41ADFB');F(g,a+18,top+6,5,4,'#9AD7FF');F(g,a+23,top+9,3,2,'#9AD7FF');pin(a+21,top+1,'#88A51B');
    [['#F5C1C4',31,3],['#9AD7FF',37,4],['#FFD477',31,10]].forEach(([c,dx,dy])=>{F(g,a+dx,top+dy,5,5,c);F(g,a+dx+1,top+dy+2,3,1,'#151B3033');});
    F(g,b-10,top+3,8,13,'#FFF5DF');F(g,b-8,top+5,4,1,'#252D49');F(g,b-7,top+8,2,1,'#8969DB');F(g,b-8,top+9,4,1,'#8969DB');F(g,b-7,top+10,2,1,'#8969DB');F(g,b-8,top+13,4,1,'#AC9965');pin(b-6,top+2,'#1676B9');}
   }
  // prateleira de livros sobre o criado-mudo
  F(g,AX+2,AY-20,22,2,'#7E5536');[['#1676B9',3,7],['#DD5D2D',6,6],['#F4AB2D',9,8],['#88A51B',12,5]].forEach(([c,x,h])=>F(g,AX+x,AY-20-h,3,h,c));
  // tapete listrado
  {const [x0,y0]=A(2.4,3),[x1,y1]=A(6.4,6.3);F(g,x0,y0,x1-x0,y1-y0,'#60456F');F(g,x0+2,y0+2,x1-x0-4,y1-y0-4,'#934E65');F(g,x0+5,y0+5,x1-x0-10,y1-y0-10,'#60456F');for(let i=0;i<6;i++)F(g,x0+9+i*10,y0+7,5,y1-y0-14,i%2?'#F49A70':'#FFD477');for(let y=y0+1;y<y1-1;y+=2){F(g,x0-2,y,2,1,'#FFD477');F(g,x1,y,2,1,'#FFD477');}}
  plantPot(g,.45,.75,true,'#DD5D2D');
  // quadro branco de chão com rodinhas, no canto do fundo: é onde vai ficar a mecânica de marketing
  {const [bx0,bt]=A(6.45,.35,2.05),[bx1,bb]=A(7.92,.35,.78),yF=A(6.6,.5,0)[1],xL=bx0+1,xR=bx1-3;
   F(g,bx0-1,yF-1,bx1-bx0+3,2,'#4B3020');
   for(const x of [xL,xR]){F(g,x,bt+2,2,yF-bt-3,'#929C9D');F(g,x+1,bt+2,1,yF-bt-3,'#505C60');}
   F(g,xL-2,yF-3,6,2,'#505C60');F(g,xR-2,yF-3,6,2,'#505C60');
   for(const x of [xL-2,xL+2,xR-2,xR+2]){F(g,x,yF-1,2,2,'#252D49');F(g,x,yF-1,1,1,'#46516F');}
   F(g,bx0,bt,bx1-bx0,bb-bt,'#505C60');F(g,bx0+1,bt+1,bx1-bx0-2,bb-bt-2,'#D5D9D8');F(g,bx0+2,bt+2,bx1-bx0-4,bb-bt-5,'#FFF5DF');
   F(g,bx0+3,bt+3,7,1,'#252D49');F(g,bx0+3,bt+6,4,1,'#1676B9');F(g,bx0+3,bt+8,6,1,'#1676B9');
   F(g,bx1-9,bt+9,1,2,'#DD5D2D');F(g,bx1-8,bt+8,1,1,'#DD5D2D');F(g,bx1-7,bt+7,1,1,'#DD5D2D');F(g,bx1-6,bt+6,1,1,'#DD5D2D');F(g,bx1-5,bt+5,1,1,'#DD5D2D');F(g,bx1-6,bt+4,2,1,'#DD5D2D');F(g,bx1-4,bt+5,1,2,'#DD5D2D');
   F(g,bx0+1,bb-3,bx1-bx0-2,2,'#929C9D');F(g,bx0+1,bb-1,bx1-bx0-2,1,'#505C60');F(g,bx0+4,bb-4,3,1,'#1676B9');F(g,bx0+8,bb-4,3,1,'#DD5D2D');}
  // mesa com gaveteiro, teclado, caneca, caderno e luminária
  {const d=B(g,3.4,0,.72,3.1,1.35,.08,'#996F4B');B(g,5.55,.1,0,.85,1.2,.72,'#7E5536');for(const yy of [.42,.62])F(g,A(5.62,1.3,yy)[0],A(5.62,1.3,yy)[1],11,1,'#D2B98C');
   F(g,A(3.5,1.3)[0],A(3.5,1.3,.72)[1],2,9,'#7E5536');void d;
   {const [kx,ky]=A(3.98,.9,.84);F(g,kx,ky,26,5,'#151B30');F(g,kx+1,ky,24,4,'#252D49');for(let i=0;i<12;i++){F(g,kx+1+i*2,ky+1,1,1,'#D5D9D8');if(i>1&&i<10)F(g,kx+2+i*2,ky+2,1,1,'#929C9D');}F(g,kx+8,ky+3,10,1,'#D5D9D8');F(g,kx+29,ky+1,2,3,'#D5D9D8');F(g,kx+29,ky+1,2,1,'#929C9D');}
   B(g,3.72,.68,.8,.2,.2,.22,'#DD5D2D');{const [mx,my]=A(3.5,.12,.86);F(g,mx,my,13,7,'#252D49');F(g,mx+1,my+1,5,5,'#FFF5DF');F(g,mx+7,my+1,5,5,'#FFF5DF');F(g,mx+6,my,1,7,'#151B30');F(g,mx+10,my,1,7,'#151B30');F(g,mx+2,my+2,3,1,'#929C9D');F(g,mx+2,my+4,2,1,'#929C9D');F(g,mx+8,my+2,2,2,'#929C9D');}
   const [lx,ly]=A(6.1,.4,.8);O(g,lx,ly,3,1,'#252D49');F(g,lx,ly-14,1,14,'#252D49');F(g,lx-6,ly-15,7,1,'#252D49');for(let i=0;i<5;i++)F(g,lx-9-i,ly-15+i,6+i*2,1,i<4?'#F4AB2D':'#C87516');}

  // criado-mudo com o cofrinho das contas
  {B(g,.05,3.95,0,.62,.62,.6,'#996F4B');const [px,py]=A(.36,4.26,.6);O(g,px,py-4,5,3,'#F5C1C4');O(g,px+4,py-5,2,2,'#F5C1C4');F(g,px-2,py-8,3,1,'#D98596');F(g,px+5,py-5,1,1,'#4B3020');F(g,px-3,py-1,1,2,'#D98596');F(g,px+2,py-1,1,2,'#D98596');}
  // cama
  {B(g,0,4.75,0,.16,2.3,1.15,'#7E5536');B(g,.16,4.75,0,2.95,2.3,.3,'#996F4B');B(g,.2,4.82,.3,2.86,2.16,.24,'#FFF5DF');B(g,1.12,4.72,.3,2.04,2.36,.32,'#3983A3',{top:'#83C4D6'});
   B(g,1.12,4.72,.62,2.04,.25,.02,'#F3E3BD',{edge:false});for(let i=0;i<3;i++)F(g,A(1.5+i*.55,4.9,.64)[0],A(1.5,4.95,.64)[1],3,32,'#3983A3');
   B(g,.28,5.0,.54,.7,.85,.17,'#FFF5DF');B(g,.28,5.95,.54,.7,.85,.17,'#F5C1C4');B(g,2.62,4.76,.62,.4,2.28,.07,'#FFD477');B(g,2.9,4.75,0,.2,2.3,.55,'#7E5536');}
  // 1.63 · porta do quarto na parede lateral
  {const [x0,y0]=A(.1,2.25);F(g,x0,y0,10,12,'#3F4C3A');F(g,x0+1,y0+1,8,10,'#84917A');F(g,AX-6,y0-4,6,18,'#7E5536');F(g,AX-6,y0-4,6,1,'#B58A61');F(g,AX-5,y0-3,4,16,'#996F4B');F(g,AX-3,y0+5,2,2,'#C99B4B');}
  // chinelos e livros no chão
  F(g,A(1.55,7.3)[0],A(1.55,7.3)[1],3,5,'#FFD477');F(g,A(1.82,7.35)[0],A(1.82,7.35)[1],3,5,'#FFD477');
  // TV fina de lado num rack baixo, encostada na parede da direita na altura da cama, com a tela virada para a cama; puff na frente (só cenário)
  {const r=B(g,7.3,5.55,0,.7,1.25,.3,'#7E5536',{top:'#996F4B'});
   B(g,7.66,6.05,.3,.18,.3,.1,'#151B30');const tv=B(g,7.64,5.63,.4,.2,1.1,.72,'#252D49',{top:'#46516F'});F(g,tv.x0,tv.top,1,tv.bot-tv.top,'#41ADFB');
   const c=B(g,7.34,6.37,.3,.24,.3,.1,'#D5D9D8',{top:'#FFF5DF'});F(g,c.x0+1,c.bot-1,1,1,'#41ADFB');
   const [px,py]=A(6.75,6.15,.32);F(g,px-6,py+4,13,1,'#4B3020');O(g,px,py+2,6,3,'#60456F');O(g,px,py,6,3,'#9876B7');O(g,px-1,py-1,3,1,'#C9ACDD');F(g,px,py-3,1,1,'#60456F');F(g,px-1,py,4,1,'#252D49');F(g,px+2,py-1,1,1,'#DD5D2D');
   F(g,px+3,py+1,1,1,'#151B30');F(g,px+4,py+2,c.x0-px-4,1,'#151B30');F(g,c.x0,c.bot-1,1,py+3-c.bot,'#151B30');}
  B(g,2.3,.35,0,.36,.27,.07,'#1676B9');B(g,2.32,.37,.07,.31,.24,.06,'#F4AB2D');/* 1.60 · impressora no quarto, num gaveteiro baixo ao lado da mesa */{B(g,2.82,.05,0,.52,.58,.42,'#996F4B');F(g,A(2.86,.63,.3)[0],A(2.86,.63,.3)[1],6,1,'#D2B98C');B(g,2.86,.1,.42,.44,.44,.16,'#D5D9D8',{top:'#929C9D'});B(g,2.93,.13,.58,.3,.22,.02,'#FFF5DF',{edge:false});const [px,py]=A(3.2,.54,.5);F(g,px,py,2,1,'#48B875');F(g,A(2.9,.54,.47)[0],A(2.9,.54,.47)[1],6,1,'#252D49');}}
 function office(g){floorTiles(g);shell(g,'#FFF5DF',null,'#252D49',true);
  {const [x0,y0]=A(2.6,2.7),[x1,y1]=A(6.4,6.4);F(g,x0,y0,x1-x0,y1-y0,'#616C6F');F(g,x0+2,y0+2,x1-x0-4,y1-y0-4,'#717C7F');F(g,x0+5,y0+5,x1-x0-10,1,'#828C8E');}
  windowWall(g,.35,2.35,false);
  // quadro de desempenho, mural de clientes e TV da Nexus
  {const a=AX+2.6*16,top=AY-38;F(g,a,top,22,18,'#929C9D');F(g,a+1,top+1,20,15,'#FFF5DF');[[4,'#2C92DA'],[6,'#2C92DA'],[5,'#2C92DA'],[8,'#2C92DA'],[10,'#7B9718']].forEach(([h,c],i)=>F(g,a+3+i*3,top+14-h,2,h,c));for(let i=0;i<4;i++)F(g,a+3+i*4,top+9-i*2,4,1,'#F49A70');F(g,a+15,top+3,4,4,'#FFD477');}
  {const a=AX+4.15*16,top=AY-38;F(g,a,top,24,16,'#8C6241');F(g,a+1,top+1,22,14,'#C2B080');[[2,'#EEB2B9'],[8,'#9AD7FF'],[14,'#DFDC21']].forEach(([dx,c],i)=>{F(g,a+dx,top+3+(i%2)*2,6,7,'#FFF5DF');F(g,a+dx+1,top+4+(i%2)*2,4,4,c);F(g,a+dx+2,top+5+(i%2)*2,2,2,'#D7C79A');F(g,a+dx+2,top+3+(i%2)*2,1,1,'#E36C3E');});}
  {const a=AX+5.75*16,top=AY-37;F(g,a,top,18,13,'#151B30');F(g,a+1,top+1,16,11,'#FFF5DF');F(g,a+1,top+1,16,2,'#8A6AA5');for(let i=0;i<3;i++){F(g,a+2,top+4+i*3,2,2,['#EEB2B9','#9AD7FF','#DFDC21'][i]);F(g,a+5,top+4+i*3,10-i*2,1,'#D5D9D8');}}
  plantPot(g,.5,.85,true,'#F3E3BD');plantPot(g,7.6,3.0,false,'#F3E3BD');
  // cofre
  {const d=B(g,.08,1.2,0,.62,.62,.58,'#505C60');O(g,(d.x0+d.x1)/2,(d.mid+d.bot)/2,3,3,'#D7C79A');O(g,(d.x0+d.x1)/2,(d.mid+d.bot)/2,1,1,'#8C6241');F(g,d.x0+2,d.mid+2,1,d.bot-d.mid-4,'#D5D9D8');}
  // mesa do fundador
  {B(g,3.4,0,.72,3.1,1.35,.07,'#FFF5DF');F(g,A(3.48,1.3)[0],A(3.48,1.3,.72)[1],2,9,'#717C7F');B(g,5.55,.08,0,.85,1.2,.72,'#F3E3BD');for(const yy of [.25,.52])F(g,A(5.62,1.28,yy)[0],A(5.62,1.28,yy)[1],11,1,'#929C9D');
   B(g,4.42,.82,.79,1,.28,.04,'#F3E3BD',{edge:false});for(let i=0;i<5;i++)F(g,A(4.46+i*.18,.86,.83)[0],A(4.46,.86,.83)[1],2,2,'#C4CAC9');
   B(g,3.72,.68,.79,.2,.2,.2,'#8A6AA5');B(g,3.6,.15,.79,.6,.45,.05,'#7B9718');F(g,A(3.62,.17,.84)[0],A(3.62,.17,.84)[1],8,5,'#FFF5DF');B(g,6.0,.25,.79,.24,.24,.18,'#F3E3BD');F(g,A(6.06,.3,.97)[0],A(6.06,.3,.97)[1]-4,3,4,'#88A51B');}
  // estante branca de produtos, bebedouro e palete
  B(g,6.75,0,0,1.2,.55,1.95,'#F3E3BD',{top:'#FFF5DF'});
  {const d=B(g,.12,7.3,0,.42,.42,.9,'#FFF5DF');B(g,.18,7.36,.9,.3,.3,.42,'#9AD7FF',{top:'#9AD7FF'});F(g,d.x0+2,d.mid+3,3,2,'#717C7F');}
  B(g,6.12,4.08,0,1.66,1.78,.1,'#AC9965');
  // capacho e porta na parede lateral
  {const [x0,y0]=A(.1,6.4);F(g,x0,y0,11,13,'#8A6AA5');F(g,x0+1,y0+1,9,11,'#9876B7');F(g,AX-6,y0-2,6,17,'#A77D56');F(g,AX-6,y0-2,6,1,'#AC9965');F(g,AX-3,y0+6,2,2,'#D7C79A');}}
 function deskModern(g,cx,cy,k,col){const x0=cx-.8,y0=cy-1.55;B(g,x0,y0,.72,1.6,.8,.06,col.top);for(const dx of [.05,1.5])F(g,A(x0+dx,y0+.75)[0],A(x0,y0+.8,.72)[1],2,9,col.leg);
  const [mx,my]=A(cx-.5,y0+.2,.78);F(g,mx,my-13,16,12,'#252D49');F(g,mx+7,my-1,2,2,'#252D49');F(g,mx+1,my-12,14,9,'#252D49');B(g,cx-.35,y0+.45,.78,.6,.2,.03,'#F3E3BD',{edge:false});
  if(k%2)B(g,x0+.08,y0+.5,.78,.18,.18,.2,'#F49A70');else{B(g,x0+.1,y0+.5,.78,.2,.2,.16,'#F3E3BD');F(g,A(x0+.14,y0+.55,.94)[0],A(x0,y0+.55,.94)[1]-4,3,4,'#88A51B');}}
 let cache=null;
 function staticLayer(isOffice){if(cache&&cache.office===isOffice)return cache.canvas;const [k,g]=mk(AW,AH);if(isOffice){office(g);deskModern(g,SEATS[0].x,SEATS[0].y,0,{top:'#FFF5DF',leg:'#717C7F'});deskModern(g,SEATS[1].x,SEATS[1].y,1,{top:'#FFF5DF',leg:'#717C7F'});}else bedroom(g);cache={canvas:k,office:isOffice};return k;}

 /* ---------- o que muda durante a partida ---------- */
 function screenPx(g,s,t,v){const [x0,y0]=s.office?A(4.05,.3,1.0):A(4.175,.6,1.0),w=s.office?24:20,h=s.office?15:13,sale=(v.saleFlash||0)>.7,phase=s.phase;
  F(g,x0-1,y0-h-2,w+2,h+3,'#252D49');F(g,x0+w/2-1,y0,3,3,'#252D49');F(g,x0+w/2-3,y0+2,7,1,'#252D49');
  const sx=x0,sy=y0-h-1;g.save();g.beginPath();g.rect(sx,sy,w,h);g.clip();F(g,sx,sy,w,h,sale?'#F3E3BD':'#252D49');F(g,sx,sy,w,2,'#46516F');F(g,sx+1,sy,5,1,'#F4AB2D');
  if(phase==='intro'){for(let i=0;i<4;i++)F(g,sx+3+i*5,sy+5,4,3,'#F4AB2D');F(g,sx+6,sy+10,12,1,'#83C4D6');}
  else if(phase==='customer'){F(g,sx+2,sy+3,8,11,'#FFF5DF');F(g,sx+2,sy+3,8,2,'#F29A91');F(g,sx+3,sy+6,2,2,'#D2B98C');F(g,sx+3,sy+9,6,1,'#D5D9D8');F(g,sx+3,sy+11,6,1,'#D5D9D8');F(g,sx+11,sy+3,8,11,'#FFF5DF');F(g,sx+11,sy+3,8,2,'#D2B98C');F(g,sx+12,sy+6,2,2,'#D2B98C');F(g,sx+12,sy+9,6,1,'#D5D9D8');F(g,sx+12,sy+11,6,1,'#D5D9D8');F(g,sx+20,sy+6,3,5,'#FFF5DF');F(g,sx+20,sy+6,3,1,'#8969DB');}
  else if(['batchPlanning','pricing','recampaignPlan'].includes(phase)){F(g,sx+2,sy+3,9,11,'#FFF5DF');F(g,sx+2,sy+3,9,2,'#F4AB2D');F(g,sx+4,sy+8,2,2,'#D2B98C');F(g,sx+6,sy+8,2,2,'#D2B98C');F(g,sx+5,sy+6,2,2,'#D2B98C');F(g,sx+12,sy+3,10,11,'#FFF5DF');F(g,sx+12,sy+3,10,2,'#1676B9');F(g,sx+14,sy+6,6,2,'#F4AB2D');F(g,sx+14,sy+10,6,2,'#41ADFB');}
  else if(['selling','launching','recap','sellingDone'].includes(phase)){F(g,sx+1,sy+2,w-2,h-2,'#FFF5DF');F(g,sx+1,sy+2,w-2,2,'#3983A3');F(g,sx+3,sy+5,6,6,'#F3E3BD');F(g,sx+4,sy+6,4,4,'#8969DB');F(g,sx+11,sy+5,7,2,'#C87516');F(g,sx+11,sy+8,9,1,'#D5D9D8');const k=Math.min(1,(s.sold||0)/60);[.3,.5,.4,.7].forEach((hh,i)=>{const bh=Math.max(1,Math.round((hh*(.5+k*.7)+(i===3?.1*Math.sin(t*3):0))*3));F(g,sx+11+i*3,sy+h-1-bh,2,bh,i===3?'#48B875':'#41ADFB');});}
  else if(RESEARCH.includes(phase)){for(let i=0;i<3;i++){F(g,sx+2,sy+3+i*4,2,2,['#F5C1C4','#9AD7FF','#A5E6B5'][i]);F(g,sx+5,sy+3+i*4,Math.round(5+12*((Math.sin(t*2+i)+1)/2)),2,'#41ADFB');}}
  else if(DESIGN.includes(phase)||s.job){for(let i=2;i<w;i+=3)F(g,sx+i,sy+2,1,h-2,'#46516F');F(g,sx+8,sy+4,8,2,'#83C4D6');F(g,sx+7,sy+5,2,6,'#83C4D6');F(g,sx+15,sy+5,2,6,'#83C4D6');}
  else{[.35,.52,.45,.7,.62,.82].forEach((hh,i)=>{const v2=Math.min(1,hh*(.6+Math.min(1,(s.sold||0)/60)*.6)+(i===5?.1*Math.sin(t*3):0)),bh=Math.max(1,Math.round(v2*10));F(g,sx+2+i*4,sy+h-1-bh,3,bh,i===5?'#48B875':'#41ADFB');});}
  if(s.job&&!RESEARCH.includes(s.phase)||s.crew){F(g,sx+w-8,sy+h-7,7,6,'#252D49');F(g,sx+w-6,sy+h-6,3,2,'#D2B98C');F(g,sx+w-7,sy+h-3,5,2,'#48B875');}g.restore();}
 function gadgetPx(g,x,y,kind){if(kind==='headphones'){F(g,x-3,y-4,7,1,'#252D49');F(g,x-4,y-3,1,2,'#252D49');F(g,x+4,y-3,1,2,'#252D49');F(g,x-5,y-1,3,4,'#F4AB2D');F(g,x+3,y-1,3,4,'#F4AB2D');}
  else if(kind==='keyboard'){F(g,x-5,y-1,11,4,'#D5D9D8');for(let i=0;i<4;i++)F(g,x-4+i*3,y,2,1,'#828C8E');F(g,x-3,y+2,6,1,'#828C8E');}
  else if(kind==='mouse'){O(g,x,y,2,3,'#D5D9D8');F(g,x,y-3,1,2,'#F4AB2D');}
  else{F(g,x-4,y-3,8,7,'#616C6F');O(g,x-2,y,1,1,'#C4CAC9');O(g,x+2,y,1,1,'#C4CAC9');}}
 function sideShelfPx(){}
 function shelfPx(g,s){const by=stockOf(s),kinds=Object.keys(by).filter(k=>by[k]>0);if(!s.office)return;const sy=0;const [x0]=A(6.75,sy),rows=[A(0,sy+.55,1.5)[1],A(0,sy+.55,.95)[1],A(0,sy+.55,.4)[1]];
  rows.forEach((ry,r)=>{F(g,x0+1,ry-1,17,1,(s.office?dk('#F3E3BD',.3):'#4B3020'));const kind=kinds[r];
   if(kind){const n=Math.min(3,Math.ceil(by[kind]/10));for(let i=0;i<n;i++)gadgetPx(g,x0+4+i*5,ry-4,kind);}
   else for(let i=0;i<4;i++)F(g,x0+2+i*4,ry-6+(i%2),3,6-(i%2),['#DD5D2D','#1676B9','#F4AB2D','#88A51B'][(i+r)%4]);});}
 function crate(g,x,y,z,w,d,h){const b=B(g,x,y,z,w,d,h,'#AC9965',{top:'#D7C79A'});const cx=(b.x0+b.x1)/2;F(g,cx-1,b.top,2,b.mid-b.top,'#D2B98C');F(g,cx-1,b.mid,2,(b.bot-b.mid)*.5,'#D2B98C');F(g,b.x1-6,b.mid+2,4,3,'#FFF5DF');}
 function crates(g,s){let n=Math.min(5,Math.ceil((s.stock||0)/25));if(s.crew){const r=Math.max(0,Math.min(1,(s.crew.elapsed||0)/(s.crew.duration||1)));n=Math.max(n,Math.ceil(r*4));}
  const spots=[[6.25,4.15,0,.85,.85,.52],[7.1,4.85,0,.65,.7,.36],[6.38,4.3,.52,.6,.6,.36],[6.3,5.15,0,.7,.6,.4],[7.15,4.95,.36,.5,.5,.28]];
  spots.slice(0,n).sort((a,b)=>(a[1]+a[3]+a[2])-(b[1]+b[3]+b[2])).forEach(p=>crate(g,...p));}
 function catPx(g,t){const [sx,sy]=A(2.3,5.55,.66),k=memo('cat'+(Math.floor(t*1.1)%2),20,14,x2=>{const f=Math.floor(t*1.1)%2,C='#505C60',L2='#717C7F';O(x2,11,9-f,7,3+f,C);F(x2,3,10,14,2,C);O(x2,5,8,3,3,C);F(x2,3,4,1,2,C);F(x2,6,4,1,2,C);F(x2,4,8,2,1,'#FFF5DF');F(x2,8,6-f,6,1,L2);});g.drawImage(k,Math.round(sx)-11,Math.round(sy)-13);}
 function garlandPx(g,t,lit2){for(let i=0;i<=64;i++){const tt=i/64,x=AX+2+tt*124,y=AY-41+Math.round(Math.sin(tt*Math.PI*3)**2*4);F(g,x,y,1,1,'#4B3020');if(i%5===2){const c=['#FFD477','#F49A70','#C3D65A','#9AD7FF'][(i/5|0)%4],on=lit2&&Math.sin(t*2.6-i*.37)>-.2;F(g,x-1,y+1,2,2,on?lit(c,.35):dk(c,.25));}}}
 let LOWW=null,DARKW=null;
 // 1.79 · luz por células no quarto (LightingSystem.Grid, lighting.js). O escritório segue com a luz da 1.77.
 const RG={sys:null,badgeT:0,shown:false};
 const CRATE_SPOTS=[[6.25,4.15,0,.85,.85,.52],[7.1,4.85,0,.65,.7,.36],[6.38,4.3,.52,.6,.6,.36],[6.3,5.15,0,.7,.6,.4],[7.15,4.95,.36,.5,.5,.28]];
 const BULBS=[];for(let i=0;i<=64;i++)if(i%5===2){const tt=i/64;BULBS.push([Math.round(AX+2+tt*124)-1,Math.round(AY-41+Math.round(Math.sin(tt*Math.PI*3)**2*4))+1]);}
 function boxR(R,x,y,z,w,d,h,block){const x0=AX+x*16,top=AY+y*16-(z+h)*12,bot=AY+(y+d)*16-z*12;R.rect(x0,top,w*16,bot-top,{block,cls:2});}
 function roomGrid(g,s,t,v,sk,wm,h){
  if(!RG.sys)RG.sys=LightingSystem.Grid.create(AW,AH);const L=RG.sys,office=!!s.office,cur=!office&&ROOM.cp>.5,night=sk.lit;
  let nCr=Math.min(5,Math.ceil((s.stock||0)/25));if(s.crew){const r=Math.max(0,Math.min(1,(s.crew.elapsed||0)/(s.crew.duration||1)));nCr=Math.max(nCr,Math.ceil(r*4));}
  const staff=office?Math.min(SEATS.length,(s.team?.staff||[]).length):0,[lx,ly]=A(6.1,.4,.8),[mx,my]=office?A(4.05,.3,1.0):A(4.175,.6,1.0),win=office?[.35,2.35]:[.7,2.6],wa=Math.round(AX+win[0]*16),wb=Math.round(AX+win[1]*16);
  // geometria: fora do cômodo é parede cheia (a luz não vaza); parede do fundo e chão abertos; móveis altos bloqueiam em parte
  L.geometry((office?'escritorio|'+staff:'quarto')+'|'+nCr+'|'+(cur?1:0),R=>{
   R.rect(0,0,AW,AH,{block:1,wall:true,cls:2});R.rect(AX,AY-40,128,40,{block:0,cls:1});R.rect(AX,AY,128,AH-AY,{block:0,cls:0});
   if(office)boxR(R,6.75,0,0,1.2,.55,1.95,.85);boxR(R,5.55,.1,0,.85,1.2,.72,.7);
   if(office){boxR(R,.08,1.2,0,.62,.62,.58,.6);boxR(R,.12,7.3,0,.42,.42,1.32,.6);}
   else{boxR(R,.05,3.95,0,.62,.62,.6,.6);boxR(R,0,4.75,0,.16,2.3,1.15,.8);boxR(R,7.3,5.55,0,.7,1.25,.3,.6);boxR(R,7.64,5.63,.4,.2,1.1,.72,.8);}
   CRATE_SPOTS.slice(0,nCr).forEach(p=>boxR(R,...p,.6));
   // sem luz: telas, cúpula acesa, vidro da janela e lâmpadas do varal mantêm a cor própria
   if(office)R.rect(mx-1,my-18,26,19,{unlit:true});else R.rect(mx-1,my-16,22,17,{unlit:true});if(!cur)R.rect(wa,AY-36,wb-wa,22,{unlit:true});
   if(office){R.rect(AX+5.75*16+1,AY-36,16,11,{unlit:true});for(let i=0;i<staff;i++){const [sx,sy]=A(SEATS[i].x-.5,SEATS[i].y-1.35,.78);R.rect(sx+2,sy-11,10,6,{unlit:true});}}
   else{for(let i=0;i<5;i++)R.rect(lx-9-i,ly-15+i,6+i*2,1,{unlit:true});}});
  const wp=Math.round(.55*night*20)/20,winLight={id:'janela',type:'janela',seeds:Array.from({length:Math.max(1,Math.floor((wb-wa-4)/2))},(_,i)=>[wa+2+i*2,AY-16]),r:52,power:wp,cool:true,on:!cur&&wp>0};
  L.lights=office?[{id:'tela',type:'tela',x:mx+12,y:my-7,r:44,power:.8,cool:true,on:true},winLight,
    ...Array.from({length:staff},(_,i)=>{const [sx,sy]=A(SEATS[i].x-.5,SEATS[i].y-1.35,.78);return {id:'tela'+i,type:'tela',x:sx+7,y:sy-8,r:30,power:.6,cool:true,on:true};})]
   :[{id:'luminaria',type:'luminária',x:lx-6,y:ly-9,r:84,power:1,on:true},{id:'tela',type:'tela',x:mx+12,y:my-7,r:40,power:.75,cool:true,on:true},winLight,
    {id:'tv',type:'tela',x:Math.round(AX+7.55*16),y:A(7.55,6.15,.75)[1],r:36,power:.6,cool:true,on:true}];
  // 1.80 · sol pela janela: faixa no chão que segue o ângulo do sol (0° esquerda, -90° alto, -180° direita); o cômodo fica um degrau abaixo de dia
  const sun=cur?null:LightingSystem.Sun.at(h,6,18.3);
  L.setSun((office?'e':'q')+(sun?Math.round(sun.deg)+':'+Math.round(sun.str*10):'-'),sun?1+Math.round(2*sun.warm):0,sun&&(buf=>LightingSystem.Sun.shaft(buf,AW,AH,{a:wa,b:wb,zb:14,zt:36,floorY:AY},sun,{x0:AX,x1:AX+128,y0:AY,y1:AH})));
  L.amb=Math.min(1-.62*night,1-.14*(sun?sun.str:0));
  if(!RG.shown&&night>.3){RG.shown=true;RG.badgeT=performance.now()+4000;}
  if(L.amb>=.999&&wm<=0&&!L.map)return;
  L.compose(g,(r,gg,b,n,ring,cool)=>LUZ.tone(r,gg,b,n,wm,ring,!!cool,true),'w'+wm.toFixed(2));
  if((v.saleFlash||0)>.7){g.globalCompositeOperation='lighter';const [x,y]=A(4.8,.45,1.4);O(g,x,y,26,18,'rgba(127,255,190,.18)');g.globalCompositeOperation='source-over';}}
 if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('keydown',e=>{if(!RG.sys||e.repeat||document.body.classList.contains('town-open')||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||''))return;const L=RG.sys;
  if(e.code==='KeyL')L.mode={A:'B',B:'C',C:'D',D:'A'}[L.mode];else if(e.code==='KeyG')L.setCell({2:4,4:8,8:2}[L.cell]);else if(e.code==='KeyM')L.map=!L.map;else return;RG.badgeT=performance.now()+3500;});
 if(typeof window!=='undefined')window.RoomLightDebug={sys:()=>RG.sys,hour:h=>{RG.hour=h;}};
 function lightsPx(g,s,t,v){
  if(typeof window!=='undefined'&&window.LightingSystem&&LightingSystem.Grid&&LightingSystem.Sun){const h0=hourOf(s),w0=h0<14.5?0:h0<16.8?(h0-14.5)/2.3:Math.max(0,1-(h0-16.8)/1.2);roomGrid(g,s,t,v,skyAt(h0),w0,h0);return;}
  // quarto: a noite vem do céu da janela (até 55%, a luminária segura o resto); fim da tarde esquenta as superfícies claras
  const h=hourOf(s),sk=skyAt(h),n=sk.lit*.55,wm=h<14.5?0:h<16.8?(h-14.5)/2.3:Math.max(0,1-(h-16.8)/1.2),mask=new Uint8Array(AW*AH);
  if(s.office){const [mx,my]=A(4.8,.45,1.4);LUZ.ring(mask,AW,AH,Math.round(mx),Math.round(my+6),20,12,true);}
  else{const [lx,ly]=A(5.75,.7,.75),[mx,my]=A(4.8,.6,1.2);LUZ.ring(mask,AW,AH,Math.round(lx),Math.round(ly),46,32,false);LUZ.ring(mask,AW,AH,Math.round(mx),Math.round(my),26,18,true);}
  LUZ.pass(g,AW,AH,n,wm,mask);
  if((v.saleFlash||0)>.7){g.globalCompositeOperation='lighter';const [x,y]=A(4.8,.45,1.4);O(g,x,y,26,18,'rgba(127,255,190,.18)');g.globalCompositeOperation='source-over';}}

 /* ---------- hora do dia: 60 unidades do dia útil = 8h às 18h ---------- */
 function hourOf(s){if(RG.hour!=null)return RG.hour;const w=s.weekly;if(w){if(w.stage!=='work')return 12;return Math.floor((8+((w.minute||0)+Math.min(1,(w.elapsed||0)/.4))*10/60)*4)/4;}if(s.fourPs)return 8+(s.clock%60)/5;return 12;}
 const SKY=[[6,'#3a3a78','#e88a6a','#4a4a72',1],[7.5,'#f6a37a','#fcd9a8','#8a7f9e',.4],[9.5,'#7ec4ef','#d9effa','#7d91ae',0],[13.5,'#86c6ee','#e6f2e0','#7d91ae',0],[15.5,'#f0c06a','#fbe3ae','#9a8a7a',0],[16.8,'#b8628a','#f3a35c','#4a3d6a',.6],[18,'#2a2d63','#7a4d82','#26234a',1],[24,'#141838','#2a2d63','#1c1a3a',1]];
 function hx(a,b,t){const p=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));const A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('');}
 const ceuDe=(h,v)=>{const S=skyAt(h);return v>0?{top:hx(S.top,'#5f6f8c',.8*v),bot:hx(S.bot,'#93a3b8',.8*v),bld:hx(S.bld,'#56627c',.6*v),lit:Math.max(S.lit,.5*v)}:S;};
 // 2.33 · alguns dias chove à tarde ou de manhã, só no clima: nada muda nas vendas
 function chuvaDia(s,h){const w=s.weekly;if(RG.chuva!=null)return RG.chuva;if(!w||w.stage!=='work')return 0;const n=(w.days||0)+(w.week||0)*7,x=Math.sin(n*12.9898+4.1)*43758.5453,r=x-Math.floor(x);if(r>.26)return 0;const e=h-(8.2+r*13);return e<0||e>5?0:Math.min(1,e*2,(5-e)*2);}
 function skyAt(h){for(let i=0;i<SKY.length-1;i++){const [h0,t0,b0,c0,l0]=SKY[i],[h1,t1,b1,c1,l1]=SKY[i+1];if(h<=h1){const t=Math.max(0,Math.min(1,(h-h0)/(h1-h0)));return{top:hx(t0,t1,t),bot:hx(b0,b1,t),bld:hx(c0,c1,t),lit:l0+(l1-l0)*t};}}const L=SKY.at(-1);return{top:L[1],bot:L[2],bld:L[3],lit:L[4]};}
 // redesenha só o vidro da janela por cima da camada fixa, com o céu da hora atual
 function windowSky(g,x0,x1,frame,h){const a=AX+x0*16,b=AX+x1*16,top=AY-36,hh=22,S=skyAt(h);
  for(let i=0;i<hh;i++)F(g,a,top+i,b-a,1,mix(S.top,S.bot,i/hh));
  // sol ou lua
  if(h<17.5){const k=Math.max(0,Math.min(1,(h-7)/10)),sx=a+4+(b-a-10)*k,sy=top+14-Math.sin(k*Math.PI)*10;O(g,sx,sy,3,3,h<9||h>15.5?'#ffd38a':'#fff4c2');}else O(g,b-7,top+5,2,2,'#fff1d0');
  for(let x=a;x<b;){const w=4+((x*7)%6),bh=4+((x*13)%9);F(g,x,top+hh-bh,Math.min(w,b-x),bh,S.bld);for(let k=0;k<3;k++){const wx=x+1+((x+k*5)%Math.max(1,w-2)),wy=top+hh-bh+2+k*3;if(wy<top+hh-1&&((x+k)%3))F(g,wx,wy,1,1,S.lit>.5?'#ffd77a':'#c9dcf0');}x+=w+1;}
  F(g,(a+b)/2-1,top,2,hh,frame);F(g,a,top+hh/2-1,b-a,1,frame);if(S.lit<.3){F(g,a+2,top+2,6,1,'#FFF5DF');F(g,a+2,top+3,1,5,'#FFF5DF');}}
 // fim de expediente: nos dias úteis, perto das 18h a turma sai pela porta e volta logo depois (o dia vira e todos já estão de volta)
 function commute(s){const w=s.weekly;if(!w||w.stage!=='work'||w.effect?.weekend)return 0;const m=(w.minute||0)+Math.min(1,(w.elapsed||0)/.4);if(m>=52)return Math.min(1,(m-52)/7);if(m<6&&(w.days||0)>0)return Math.max(0,1-m/6);return 0;}
 const DOOR={x:.35,y:6.4},BEDSIDE={x:3.5,y:5.7};
 /* 2.03 · quarto low poly: o estado vem daqui, o desenho vem de lowpoly.js */
 let TELA=null,DRAWN=false;
 const AREA3={product:'#8A6AA5',marketing:'#F49A70',finance:'#7B9718'},HAIR3=['#4B3020','#583926','#C99B4B','#9F3C20','#4B3020'],SKIN3=['#E8B991','#DFA77E','#BB805A','#EFC9A7'];
 // 2.17 · a equipe levanta, busca café, senta no sofá, olha a janela e joga pebolim
 const EQ=[{},{}],FALA={ate:0,prox:6,i:0,txt:''};let JOGO=0;
 const LUGAR={cafe:{p:[[1.85,6.95]],dir:'down',d:6,emo:'neutro'},sofa:{p:[[5.6,5.95],[5.6,7],[6.85,7]],dir:'left',d:9,modo:'senta',fim:[7.28,6.9]},janela:{p:[[2.75,5.75],[2.75,2.3],[1.4,1.5]],dir:'up',d:7,emo:'pensando',alto:true}};
 const papoDe=s=>typeof Progress!=='undefined'?Progress.papoDe(s):null;
 function andaPor(L,d){for(let i=1;i<L.length;i++){const[a,b]=[L[i-1],L[i]],n=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d<=n||i===L.length-1){const k=Math.min(1,d/(n||1)),dx=b[0]-a[0],dy=b[1]-a[1];return{x:a[0]+dx*k,y:a[1]+dy*k,dir:Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):dy>0?'down':'up',move:true};}d-=n;}return null;}
 const tam=L=>L.slice(1).reduce((n,b,i)=>n+Math.hypot(b[0]-L[i][0],b[1]-L[i][1]),0);
 function vidaEq(s,t,i,p,cm){const q=EQ[i],S=SEATS[i];if(q.id!==p.id){q.id=p.id;q.vai=null;q.prox=t+10+i*13;}if(cm>0||s.weekly?.stage&&s.weekly.stage!=='work'){q.vai=null;q.pos=null;q.prox=t+9+i*11;return null;}
  if(JOGO>t&&q.vai?.k!=='jogo'){const y=i?7.5:6.18;q.vai={k:'jogo',t0:t,L:i?[[q.pos?.x??S.x,q.pos?.y??S.y],[5.5,5.8],[5.5,7.6],[4.3,7.6]]:[[q.pos?.x??S.x,q.pos?.y??S.y],[4.3,5.8],[4.3,y]],d:9,dir:i?'up':'down',emo:'feliz'};}
  if(!q.vai){q.pos=null;if(t<q.prox)return null;const n=['cafe','janela','sofa','cafe'],k=n[(q.n=(q.n??i)+1)%4];if(EQ[1-i].vai?.k===k){q.prox=t+6;return null;}const g=LUGAR[k];q.vai={k,t0:t,L:[[S.x,S.y],[S.x,5.78],...g.p],...g};}
  const v=q.vai,D=tam(v.L),e=t-v.t0,ida=D/1.7;let r;if(e<ida)r=andaPor(v.L,e*1.7);else if(e<ida+v.d){const[x,y]=v.fim||v.L.at(-1);r={x,y,dir:v.dir,modo:v.modo,emo:v.emo};}else{const b=(e-ida-v.d)*1.7,V=v.L.slice().reverse();if(v.k==='jogo')V.splice(V.length-1,1,[S.x,5.78],[S.x,S.y]);if(b>=tam(V)){q.vai=null;q.pos=null;q.prox=t+22+((q.n*7+i*11)%17);return null;}r=andaPor(V,b);}return q.pos=r;}
 // uma fala de cada vez, puxada do que acontece na empresa
 function falaEq(c,s,t){const st=s.team?.staff||[];if(!s.office||!st.length||commute(s)>0)return;if(t>FALA.prox){const n=FALA.i++%st.length,p=st[n],R=typeof Progress!=='undefined'?Progress:null,cp=R?.campanhaNaRua?.(s),D=R&&st.length>1&&s.prog?R.dupla(structuredClone(s)):null,o=st[1-n]?.name?.split(' ')[0],L=[];
   if(JOGO>t)L.push('Girar não vale!','Goool!','Essa bola é minha!');else{if(s.phase==='selling'&&!s.stock)L.push('Acabou o estoque. E agora?','A prateleira tá vazia.');if((s.cash||0)<3000)L.push('O caixa tá curtinho, hein?');if(cp)L.push('Viu o estande da '+cp.name+' na praça?');if((p.motivation||50)<35)L.push('Tô precisando de uma folga.','Que semana comprida.');if((p.motivation||0)>79)L.push('Hoje eu tô voando!');
    if(D?.v>=75)L.push(o+', almoço hoje?','Boa, '+o+'!');if(D?.v<=25)L.push('Hum. Não falei nada.','Pergunta pra '+o+'.');if(s.phase==='selling'&&s.sold>9)L.push(s.sold+' vendidos. Eu que embalei.');const v=EQ[n].vai?.k;if(v==='cafe')L.push('Esse café tá forte.','Quem acabou com o açúcar?');if(v==='janela')L.push('Vai chover.','Olha o trânsito lá embaixo.');if(v==='sofa')L.push('Só cinco minutinhos.');
    const de=s.life?.flags||{};if(de.deco_aquario)L.push('Dei nome pro peixe: Boleto.');if(de.deco_arcade)L.push('Bati seu recorde no fliperama.');if(de.deco_violao)L.push('Alguém sabe afinar esse violão?');if(de.deco_vitrola)L.push('Quem escolhe o disco hoje?');
    if(ESP.pos){L.length=0;L.push('Quem é esse aí?','Você conhece esse cara?','Ele tá tirando foto?');}else L.push('Quem pegou minha caneca?','Alguém mexeu na minha cadeira.','Sexta tá longe?','A impressora tá me encarando.');}
   if(!(JOGO>t)&&FALA.i%2&&s.phase==='selling'&&R){const D=[],v=(s.prog?.rivals?.hist?.[s.productId]||[]).at(-1)?.you||0,pr=R.RIVALS[s.productId]?R.rivalPrices(s).filter(x=>!x.out).sort((a,b)=>a.price-b.price)[0]:null,ruins={};for(const r of(s.reviews||[]).slice(-10))if(r.stars<=3&&!r.virou&&r.reason!=='price')ruins[r.axis]=(ruins[r.axis]||0)+1;const pior=Object.entries(ruins).sort((a,b)=>b[1]-a[1])[0];if(v>3&&s.stock>0&&s.stock<v)D.push('Nesse ritmo, o estoque não passa da semana.');if((s.sales?.fadeWave||0)>=2)D.push('A campanha cansou. Quase não chega gente nova.');if(pr&&s.price>pr.price*1.15)D.push('A '+pr.name+' tá mais barata que a gente.');if(pr&&s.price>0&&s.price<pr.price*.85)D.push('Somos os mais baratos. Dá pra subir um pouco.');if(pior?.[1]>=2&&R.AXIS[pior[0]])D.push('Muita nota baixa fala de '+R.AXIS[pior[0]].toLowerCase()+'.');if(D.length){L.length=0;L.push(...D);}}
   FALA.txt=L[(FALA.i*5+Math.floor(t))%L.length];FALA.n=n;FALA.ate=t+3.4;FALA.prox=t+(JOGO>t?4:13);}
  if(VZ.txt&&VZ.pos){const z=P(VZ.pos.x,VZ.pos.y,2.3);pill(c,z[0],z[1],VZ.txt,{});FALA.ate=0;FALA.prox=Math.max(FALA.prox,t+3);return;}
  if(FALA.prox-t>20){FALA.prox=t+5;FALA.ate=0;}if(t<FALA.ate&&st[FALA.n]&&!(papoDe(s)?.a===st[FALA.n])){const q=EQ[FALA.n].pos||SEATS[FALA.n],z=P(q.x,q.y,2.3);pill(c,z[0],z[1],FALA.txt,{alpha:Math.min(1,(FALA.ate-t)*4)});}}
 const fichaEq=p=>{const h=[...String(p.name||'')].reduce((n,ch)=>n+ch.charCodeAt(0),0);return{shirt:AREA3[p.area]||'#8A6AA5',hair:HAIR3[h%5],skin:SKIN3[h%4],pants:'#46516F',...(/(a|e|z)$/i.test(String(p.name||'').split(' ')[0])&&!/^(davi|felipe|jorge|andre|josé|luca|gabe|dante|alexandre|henrique|guilherme|vicente)/i.test(p.name)?{style:['long','bun','curly'][h%3],mulher:true}:{style:['short','curly','short','bald'][h%4],mulher:false})};};
 const ESP={id:null,t0:null,pos:null,foi:null,k:{shirt:'#8A7A5A',longa:true,colete:'#5E5238',pants:'#2B3145',hair:'#2B1D16',skin:'#DFA77E',style:'cap',cap:'#5E5238',oculos:true,lente:true}};
 const ERO=[[.5,6.35],[2.75,6.2],[2.75,1.2]];
 function espiao(s,t){if(ROOM.espiaPego&&ESP.pos){ROOM.espiaPego=0;const q=ESP.pos;ESP.fuga={t0:t,L:q.y<6?[[q.x,q.y],[2.75,6.2],ERO[0]]:[[q.x,q.y],ERO[0]]};ESP.pos=null;}if(ESP.fuga){const b=(t-ESP.fuga.t0)*4.6;if(b<tam(ESP.fuga.L))return{...ESP.k,style:'short',emo:'medo',...andaPor(ESP.fuga.L,b)};ESP.fuga=null;ESP.t0=null;return null;}const e=s.office&&s.prog?.office?.espia;if(!e||commute(s)>0||s.weekly?.stage!=='work'){if(e&&ESP.pos&&ESP.t0!=null&&t-ESP.t0>tam(ERO)/2.1+3)ROOM.espiaFoi=1;ESP.pos=null;ESP.t0=null;return null;}
  if(ESP.t0==null)ESP.t0=t+1.5;const x=t-ESP.t0,D=tam(ERO)/2.1;if(x<0)return ESP.pos=null;let q;if(x<D)q=andaPor(ERO,x*2.1);else if(x<D+8)q={x:2.75,y:1.2,dir:'up',modo:'anda',flash:(x-D)%2.6>1.9&&(x-D)%2.6<2.05};else{const b=(x-D-8)*2.6,V=ERO.slice().reverse();if(b>=tam(V)){ESP.pos=null;ESP.t0=null;ROOM.espiaFoi=1;return null;}q=andaPor(V,b);}ESP.pos=q;return{...ESP.k,...q};}
 // 2.46 · vizinho que passa no escritório
 const VIZ={ro:['Rô',{shirt:'#FFF5DF',apron:'#CE552A',hair:'#4B3020',skin:'#BB805A',style:'curly',sacola:'#f4ab2d'},['Coxinha pra todo mundo!','Tá quente, hein!']],ze:['Seu Zé',{shirt:'#41ADFB',hair:'#D5D9D8',skin:'#E8B991',style:'bald'},['Vim ver essa cafeteira.','Era só um parafuso.']],duda:['Duda',{shirt:'#7B9718',hair:'#583926',skin:'#BB805A',style:'bun'},['Todo mundo em pé! Alonga!','Pronto, agora trabalha.']],teo:['Juca',{shirt:'#F4AB2D',hair:'#4B3020',skin:'#DFA77E',style:'cap',cap:'#1676B9'},['Só vim pelo pebolim.','Que lugar maneiro!']],lia:['Lia',{shirt:'#EEB2B9',hair:'#4B3020',skin:'#865337',style:'long',sacola:'#d6534f'},['Trouxe camiseta pra equipe!','Essa cor é a sua cara.']]};
 const VZ={t0:null,pos:null,txt:'',deu:false},VRO=[[.5,6.35],[2.75,6.3],[2.75,5.75]];
 function vizinho(s,t){const id=s.office&&s.prog?.office?.vis,V=VIZ[id]||VIZ[VZ.id];if((!id&&!VZ.deu)||!V||commute(s)>0||s.weekly?.stage!=='work'){VZ.pos=null;VZ.t0=null;VZ.deu=false;VZ.txt='';return null;}
  if(id)VZ.id=id;if(VZ.t0==null)VZ.t0=t+3;const x=t-VZ.t0,D=tam(VRO)/1.9;let q;VZ.txt='';if(x<0)return null;if(x<D)q=andaPor(VRO,x*1.9);else if(x<D+7){q={x:2.75,y:5.75,dir:'up',modo:'anda',emo:'feliz'};VZ.txt=V[2][x<D+3.5?0:1];if(x>D+1&&!VZ.deu){VZ.deu=true;ROOM.viz=V[0];}}else{const b=(x-D-7)*1.9,L=VRO.slice().reverse();if(b>=tam(L)){VZ.pos=null;VZ.deu=false;VZ.t0=null;return null;}q=andaPor(L,b);}
  VZ.pos=q;return{...V[1],...q,viz:true};}
 function equipe3D(s,t){const cm=commute(s);return SEATS.map((seat,i)=>{const p=(s.team?.staff||[])[i];if(!p)return null;const k=fichaEq(p),q=vidaEq(s,t,i,p,cm),m=p.motivation??50;k.emo=m<30?'cansado':'neutro';if(q)k.anda=q;
  if(cm>0){const e=Math.max(0,Math.min(1,cm*1.15-i*.1));k.fora=e>=.97;if(e>0)k.anda={x:seat.x+(DOOR.x-seat.x)*e,y:seat.y+(DOOR.y-seat.y)*e};}return k;});}
 // cara do fundador: venda e resposta de cliente na hora; cansaço, dúvida e aperto de vez em quando
 const FE={e:'',ate:0,pausa:0,sold:null,mid:null};
 function emoFund(s,t){if(t<FE.pausa-60)FE.ate=FE.pausa=0;const poe=(e,d,p)=>{FE.e=e;FE.ate=t+d;FE.pausa=t+p;},m=s.moment,v=s.sold||0;
  if(m?.done&&FE.mid!==m.id){FE.mid=m.id;if(m.tone==='good')poe('feliz',3.5,14);else if(m.tone==='bad')poe('triste',3.5,14);}
  if(FE.sold!=null&&v>FE.sold&&t>FE.pausa)poe('feliz',2.6,14);FE.sold=v;
  if(t<FE.ate)return FE.e;const h=hourOf(s);if(t%17>4)return 'neutro';
  return h>=21||h<5?'cansado':(s.cash||0)<0?'medo':DESIGN.includes(s.phase)||RESEARCH.includes(s.phase)||(s.phase==='selling'&&!s.stock)?'pensando':'neutro';}
 // setas nos objetos principais; o contorno acende no que está sob o mouse ou perto do boneco
 function marcas3D(s,v){const h=v.hover||ROOM.perto,of=!!s.office,T=s.team||{},n=(T.staff||[]).length;return{hover:h==='espia'?null:h,pisca:s.phase==='intro'?'bench':v.pisca||null,setas:s.phase==='intro'?['bench']:['caderno','bench','mural','quadro','cash',...(!of&&s.prog?['livros']:[])],vagas:of&&n<2&&!T.search&&!T.candidates?['desk'+(n+1)]:[]};}
 function quarto3D(c,s,t,v){if(document.body.classList.contains('town-open'))return;const of=!!s.office;if(DRAWN&&document.body.classList.contains('creator-on'))return;DRAWN=true;
  if(!TELA)TELA=mk(20,13);const [x0,y0]=A(4.175,.6,1.0),tg=TELA[1];tg.setTransform(1,0,0,1,-x0,-(y0-14));screenPx(tg,s,t,v);
  const alvo=ROOM.curtain?1:0;ROOM.cp+=(alvo-ROOM.cp)*.18;if(Math.abs(alvo-ROOM.cp)<.01)ROOM.cp=alvo;
  const a=(v.actors&&v.actors[0])||goal(s),sitting=!a.moving&&Math.hypot(a.x-DESK.x,a.y-DESK.y)<.05,wk=of?-1:bankWalk(t),sw=of||wk>=0?-1:sleepWalk(t),cm=s.crew?0:(wk>=0?wk:sw>=0?sw:a.livre?0:commute(s));let who;ROOM.pos=null;
  // indo ou voltando: vale o sentido em que ele está mesmo andando
  if(ROOM.cmAnt!=null&&Math.abs(cm-ROOM.cmAnt)>1e-6)ROOM.cmVolta=cm<ROOM.cmAnt;else if(!(cm>0))ROOM.cmVolta=null;ROOM.cmAnt=cm;
  if(cm>0){const T=wk>=0?BDOOR:of?DOOR:BEDSIDE,O=a.livre?{x:a.x,y:a.y}:DESK,h=Math.abs(T.x-O.x)>Math.abs(T.y-O.y),volta=ROOM.cmVolta??(sw>=0?ROOM.sleepBack:wk<0&&(s.weekly?.minute||0)<6);who=cm<.97?{modo:'anda',x:O.x+(T.x-O.x)*cm,y:O.y+(T.y-O.y)*cm,dir:h?((T.x<O.x)!==volta?'left':'right'):volta?'up':'down',move:true}:{modo:of||wk>=0?'fora':'dorme'};ROOM.pos=who.x!=null?{x:who.x,y:who.y}:{...(of?{x:.7,y:6.6}:{x:3.6,y:5.7})};if(cm>=.97&&a.livre){a.livre=false;a.x=DESK.x;a.y=DESK.y;}}
  else if(sitting)who={modo:'mesa',digita:!ROOM.phone&&(!!s.job||DESIGN.includes(s.phase)||RESEARCH.includes(s.phase)||s.phase==='selling')};
  else{const dx=a.x-(a._px??a.x),dy=a.y-(a._py??a.y);a._px=a.x;a._py=a.y;if(!a.livre&&Math.abs(dx)+Math.abs(dy)>.0005)a._dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');who={modo:'anda',x:a.x,y:a.y,dir:a.moving||a.livre?(a._dir||'down'):(s.crew?'right':'down'),move:!!a.moving,carrega:!!s.crew&&!a.moving&&!a.livre};}
  who.emo=emoFund(s,t);let n=Math.min(5,Math.ceil((s.stock||0)/25));if(s.crew)n=Math.max(n,Math.ceil(Math.max(0,Math.min(1,(s.crew.elapsed||0)/(s.crew.duration||1)))*4));if(L3)n=0;ROOM.caixas=n;
  const q=s.weekly,h=hourOf(s),clk=q&&q.stage==='work'?8+((q.minute||0)+Math.min(1,(q.elapsed||0)/.4))*10/60:h;
  c.save();c.imageSmoothingEnabled=true;c.clearRect(0,0,width,height);globalThis.LowPoly.quarto(c,width,height,{sala:of?'escritorio':null,equipe:of?equipe3D(s,t):null,visita:of?espiao(s,t)||vizinho(s,t):null,estoque:of?stockOf(s):null,lembr:of&&typeof Progress!=='undefined'?Progress.lembrancas(s):null,t,mexe:ROOM.mexe,chuva:chuvaDia(s,clk),sky:ceuDe(h,chuvaDia(s,clk)),hour:h,clock:clk,curtain:ROOM.cp,who,cor:colors(s),caixas:n,phone:ROOM.phone,tela:TELA[0],marcas:marcas3D(s,v)});
  if(of){c.restore();return;}
  if(who.modo==='dorme'){const [zx,zy]=P(1,5.2,1.5);c.fillStyle='#FFF5DF';for(let i=0;i<=Math.floor(t*2)%3;i++){const X=zx+i*13,Y=zy-i*13;c.fillRect(X,Y,9,3);c.fillRect(X+5,Y+3,3,3);c.fillRect(X+2,Y+5,3,3);c.fillRect(X,Y+8,9,3);}}
  if(ROOM.petReq){ROOM.petT=t;ROOM.petReq=0;}const e=t-(ROOM.petT??-9);if(e>=0&&e<=1.6&&!(e>1.25&&Math.floor(e*20)%2)){const G=globalThis.LowPoly.onde?.()||{x:2.2,y:5.7,z:.64},[hx,hy]=globalThis.LowPoly.projeta(G.x,G.y,G.z+.6,760,520),Y=hy-e*26;['.##.##.','#######','#######','.#####.','..###..','...#...'].forEach((r,j)=>[...r].forEach((k,i)=>{if(k==='#'){c.fillStyle=j===1&&i===1?'#F5C1C4':'#E36C3E';c.fillRect(hx-10+i*3,Y+j*3,3,3);}}));if(ROOM.plus){c.fillStyle='#97B12B';c.fillRect(hx+14,Y+3,9,3);c.fillRect(hx+17,Y,3,9);}}
  c.restore();}
 function render(c,s,t,v={}){
  if(typeof document==='undefined'||!document.createElement){markers(c,s,t,v);bubbles(c,s,t,v);return;}
  L3=!!globalThis.LowPoly;SALA3=EST?'atlas':s.office?'escritorio':'';if(EST){estagio(c,s,t,{target:EST.target||null,open:EST.open||null,noBoss:true});return;}
  if(L3){quarto3D(c,s,t,v);markers(c,s,t,v);bubbles(c,s,t,v);return;}
  const isOffice=!!s.office;if(!LOWW)LOWW=mk(AW,AH);const g=LOWW[1];g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,AW,AH);
  g.drawImage(staticLayer(isOffice),0,0);{const h=hourOf(s);if(isOffice)windowSky(g,.35,2.35,'#505C60',h);else{windowSky(g,.7,2.6,'#F3E3BD',h);curtainPx(g);}}
  screenPx(g,s,t,v);shelfPx(g,s);
  const a=(v.actors&&v.actors[0])||goal(s),sitting=!a.moving&&Math.hypot(a.x-DESK.x,a.y-DESK.y)<.05,typing=!!s.job||DESIGN.includes(s.phase)||RESEARCH.includes(s.phase)||s.phase==='selling',k=colors(s);
  const items=[{y:5.9,d:()=>crates(g,s)}];
  if(!isOffice)items.push({y:5.6,d:()=>{catPx(g,t);catHeart(g,t);}});if(!isOffice)items.push({y:-1,d:()=>wallClock(g,s)});if(!isOffice&&!ROOM.phone)items.push({y:1.0,d:()=>deskPhone(g,t)});
  const wk=isOffice?-1:bankWalk(t),sw=isOffice||wk>=0?-1:sleepWalk(t),cm=s.crew?0:(wk>=0?wk:sw>=0?sw:commute(s));if(cm>0){const T=wk>=0?BDOOR:isOffice?DOOR:BEDSIDE,px=DESK.x+(T.x-DESK.x)*cm,py=DESK.y+(T.y-DESK.y)*cm,fr=cm<1?[1,0,2,0][Math.floor(t*8)%4]:0;items.push({y:2.1,d:()=>chairBack(g,DESK.x,DESK.y,'#46516F')});if(cm<.97)items.push({y:py,d:()=>person(g,k,px,py,(sw>=0&&ROOM.sleepBack)?(Math.abs(T.x-DESK.x)>Math.abs(T.y-DESK.y)?(T.x<DESK.x?'right':'left'):'up'):Math.abs(T.x-DESK.x)>Math.abs(T.y-DESK.y)?(T.x<DESK.x?'left':'right'):'down',fr,true)});else if(!isOffice&&wk<0)items.push({y:6,d:()=>{const [zx,zy]=A(1.4,5.2,1.2);const zz=Math.floor(t*2)%3;for(let i=0;i<=zz;i++){F(g,zx+i*4,zy-i*4,3,1,'#FFF5DF');F(g,zx+i*4+2,zy-i*4+1,1,1,'#FFF5DF');F(g,zx+i*4,zy-i*4+2,3,1,'#FFF5DF');}}});}
  else if(sitting&&ROOM.phone&&!isOffice)items.push({y:2.1,d:()=>{person(g,k,DESK.x,DESK.y,'up',0,true,3);chairBack(g,DESK.x,DESK.y,'#46516F');const [sx,sy]=A(DESK.x,DESK.y);F(g,Math.round(sx)+6,Math.round(sy)-17,2,4,'#151B30');}});
  else if(sitting)items.push({y:2.1,d:()=>{const fr=typing?(Math.floor(t*10)%2?1:2):0;person(g,k,DESK.x,DESK.y,'up',fr,true,3);chairBack(g,DESK.x,DESK.y,'#46516F');}});
  else{const dx=a.x-(a._px??a.x),dy=a.y-(a._py??a.y);a._px=a.x;a._py=a.y;if(!a.livre&&Math.abs(dx)+Math.abs(dy)>.0005)a._dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');
   const fr=a.moving?[1,0,2,0][Math.floor(t*8)%4]:s.crew?(Math.floor(t*4)%2?1:0):0;items.push({y:a.y,d:()=>{person(g,k,a.x,a.y,a.moving?(a._dir||'down'):(s.crew?'right':'down'),fr,true);}});items.push({y:2.1,d:()=>chairBack(g,DESK.x,DESK.y,'#46516F')});}
  if(isOffice){const AREA={product:'#8A6AA5',marketing:'#F49A70',finance:'#7B9718'},HAIR=['#4B3020','#583926','#C99B4B','#9F3C20','#4B3020'],SKIN=['#E8B991','#DFA77E','#BB805A','#EFC9A7'],staff=s.team?.staff||[];
   SEATS.forEach((seat,i)=>{const p=staff[i];items.push({y:seat.y,d:()=>{if(p){const h=[...String(p.name||'')].reduce((n,ch)=>n+ch.charCodeAt(0),0),kk={shirt:AREA[p.area]||'#8A6AA5',hair:HAIR[h%HAIR.length],skin:SKIN[h%SKIN.length],pants:'#46516F'};
     const cmi=commute(s);if(cmi>0){const c2=Math.max(0,Math.min(1,cmi*1.15-i*.1)),px=seat.x+(DOOR.x-seat.x)*c2,py=seat.y+(DOOR.y-seat.y)*c2;if(c2<.97)person(g,kk,px,py,'left',[1,0,2,0][Math.floor(t*8+i)%4],false);}else person(g,kk,seat.x,seat.y,'up',Math.floor(t*9+i*3)%2?1:2,false,3);const [mx,my]=A(seat.x-.5,seat.y-1.35,.78);F(g,mx+1,my-12,14,9,i?'#4B3020':'#252D49');F(g,mx+2,my-11,10,1,i?'#F3E3BD':'#9AD7FF');F(g,mx+2,my-9,7,1,i?'#F3E3BD':'#9AD7FF');}
    chairBack(g,seat.x,seat.y,'#46516F');}});});}
  items.sort((p,q)=>p.y-q.y).forEach(i=>i.d());
  lightsPx(g,s,t,v);
  c.save();c.imageSmoothingEnabled=false;c.clearRect(0,0,width,height);c.drawImage(LOWW[0],0,0,AW*K,AH*K);c.restore();
  if(RG.sys&&performance.now()<RG.badgeT){const L=RG.sys,txt='Luz '+L.mode+' · grade '+L.cell+' px'+(L.map?' · mapa de luz':'')+' · L modo · G grade · M mapa';c.save();c.font='700 13px "Nunito Sans",sans-serif';const bw=c.measureText(txt).width+18;c.fillStyle='rgba(21,27,48,.85)';c.fillRect(8,8,bw,24);c.fillStyle='#FFF5DF';c.textBaseline='middle';c.textAlign='left';c.fillText(txt,17,20);c.restore();}
  markers(c,s,t,v);bubbles(c,s,t,v);}


 /* ---------- ícones de produto (usados pelos painéis) ---------- */
 // polígono fechado (usado pelo ícone do teclado)
 function poly(c,pts,fill,stroke,lw=1){c.beginPath();pts.forEach(([px,py],i)=>i?c.lineTo(px,py):c.moveTo(px,py));c.closePath();if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke();}}
 function gadget(c,x,y,kind='headphones',color='#c78451',scale=1){
  color=hexOk(color)?color:'#c78451';const k3=globalThis.LowPoly?.iconeCv?.(['headphones','keyboard','mouse','speaker'].includes(kind)?kind:'headphones',color);if(k3){const z=15*scale;c.save();c.imageSmoothingEnabled=true;c.drawImage(k3,x-z,y-z,z*2,z*2);c.restore();return;}
  c.save();c.translate(x,y);c.scale(scale,scale);const ink='#2d2a4a';
  if(kind==='headphones'){
   c.beginPath();c.arc(0,-1,8,Math.PI*1.05,Math.PI*1.95);c.strokeStyle=ink;c.lineWidth=4.2;c.lineCap='round';c.stroke();c.strokeStyle=lit(color,.2);c.lineWidth=2.2;c.stroke();
   for(const s of [-1,1]){rrect(c,s*8-3.2,-3,6.4,9,2.6);c.fillStyle=color;c.fill();c.strokeStyle=ink;c.lineWidth=1.2;c.stroke();rrect(c,s*8-1.4+(s>0?-1:1),-1,2.8,5,1.2);c.fillStyle=lit(color,.45);c.fill();}
  }else if(kind==='keyboard'){
   poly(c,[[-11,-2],[5,-7],[12,0],[-4,5]],'#c9d2cf',ink,1.2);
   for(let r=0;r<3;r++)for(let i=0;i<6;i++){const px=-8+i*2.6+r*2.2,py=-1.6-i*.8+r*1.7;c.fillStyle=i===5&&r===1?color:'#7d8f99';c.fillRect(px,py,1.8,1.2);}
  }else if(kind==='mouse'){
   c.beginPath();c.ellipse?c.ellipse(0,0,5.5,8,-.35,0,Math.PI*2):c.arc(0,0,6,0,Math.PI*2);c.fillStyle='#c9d2cf';c.fill();c.strokeStyle=ink;c.lineWidth=1.2;c.stroke();
   stroke(c,[[-1.6,-7.2],[0.6,-1.5]],ink,1);rrect(c,-1.2,-5.5,2,3,1);c.fillStyle=color;c.fill();
  }else{
   rrect(c,-8,-9,16,15,3);c.fillStyle='#536e7b';c.fill();c.strokeStyle=ink;c.lineWidth=1.2;c.stroke();
   for(const a of [-3.5,3.5]){circle(c,a,-1.5,3,ink);circle(c,a,-1.5,1.6,'#b6c7c0');}
  }
  c.restore();
 }
 function colors(s){if(typeof Town!=='undefined'&&Town.look)return Town.look(s);const f=s.founder||{};return{shirt:hexOk(f.shirt)?f.shirt:'#F4AB2D',hair:hexOk(f.hair)?f.hair:'#4B3020',skin:hexOk(f.skin)?f.skin:'#DFA77E'};}
 const DESK={x:4.9,y:2.1},PACK={x:5.85,y:4.6};
 const DESIGN=['design','upgradeAttributes','upgradePlan','building','repairing','testReady','testOutcome','testing','upgradeWork','upgradeReady','upgradeOutcome','upgradeTesting'];
 const RESEARCH=['personaResearch','gadgetResearch'];
 const SELLING=['selling','opportunity','recap'];
 function goal(s){return s.crew?PACK:DESK;}
 /* 2.12 · andar com as setas no quarto e no escritório */
 // móveis: [x0, y0, x1, y1]
 const MOVEIS=[[3.35,0,6.45,1.5],[2.1,0,3.3,.9],[.2,.4,.9,1.1],[6.45,0,7.9,.75],[0,3.65,.8,4.45],[0,4.7,3.27,7.2],[7.2,5.35,8,6.95],[6.1,6.15,7,7.05]],CAIXAS=[[6.2,4.05,7.05,4.9],[7.1,4.55,7.8,5.15],[6.2,4.05,7.05,4.9],[6.28,5.05,6.94,5.65],[7.1,4.55,7.8,5.15]],
  MOVEIS_ESC=[[3.5,6.45,5.1,7.25],[.95,7.25,2.75,7.8],[7,6.15,7.85,7.75],[6.05,6.6,6.65,7.35],[3.35,0,6.45,1.5],[.2,.55,.8,1.15],[7.25,2.7,7.9,3.3],[0,1.15,.8,1.9],[.05,7.2,.6,7.8],[6.05,4,7.8,5.85],[6.7,0,8,.6],[.9,3.6,2.5,4.45],[1.4,4.85,2,5.45],[3,3.6,4.6,4.45],[3.5,4.85,4.1,5.45]],
  PERTO={cash:[1.05,4.05],stock:[5.85,4.6],caderno:[3,1.3],quadro:[6.9,1.9],bed:[3.5,5.9]},PERTO_ESC={cash:[1.1,1.6],products:[7.35,1],quadro:[2.9,1.2],stock:[5.8,4.9],desk1:[1.7,5.8],desk2:[3.8,5.8],pebolim:[4.3,6.2]};
 const saindo=s=>!s.crew&&(ROOM.walkT!=null||ROOM.walkReq||ROOM.sleepT!=null||ROOM.sleepReq);
 function livre(s,x,y,ox,oy){const r=.2;if(x<.28||x>7.72||y<.35||y>7.72)return false;for(const[a,b,c,d]of s.office?MOVEIS_ESC.concat(Object.entries({aquario:[0,2.2,.66,3.25],vitrola:[0,3.6,.62,4.4],arcade:[7.1,1.1,8,2.05]}).filter(([k])=>s.life?.flags?.['deco_'+k]).map(q=>q[1])):MOVEIS.concat(CAIXAS.slice(0,ROOM.caixas))){const em=(X,Y)=>X>a-r&&X<c+r&&Y>b-r*.6&&Y<d+r;if(em(x,y)&&!em(ox,oy))return false;}return true;}
 function passeio(s,a,dt){const k=ROOM.anda,dx=k?(k.r?1:0)-(k.l?1:0):0,dy=k?(k.d?1:0)-(k.u?1:0):0;ROOM.perto=null;
  if(!L3||SALA3==='atlas'){a.livre=false;return false;}if(saindo(s)){a.moving=false;return !!a.livre;}
  const rotina=!s.crew&&commute(s)>0;if(dt&&(dx||dy)){a.ocio=0;
   // no fim do expediente, a seta tira o personagem da rotina de onde ele estiver
   if(!a.livre&&rotina&&ROOM.pos){a.x=ROOM.pos.x;a.y=ROOM.pos.y;a.livre=true;}
   if(!a.livre){const sentado=Math.hypot(a.x-DESK.x,a.y-DESK.y)<.05;if(sentado){if(dy<0&&!dx)return true;a.x=4.85+dx*.75;a.y=dx?2.35:2.85;}a.livre=true;}
   a._dir=dx?(dx>0?'right':'left'):dy>0?'down':'up';
   if(dy<0&&!dx&&Math.abs(a.x-4.85)<.6&&a.y<2.75){a.x=DESK.x;a.y=DESK.y;a.livre=a.moving=false;return true;}
   const n=2.6*dt/Math.hypot(dx,dy),x=a.x+dx*n,y=a.y+dy*n,ox=a.x,oy=a.y;if(livre(s,x,a.y,ox,oy))a.x=x;if(livre(s,a.x,y,a.x,oy))a.y=y;a.moving=Math.hypot(a.x-ox,a.y-oy)>.0005;
  }else if(a.livre){if(dt)a.moving=false;a.ocio=(a.ocio||0)+dt;if(a.ocio>20&&!rotina){a.livre=false;return false;}}
  if(a.livre){let m=.85;for(const[id,[X,Y]]of Object.entries(s.office?PERTO_ESC:PERTO)){if(id==='stock'&&!s.office&&!((s.stock||0)>0||s.crew))continue;const e=Math.hypot(X-a.x,Y-a.y);if(e<m){m=e;ROOM.perto=id;}}}
  return !!a.livre||rotina;}
 // onde clicar para usar o objeto que está perto
 function usaEm(s){const a=ROOM.eu;if(!a)return null;const id=a.livre?ROOM.perto:Math.hypot(a.x-DESK.x,a.y-DESK.y)<.05?'bench':null;if(!id)return null;return id==='bed'?P(2.6,6.6,.6):P(...spotsFor(s)[id].at);}
 function actors(s,v,dt){const g=goal(s);v.actors??=[{x:g.x,y:g.y}];const a=v.actors[0];if(!a||!isFinite(a.x)||!isFinite(a.y)||a.x>8||a.y>8){v.actors=[{x:g.x,y:g.y}];return;}
  ROOM.eu=a;if(passeio(s,a,dt))return;
  const d=Math.hypot(g.x-a.x,g.y-a.y),step=Math.min(d,1.7*dt*(s.speed||1));if(d>.001){a.facing=(g.x-a.x)-(g.y-a.y)>=0?1:-1;a.x+=(g.x-a.x)/d*step;a.y+=(g.y-a.y)/d*step;}a.moving=d>.02;}
 function stockOf(s){const archived=(s.portfolio||[]).filter(p=>p&&p.stock>0);const by={};for(const kind of ['headphones','keyboard','mouse'])by[kind]=(s.productId===kind?s.stock||0:0)+archived.filter(p=>p.productId===kind).reduce((n,p)=>n+p.stock,0);return by;}

 /* ---------- marcadores e balões (nítidos, por cima da arte) ---------- */
 // plaquinha de pixel: canto em degrau, contorno do material e sombra dura
 function plate(c,x,y,w,h,bg,bd){x=Math.round(x);y=Math.round(y);w=Math.round(w);h=Math.round(h);const q=(X,Y,W,H,f)=>{c.fillStyle=f;c.fillRect(X,Y,W,H);};
  q(x+3,y+3,w,h,'rgba(21,27,48,.35)');q(x+2,y,w-4,h,bd);q(x,y+2,w,h-4,bd);q(x+2,y+2,w-4,h-4,bg);}
 const ICO=/^(\p{Extended_Pictographic}\uFE0F?)\s*/u;
 function pill(c,x,y,text,o={}){const PX=globalThis.PixelIcons,m=PX&&ICO.exec(text),ic=m&&PX.keyOf(m[1]);if(ic)text=text.slice(m[0].length);const star=/[★☆]/.test(text),font=star?(o.font||FONT):'400 12px Oficina,"Nunito Sans",monospace';
  c.save();c.font=font;const tw=c.measureText&&c.measureText(text)?.width||text.length*7,w=tw+(ic?18:0)+22,h=o.progress!=null?32:26,l=Math.round(x-w/2),t=Math.round(y-h/2);
  c.globalAlpha=o.alpha??1;plate(c,l,t,w,h,o.bg||'#FFF5DF',o.border||'#252D49');
  if(o.progress!=null){const bw=Math.round(w)-16;c.fillStyle='#D2B98C';c.fillRect(l+8,t+h-11,bw,5);c.fillStyle='#F4AB2D';c.fillRect(l+8,t+h-11,Math.round(bw*Math.max(0,Math.min(1,o.progress))),5);}
  const cy=t+(o.progress!=null?11:h/2);if(ic)PX.draw(c,ic,l+16,cy,1);
  c.fillStyle=o.color||'#151B30';c.textAlign='left';c.textBaseline='middle';c.fillText(text,l+11+(ic?16:0),cy+.5);c.textBaseline='alphabetic';c.restore();}
 const SPOTS={bench:{at:[4.8,.5,1.55],w:66,h:56,label:'COMPUTADOR',icon:'💻',tag:[4.8,.6,2.1]},cash:{at:[.36,4.26,.85],w:40,h:40,label:'FINANÇAS',icon:'🐷',tag:[.36,4.26,1.75]},clients:{at:[5.85,0,1.9],w:60,h:50,label:'CLIENTES',icon:'👥',tag:[5.9,0,2.9]}};
 const OFFICE_SPOTS={bench:SPOTS.bench,caderno:{at:[3.8,.52,.95],w:46,h:28,tag:[3.8,.5,1.4]},products:{at:[7.35,.3,1.05],w:54,h:70,label:'PRODUTOS',icon:'🏆',tag:[7.35,.3,2.45]},
  cash:{at:[.4,1.5,.32],w:44,h:46,label:'FINANÇAS',icon:'💰',tag:[.4,1.5,1.3]},
  quadro:{at:[3.3,0,2.45],w:66,h:54,label:'DESEMPENHO',icon:'📈',tag:[3.3,0,3.6]},
  nexus:{at:[6.3,0,2.5],w:54,h:42,label:'NEXUS',icon:'📱',tag:[6.3,0,3.55]},
  mural:{at:[4.9,0,2.62],w:70,h:48,label:'CLIENTES',icon:'👥',tag:[4.9,0,3.6]},
  stock:{at:[6.95,4.95,.45],w:84,h:72,label:'ESTOQUE',icon:'📦',tag:[6.95,4.95,1.6]},
  desk1:{at:[1.7,4.6,.9],w:84,h:84,label:'MESA 2',desk:0,tag:[1.7,4.3,2.6]},
  desk2:{at:[3.8,4.6,.9],w:84,h:84,label:'MESA 3',desk:1,tag:[3.8,4.3,2.6]},
  pebolim:{at:[4.3,6.85,.8],w:120,h:64,label:'PEBOLIM',icon:'⚽',quieto:true,tag:[4.3,6.6,1.9]}};
 const SPOTS3={bench:{...SPOTS.bench,at:[4.8,.5,1.35],w:70,h:46,tag:[4.8,.5,2.05]},cash:{...SPOTS.cash,at:[.42,4.02,.88],w:38,h:38,tag:[.42,4.02,1.75]},mural:{at:[4.8,.05,2.72],w:158,h:62,tag:[4.8,.05,3.7]},caderno:{at:[3.77,.5,.95],w:44,h:28,tag:[3.77,.5,1.4]},quadro:{at:[7.1,.5,1.42],w:88,h:60,tag:[7.1,.5,2.2]},livros:{at:[2.37,.67,.12],w:36,h:26,tag:[2.37,.67,.6]}};
 function spotsFor(s){if(s.office)return OFFICE_SPOTS;if(L3)return SPOTS3;if((s.stock||0)>0||s.crew)return {...SPOTS,stock:{at:[6.95,4.95,.45],w:84,h:72,label:'ESTOQUE',icon:'📦',tag:[6.95,4.95,1.6]}};return SPOTS;}
 function badge(c,x,y,icon,o={}){c.save();c.globalAlpha=o.alpha??1;plate(c,x-17,y-17,34,34,o.bg||'#FFF5DF',o.border||'#252D49');globalThis.PixelIcons?.draw(c,icon,x,y,2);c.restore();}
 function markers(c,s,t,v={}){const list=spotsFor(s),hov=v.hover||ROOM.perto,staff=s.team?.staff||[],T=s.team||{};
  for(const [key,sp] of Object.entries(list)){if(key==='bench'&&s.phase==='intro')continue;const p=P(...sp.tag),on=hov===key,bob=Math.round(Math.sin(t*2.4+p[0])*1.2)*2;
   if(sp.desk!=null){const person=staff[sp.desk],firstEmpty=staff.length;
    if(person){if(papoDe(s)?.a===person&&!commute(s)){const q=EQ[sp.desk].pos,z=q?P(q.x,q.y,2.35):p;plate(c,Math.round(z[0])-13,Math.round(z[1]+bob)-17,26,30,'#F4AB2D','#252D49');c.fillStyle='#151B30';c.fillRect(Math.round(z[0])-2,Math.round(z[1]+bob)-11,4,11);c.fillRect(Math.round(z[0])-2,Math.round(z[1]+bob)+3,4,4);}else if(on)pill(c,p[0],p[1],person.name+' · '+'★'.repeat(person.level),{bg:'#FFF5DF',border:'#252D49',font:'900 11px "Nunito Sans","Segoe UI",sans-serif',h:24});}
    else if(sp.desk===firstEmpty&&T.candidates){pill(c,p[0],p[1]+bob,'📬 2 CANDIDATOS',{bg:'#F4AB2D',border:'#C87516',font:'900 11px "Nunito Sans","Segoe UI",sans-serif',h:24});}
    else if(sp.desk===firstEmpty&&T.search){pill(c,p[0],p[1],'✉️ BUSCANDO…',{bg:'#FFF5DF',border:'#929C9D',font:'900 10px "Nunito Sans","Segoe UI",sans-serif',h:22});}
    else if(!L3){const X=Math.round(p[0]),Y=Math.round(p[1]+bob);plate(c,X-15,Y-15,30,30,'#8969DB','#60456F');c.fillStyle='#FFF5DF';c.fillRect(X-7,Y-2,14,4);c.fillRect(X-2,Y-7,4,14);if(on)pill(c,p[0],p[1]-32,'CONTRATAR');}
    continue;}
   if(L3)continue;if(on)pill(c,p[0],p[1]-2,sp.icon+' '+sp.label,{bg:'#FFF5DF',border:'#252D49',font:'900 11px "Nunito Sans","Segoe UI",sans-serif',h:24});
   else if(!sp.quieto)badge(c,p[0],p[1]+bob,sp.icon);}
  if(false){const n=Zap.perto(s);if(n){const p=P(7.82,.05,2.86);plate(c,Math.round(p[0])-9,Math.round(p[1])-9,18,18,'#D63C36','#FFF5DF');c.save();c.fillStyle='#fff';c.font='900 12px "Galmuri9",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(n,Math.round(p[0]),Math.round(p[1])+1);c.restore();}}
  if(s.phase==='intro'&&!L3){const p=P(4.9,2.05,2.35),b=Math.sin(t*4)*3;pill(c,p[0],p[1]+b,'CLIQUE NO COMPUTADOR',{bg:'#F4AB2D',border:'#C87516'});}}
 function bubbles(c,s,t,v){falaEq(c,s,t);
  const task=s.crew||s.job,research=RESEARCH.includes(s.phase);
  if(task&&(!L3||research||/ampaignWork/.test(s.phase||''))){const rate=task===s.job?(s.weekly?.effect?.workRate||1):1,ratio=Math.max(0,Math.min(1,((task.elapsed||0)+(s.weekly?(s.weekly.elapsed||0)/.4*rate:0))/(task.duration||1)));const at=s.crew?P(6.6,4.6,L3?2.7:1.6):L3?P(4.8,3.3,0):P(4.9,2.05,2.75);
   const msg=research?'PESQUISA '+Math.floor(ratio*100)+'%':s.crew?'MONTAGEM '+Math.floor(ratio*(s.crew.quantity||0))+'/'+(s.crew.quantity||0):/ampaignWork/.test(s.phase||'')?'CAMPANHA '+Math.floor(ratio*100)+'%':'DESENVOLVENDO '+Math.floor(ratio*100)+'%';pill(c,at[0],at[1],msg,{progress:ratio,h:28});}
  if(s.phase==='selling'&&(s.stock||0)===0&&(!L3||s.office)){const p=P(6.7,4.6,1.1);pill(c,p[0],p[1],'SEM ESTOQUE',{bg:'#D6534F',color:'#FFF5DF',border:'#913735'});}
  if(s.phase==='opportunity'){const p=P(4.8,.4,2.05),b=Math.sin(t*5)*2;pill(c,p[0],p[1]+b,'💬 NOVA PROPOSTA',{bg:'#9AD7FF',border:'#1676B9'});}
  if((v.saleFlash||0)>0){const p=P(4.15,.6,1.85),k=1-v.saleFlash;pill(c,p[0],p[1]-k*44,'+ R$ '+Math.round(v.saleValue||0).toLocaleString('pt-BR'),{bg:'#48B875',color:'#FFF5DF',border:'#267347',alpha:Math.min(1,v.saleFlash*2.5),font:'900 13px "Nunito Sans","Segoe UI",system-ui,sans-serif'});}
  if((v.reviewFlash||0)>0){const n=Math.max(0,Math.min(5,Math.round(v.reviewStars||0))),p=P(4.2,1,2.25);pill(c,p[0],p[1]-(1-v.reviewFlash)*30,'★'.repeat(n)+'☆'.repeat(5-n),{color:'#C87516',alpha:Math.min(1,v.reviewFlash*2.5),font:'900 13px "Nunito Sans","Segoe UI",system-ui,sans-serif'});}
 }

 /* ---------- clique ---------- */
 /* 1.61 · objetos do quarto: gato, cortina, relógio e cama */
 const ROOM={mexe:{},curtain:false,cp:0,petT:null,petReq:0,plus:false,walkReq:0,walkT:null,sleepReq:0,sleepT:null,sleepBack:false,sleepRet:'',sleepRT:null,phone:false,anda:null,perto:null,caixas:0};
 const BDOOR={x:.3,y:2.65};
 // 1.63 · cama: anda até a cama, dorme e, se o dia virou, a volta é a mesma da manhã (commute); senão volta sozinho
function sleepWalk(t){if(ROOM.sleepReq){ROOM.sleepT=t;ROOM.sleepReq=0;ROOM.sleepRet='';ROOM.sleepRT=null;ROOM.sleepBack=false;}if(ROOM.sleepT==null)return -1;const e=t-ROOM.sleepT;if(ROOM.sleepRet==='game'){ROOM.sleepT=null;ROOM.sleepRet='';return -1;}if(ROOM.sleepRet==='self'){if(ROOM.sleepRT==null)ROOM.sleepRT=t;const b=(t-ROOM.sleepRT)/1.2;ROOM.sleepBack=true;if(b<1)return Math.max(.001,1-b);ROOM.sleepT=null;ROOM.sleepRet='';ROOM.sleepBack=false;return -1;}return e<1.2?Math.max(.001,e/1.2):1;}
function bankWalk(t){if(ROOM.walkReq){ROOM.walkT=t;ROOM.walkReq=0;}if(ROOM.walkT==null)return -1;return Math.max(.001,Math.min(1,(t-ROOM.walkT)/1.25));}
 // 1.66 · celular em cima da mesa
function wallClock(g,s){const w=s.weekly,h=w&&w.stage==='work'?8+((w.minute||0)+Math.min(1,(w.elapsed||0)/.4))*10/60:hourOf(s)+(w?0:0),cx=Math.round(AX+4.775*16),cy=AY-36,hand=(a,n,c)=>{for(let i=1;i<=n;i++)F(g,cx+Math.round(Math.sin(a)*i),cy-Math.round(Math.cos(a)*i),1,1,c);};hand(h/12*Math.PI*2,2,'#9F3C20');hand((h%1)*Math.PI*2,3,'#252D49');F(g,cx,cy,1,1,'#252D49');}
function deskPhone(g,t){const [px,py]=A(5.7,1.0,.8),x=Math.round(px),y=Math.round(py);F(g,x,y,5,7,'#151B30');F(g,x+1,y+1,3,4,'#252D49');F(g,x+2,y+6,1,1,'#929C9D');if(Math.floor(t*1.5)%2)F(g,x+1,y+1,3,1,'#9AD7FF');}
function phoneHit(x,y){if(L3){const p=P(5.92,.8,.92);return Math.abs(x-p[0])<13&&Math.abs(y-p[1])<14;}const X=x/K,Y=y/K,[px,py]=A(5.7,1.0,.8);return X>px-4&&X<px+10&&Y>py-5&&Y<py+11;}
function decorHit(x,y){if(L3){const em=(a,b)=>{const p=P(...a),q=P(...b);return x>Math.min(p[0],q[0])&&x<Math.max(p[0],q[0])&&y>Math.min(p[1],q[1])&&y<Math.max(p[1],q[1]);},k=P(6.92,.1,2.72);if(Math.hypot(x-k[0],y-k[1])<15)return 'clock';if(em([7.2,.05,2.87],[7.84,.05,2.08]))return 'calendario';const G=globalThis.LowPoly.onde?.()||{x:2.15,y:5.7,z:.64},g=globalThis.LowPoly.projeta(G.x,G.y,G.z+.22,760,520);if(Math.abs(x-g[0])<28&&Math.abs(y-g[1])<17)return 'cat';if(em([7.05,5.4,1.35],[7.75,6.8,.05]))return 'tv';if(em([6.1,6.95,.55],[7.05,6.95,-.1]))return 'pufe';if(em([.1,.8,1.7],[1.05,.8,0]))return 'planta';if(em([.15,.1,3.62],[7.85,.1,3.3]))return 'luz';if(em([.3,.1,3.15],[3.08,.1,1.25]))return 'curtain';if(em([0,4.75,.75],[3.25,7.15,.4]))return 'bed';return null;}const X=x/K,Y=y/K;if(Math.hypot(X-(AX+4.775*16),Y-(AY-36))<6)return 'clock';const [cx,cy]=A(2.3,5.55,.66);if(X>cx-12&&X<cx+10&&Y>cy-15&&Y<cy+2)return 'cat';
  if(X>AX+.7*16-9&&X<AX+2.6*16+9&&Y>AY-42&&Y<AY-6)return 'curtain';const b0=A(0,4.75,.6),b1=A(3.1,7.05,0);if(X>b0[0]&&X<b1[0]&&Y>b0[1]-6&&Y<b1[1])return 'bed';return null;}
 function curtainPx(g){const tg=ROOM.curtain?1:0;ROOM.cp+=(tg-ROOM.cp)*.18;if(Math.abs(tg-ROOM.cp)<.01)ROOM.cp=tg;const p=ROOM.cp;if(p<.02)return;const L=AX+.7*16-8,R=AX+2.6*16+8,w=Math.round(((R-L)/2-7)*p);
  for(const side of [0,1]){const ww=7+w,x=side?Math.round(R-ww):Math.round(L);F(g,x,AY-40,ww,32,'#DD5D2D');for(let k=1;k<ww;k+=2)F(g,x+k,AY-40,1,32,'#9F3C20');F(g,x,AY-9,ww,1,'#9F3C20');}}
 function catHeart(g,t){if(ROOM.petReq){ROOM.petT=t;ROOM.petReq=0;}const e=t-(ROOM.petT??-9);if(e<0||e>1.6)return;if(e>1.25&&Math.floor(e*20)%2)return;const [sx0,sy0]=A(2.3,5.55,.66),sx=Math.round(sx0),y=Math.round(sy0-20-e*9);
  ['.##.##.','#######','#######','.#####.','..###..','...#...'].forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='#')F(g,sx-4+i,y+j,1,1,'#E36C3E');}));F(g,sx-3,y+1,1,1,'#F5C1C4');
  if(ROOM.plus){F(g,sx+5,y+2,3,1,'#97B12B');F(g,sx+6,y+1,1,3,'#97B12B');}}
 function hit(s,x,y){if(s.office&&ESP.pos){const a=P(ESP.pos.x,ESP.pos.y,.95);if(Math.abs(x-a[0])<17&&Math.abs(y-a[1])<34)return 'espia';}if(EST){const k=estagioHit(x,y);return k==='caderno'?'bench':null;}if(!s.office&&!ROOM.phone&&phoneHit(x,y))return 'phone';let best=null,score=1e9;for(const [key,sp] of Object.entries(spotsFor(s))){if(key==='bench'&&s.phase==='intro'&&false)continue;const p=P(...sp.at),dx=Math.abs(x-p[0])/(sp.w/2),dy=Math.abs(y-p[1])/(sp.h/2);if(dx<=1&&dy<=1&&dx+dy<score){best=key;score=dx+dy;}}return best||(s.office?null:decorHit(x,y));}
 /* ---------- estágio: você num aquário de vidro dentro do escritório da Atlas ---------- */
 const ES_SEAT={x:4.1,y:2.45},ES_BOSS={x:6.0,y:2.85};
 const ES_SPOTS={caderno:{at:[3.05,1.5,.85],w:60,h:42},monitor:{at:[4.1,.95,1.45],w:72,h:60},prancheta:{at:[1.4,4.1,1.05],w:108,h:90},quadro:{at:[7.0,.7,1.5],w:90,h:96}};
 const ES_K={boss:{shirt:'#F3E3BD',hair:'#929C9D',skin:'#E8B991',pants:'#4B3020'},cols:[{shirt:'#1676B9',hair:'#4B3020',skin:'#BB805A'},{shirt:'#cc79a7',hair:'#754630',skin:'#EFC9A7'},{shirt:'#607A11',hair:'#C99B4B',skin:'#E8B991'},{shirt:'#A96F50',hair:'#4B3020',skin:'#9A704C'}]};
 const ES_DESKS=[{x:-2.3,y:2.7,k:0},{x:-2.3,y:6.3,k:1},{x:10.2,y:4.6,k:2}];
 let ESL=null,ESW=null;
 function esStatic(){if(ESL)return ESL;const [k,g]=mk(AW,AH);
  // piso do escritório aberto, em volta do aquário
  F(g,0,0,AW,AH,'#D5D9D8');for(let x=AX%16-16;x<AW;x+=16)F(g,x,0,1,AH,'#C4CAC9');for(let y=AY%16-16;y<AH;y+=16)F(g,0,y,AW,1,'#C4CAC9');
  // parede do fundo do escritório, com janelões
  F(g,0,0,AW,AY-4,'#F3E3BD');F(g,0,AY-6,AW,2,'#B4BBBB');
  for(const [a,b] of [[4,52],[200,250]]){F(g,a-2,4,b-a+4,AY-14,'#505C60');for(let i=0;i<AY-18;i++)F(g,a,6+i,b-a,1,mix('#83C4D6','#F3E3BD',i/(AY-18)));
   for(let x=a;x<b;){const w=4+((x*7)%6),hh=6+((x*13)%12);F(g,x,AY-12-hh,Math.min(w,b-x),hh,'#929C9D');x+=w+1;}F(g,(a+b)/2-1,6,2,AY-18,'#505C60');F(g,a+2,7,6,1,'#FFF5DF');F(g,a+2,8,1,5,'#FFF5DF');}
  // mesas dos colegas fora do aquário
  for(const d of ES_DESKS){B(g,d.x-1,d.y-1.5,.72,2,.85,.06,'#F3E3BD');for(const dx of [.05,1.88])F(g,A(d.x-1+dx,d.y-.7)[0],A(d.x,d.y-.65,.72)[1],2,9,'#717C7F');
   const [mx,my]=A(d.x-.5,d.y-1.35,.78);F(g,mx,my-13,16,12,'#252D49');F(g,mx+7,my-1,2,2,'#252D49');B(g,d.x-.35,d.y-1.05,.78,.6,.2,.03,'#F3E3BD',{edge:false});}
  {const d=B(g,9.0,.5,0,.42,.42,.9,'#FFF5DF');B(g,9.06,.56,.9,.3,.3,.42,'#9AD7FF',{top:'#9AD7FF'});F(g,d.x0+2,d.mid+3,3,2,'#717C7F');}
  for(const x of [10.0,10.8]){const d=B(g,x,.35,0,.75,.55,1.15,'#929C9D');for(const z of [.35,.75])F(g,d.x0+3,A(x,.9,z)[1],d.x1-d.x0-6,1,'#505C60');}
  plantPot(g,-3.3,7.7,true,'#F3E3BD');plantPot(g,11.4,7.6,false,'#F3E3BD');
  // o aquário: carpete por dentro
  F(g,AX,AY,128,128,'#616C6F');for(let y=0;y<128;y+=4)for(let x=(y>>2)%2*2;x<128;x+=4)F(g,AX+x,AY+y,1,1,'#505C60');
  F(g,AX,AY,128,3,'rgba(21,27,48,.25)');F(g,AX,AY,3,128,'rgba(21,27,48,.18)');
  // arquivo, plantas e lixeira
  {const d=B(g,.12,.25,0,.7,.55,1.05,'#929C9D');for(const z of [.35,.75])F(g,d.x0+3,A(.12,.8,z)[1],d.x1-d.x0-6,1,'#505C60');}
  plantPot(g,.45,7.45,true,'#F3E3BD');plantPot(g,7.55,7.45,true,'#F3E3BD');B(g,5.75,1.55,0,.3,.3,.4,'#717C7F');
  // sua mesa: monitor, teclado, caderno, caneca e porta-lápis
  B(g,2.55,.7,.72,3.1,1.2,.07,'#F3E3BD');for(const dx of [.05,3.0])F(g,A(2.55+dx,1.9)[0],A(2.55,1.9,.72)[1],2,9,'#717C7F');
  {const [mx,my]=A(3.6,.85,.78);F(g,mx,my-13,16,12,'#252D49');F(g,mx+7,my-1,2,2,'#252D49');}
  B(g,3.78,1.3,.78,.65,.22,.03,'#F3E3BD',{edge:false});for(let i=0;i<5;i++)F(g,A(3.82+i*.12,1.33,.82)[0],A(3.82,1.33,.82)[1],1,2,'#C4CAC9');
  B(g,2.78,1.28,.78,.5,.38,.05,'#252D49');F(g,A(3.12,1.28)[0],A(3.12,1.28,.83)[1],1,7,'#F49A70');
  B(g,5.15,.95,.78,.22,.22,.2,'#F49A70');F(g,A(5.2,1.0)[0],A(5.2,1.0,.98)[1],3,1,'#714C31');
  B(g,4.9,1.45,.78,.4,.16,.02,'#505C60',{edge:false});F(g,A(4.92,1.5)[0],A(4.92,1.5,.82)[1],5,1,'#E36C3E');
  // prancheta de desenho com a planta azul
  for(const [x,y] of [[.62,4.55],[2.08,4.55]]){const [sx,sy]=A(x,y);F(g,sx,sy-14,2,14,'#3F4C3A');}
  {const [x0,top]=A(.5,3.45,1.1),[x1,bot]=A(2.3,4.6,.95);F(g,x0,top,x1-x0,bot-top,'#7E5536');F(g,x0+1,top+1,x1-x0-2,bot-top-3,'#B58A61');
   F(g,x0+3,top+2,x1-x0-6,bot-top-8,'#20566F');for(let x=x0+6;x<x1-4;x+=4)F(g,x,top+3,1,bot-top-10,'#3983A3');for(let y=top+5;y<bot-7;y+=4)F(g,x0+4,y,x1-x0-8,1,'#3983A3');
   F(g,x0+8,top+6,8,8,'#84CDFE');F(g,x0+9,top+7,6,6,'#20566F');F(g,x0+17,top+6,8,8,'#84CDFE');F(g,x0+18,top+7,6,6,'#20566F');F(g,x0+3,bot-5,x1-x0-6,2,'#65432B');}
  // quadro de cortiça no cavalete
  for(const x of [6.4,7.5]){const [sx,sy]=A(x,.75);F(g,sx,sy-30,2,30,'#3F4C3A');}
  {const [x0,top]=A(6.2,.7,2.25),[x1,bot]=A(7.8,.7,.8);F(g,x0,top,x1-x0,bot-top,'#7E5536');F(g,x0+2,top+2,x1-x0-4,bot-top-4,'#AC9965');
   for(let k=0;k<40;k++)F(g,x0+3+((k*7)%(x1-x0-6)),top+3+((k*11)%(bot-top-6)),1,1,'#AC9965');
   for(let j=0;j<3;j++)for(let i=0;i<3;i++)F(g,x0+4+i*6,top+4+j*5,5,4,(i+j)%2?'#D5D9D8':'#D7C79A');F(g,x0+11,top+9,3,3,'#f0e442');
   [['#E3CEA5',x1-9,top+3],['#84CDFE',x1-9,top+10],['#cc79a7',x0+3,bot-8]].forEach(([c2,x,y])=>{F(g,x,y,6,6,c2);F(g,x+2,y,2,1,'#9F3C20');});}
  // paredes de vidro: fundo, laterais e porta
  {const y0=AY-43;F(g,AX-6,y0,140,43,'rgba(200,232,246,.30)');F(g,AX-6,AY-27,140,7,'rgba(255,255,255,.55)');
   const LT={A:['.X.','X.X','XXX','X.X','X.X'],T:['XXX','.X.','.X.','.X.','.X.'],L:['X..','X..','X..','X..','XXX'],S:['.XX','X..','.X.','..X','XX.']};
   [...'ATLAS'].forEach((ch,i)=>LT[ch].forEach((row,j)=>[...row].forEach((p,k2)=>{if(p==='X')F(g,AX+50+i*5+k2,AY-26+j,1,1,'#E36C3E');})));
   for(let k=0;k<=4;k++)F(g,AX-6+k*35,y0,2,43,'#505C60');F(g,AX-6,y0,140,3,'#505C60');F(g,AX-6,AY-3,140,3,'#505C60');
   for(const x of [AX+14,AX+84])for(let i=0;i<14;i++)F(g,x+i,y0+20-i,2,1,'rgba(255,255,255,.4)');}
  for(const [x,c2] of [[AX-6,'#505C60'],[AX+128,'#252D49']]){F(g,x,AY-43,6,171,'rgba(200,232,246,.45)');F(g,x,AY-43,2,171,c2);F(g,x+4,AY-43,2,171,c2);for(let y=AY;y<AY+128;y+=32)F(g,x,y,6,2,c2);}
  {const [,dy]=A(8,5.6);F(g,AX+128,dy,6,24,'#D5D9D8');F(g,AX+128,dy,6,2,'#505C60');F(g,AX+128,dy+22,6,2,'#505C60');F(g,AX+131,dy+10,2,4,'#C4CAC9');}
  return (ESL=k);}
 function esMark(g,t,key){const sp=ES_SPOTS[key];if(!sp)return;const [cx,cy]=A(...sp.at),w=Math.round(sp.w/K/2),h=Math.round(sp.h/K/2),p=Math.floor(t*3)%2,o=p?1:0,C='#F49A70',D='#151B30';
  for(const [sx,sy] of [[-1,-1],[1,-1],[-1,1],[1,1]]){const x=cx+sx*(w+o),y=cy+sy*(h+o);F(g,sx<0?x:x-5,y,6,2,C);F(g,x-(sx<0?0:1),sy<0?y:y-5,2,6,C);}
  const by=cy-h-12-Math.round(Math.abs(Math.sin(t*5))*4);
  for(let i=0;i<6;i++){F(g,cx-6+i,by+i+1,13-i*2,1,D);}for(let i=0;i<5;i++)F(g,cx-4+i,by+i+1,9-i*2,1,C);F(g,cx-3,by-6,7,7,D);F(g,cx-2,by-5,5,6,C);}
 function estagio(c,s,t,v={}){if(typeof document==='undefined'||!document.createElement)return;L3=!!globalThis.LowPoly;SALA3='atlas';
  if(L3){c.save();c.imageSmoothingEnabled=true;c.clearRect(0,0,width,height);globalThis.LowPoly.quarto(c,width,height,{sala:'atlas',t,sky:skyAt(11),hour:11,clock:11,curtain:0,who:{modo:'fora'},cor:colors(s),caixas:0,alvo:v.target,aberto:v.open,semChefe:!!v.noBoss,fala:!!v.talk});c.restore();if(v.target&&!v.open)marca3D(c,t,v.target);return;}
 if(!ESW)ESW=mk(AW,AH);const g=ESW[1];g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,AW,AH);g.drawImage(esStatic(),0,0);
  // telas: a sua acende quando está em uso; as dos colegas piscam
  {const [mx,my]=A(3.6,.85,.78),on=v.open==='monitor'||v.target==='monitor';F(g,mx+1,my-12,14,9,on?'#252D49':'#252D49');if(on){F(g,mx+2,my-11,12,2,'#363F5C');F(g,mx+2,my-8,8,1,'#F3E3BD');F(g,mx+2,my-6,10,1,'#F3E3BD');F(g,mx+2,my-4,6,1,'#F49A70');}}
  ES_DESKS.forEach((d,i)=>{const [mx,my]=A(d.x-.5,d.y-1.35,.78);F(g,mx+1,my-12,14,9,'#252D49');F(g,mx+2,my-11,4+((Math.floor(t*2)+i)%3)*3,1,'#9AD7FF');F(g,mx+2,my-9,7,1,'#9AD7FF');});
  const items=[];
  ES_DESKS.forEach((d,i)=>items.push({y:d.y,d:()=>{person(g,ES_K.cols[d.k],d.x,d.y,'up',Math.floor(t*(6+i)+i*3)%2?1:2,false,3);chairBack(g,d.x,d.y,'#505C60');}}));
  items.push({y:ES_SEAT.y,d:()=>{person(g,colors(s),ES_SEAT.x,ES_SEAT.y,'up',v.open?(Math.floor(t*9)%2?1:2):0,false,3);chairBack(g,ES_SEAT.x,ES_SEAT.y,'#505C60');}});
  if(!v.noBoss)items.push({y:ES_BOSS.y,d:()=>{const lift=v.talk&&Math.floor(t*5)%2?1:0;person(g,ES_K.boss,ES_BOSS.x,ES_BOSS.y,'left',0,false,lift);const [sx,sy]=A(ES_BOSS.x,ES_BOSS.y);
   const x0=Math.round(sx)-9+1,y0=Math.round(sy)-25-lift+1;F(g,x0+6,y0+11,1,5,'#9F3C20');F(g,x0+6,y0+11,2,1,'#9F3C20');F(g,x0+4,y0+5,3,1,'#505C60');F(g,x0+4,y0+6,1,1,'#505C60');}});
  items.sort((p,q)=>p.y-q.y).forEach(i=>i.d());
  if(v.target&&!v.open)esMark(g,t,v.target);
  c.save();c.imageSmoothingEnabled=false;c.clearRect(0,0,width,height);c.drawImage(ESW[0],0,0,AW*K,AH*K);c.restore();}
 function marca3D(c,t,key){const sp=ES_SPOTS[key];if(!sp)return;const [cx,cy]=P(...sp.at),y=Math.round(cy-sp.h/2-26-Math.abs(Math.sin(t*5))*12),x=Math.round(cx);
  const f=(a,b)=>{c.fillStyle=b;c.beginPath();[[-9-a,-22-a],[9+a,-22-a],[9+a,-a],[20+a*2,-a],[0,22+a*1.5],[-20-a*2,-a],[-9-a,-a]].forEach(([p,q],i)=>i?c.lineTo(x+p,y+q):c.moveTo(x+p,y+q));c.closePath();c.fill();};f(4,'#151B30');f(0,'#F49A70');c.fillStyle='#FFC9A0';c.fillRect(x-9,y-22,5,20);}
 function estagioHit(x,y){for(const [key,sp] of Object.entries(ES_SPOTS)){const p=P(...sp.at);if(Math.abs(x-p[0])<=sp.w/2&&Math.abs(y-p[1])<=sp.h/2)return key;}return null;}
 const estagioHead=()=>P(ES_BOSS.x,ES_BOSS.y,2.3);
 /* 1.56 · o estágio roda no jogo de verdade: a sala vira o aquário e o Otávio fica ao lado, na mesma arte */
 let EST=null;
 function setEstagio(o){EST=o||null;}
 function boss(c,t,talk){if(globalThis.LowPoly){globalThis.LowPoly.chefe(c,t,talk);return;}const [k,g]=mk(20,30);g.imageSmoothingEnabled=false;const lift=talk&&Math.floor(t*5)%2?1:0;O(g,10,28,7,2,'rgba(32,22,44,.3)');g.drawImage(charSprite(ES_K.boss,'left',0,false),1,3-lift);F(g,8,15-lift,1,5,'#9F3C20');F(g,8,15-lift,2,1,'#9F3C20');F(g,6,9-lift,3,1,'#3F4C3A');F(g,6,10-lift,1,1,'#3F4C3A');const W=c.canvas.width,H=c.canvas.height;c.imageSmoothingEnabled=false;c.clearRect(0,0,W,H);const sc=Math.floor(Math.min(W/20,H/30));c.drawImage(k,Math.round((W-20*sc)/2),H-30*sc,20*sc,30*sc);}
 return {cores:colors,width,height,render,actors,headphones:gadget,project:P,hit,spots:SPOTS,estagio,estagioHit,estagioHead,setEstagio,boss,fichaEq,rostos:VIZ,jogo:()=>{JOGO=performance.now()/1000+14;FALA.prox=0;},room:ROOM,usaEm,lowPoly:()=>L3&&!SALA3};
})();
if(typeof module!=='undefined')module.exports=PilotWorld;
