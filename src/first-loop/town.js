/* Bairro do fim de semana (0.85): vida fora da startup, em clima cozy.
   Casa, rua com praça, Bar da Praça e Galeria do Bairro em isométrico vetorial, com luz que muda ao longo do dia.
   Conversas com retrato, amizades, celular (mãe, convites e loja online), gato, planta, diário do dia e três minigames.
   Só altera a partida via api.act({type:'life'|'weekendSales', ...}); o resto é estado local da visita. */
const Town=(()=>{
 const TX=30,TY=15,TZ=34;
 const P=(x,y,z=0)=>[x*16,y*16-z*12];
 const inv=(sx,sy)=>[sx/16,sy/16];
 const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
 const mix=(a,b,t)=>'#'+rgb(a).map((v,i)=>Math.round(v+(rgb(b)[i]-v)*Math.max(0,Math.min(1,t))).toString(16).padStart(2,'0')).join('');
 const lit=(c,t)=>mix(c,'#fff4dc',t),dk=(c,t)=>mix(c,'#1d1530',t);
 const esc=s=>String(s).replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[ch]);
 const money=v=>'R$ '+Math.round(v).toLocaleString('pt-BR');
 const hhmm=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(Math.floor(m%60)).padStart(2,'0');
 const FONT='"Nunito Sans","Segoe UI",system-ui,sans-serif';
 const START=10*60,LIMIT=23*60,DAYLEN=LIMIT-START;
 const OUTFITS={basic:{name:'Camiseta lisa',shirt:'#8A6AA5',price:0},tee:{name:'Camiseta laranja',shirt:'#F49A70',price:60},hoodie:{name:'Moletom roxo',shirt:'#8A6AA5',price:120,hood:true},jacket:{name:'Jaqueta jeans',shirt:'#1676B9',trim:'#9AD7FF',price:180},
  // 2.30 · mais roupas e os acessórios
  listrada:{name:'Camiseta listrada',shirt:'#FFF3D6',listra:'#E2503F',price:90},time:{name:'Camisa do time da rua',shirt:'#F4C53D',faixa:'#2F8F5C',pants:'#2F5FA8',price:110},florida:{name:'Camisa florida',shirt:'#1F8A8A',flor:true,gola:'#FFF3D6',pants:'#C9A56A',price:160},colete:{name:'Camisa com colete',shirt:'#FFF3D6',colete:'#7A6A3A',longa:true,price:190},social:{name:'Camisa com gravata',shirt:'#DCE6F2',gravata:'#C8324E',longa:true,pants:'#2B3145',price:240}};
 const ACES={escuros:{name:'Óculos escuros',price:80},bone:{name:'Boné laranja',price:50}},CORTES=[['spike','Espetado'],['short','Curto'],['curly','Cacheado'],['long','Comprido'],['bun','Coque'],['bald','Careca']];
 const PRIZES=[{id:'chaveiro',name:'Chaveiro de dado',col:'#F4AB2D',r:10,tol:20},{id:'gato',name:'Pelúcia de gato',col:'#616C6F',r:16,tol:26},{id:'pato',name:'Patinho de borracha',col:'#FFD477',r:13,tol:22},{id:'fone',name:'Mini fone',col:'#8A6AA5',r:13,tol:16},{id:'robo',name:'Robozinho',col:'#929C9D',r:14,tol:18}];

 /* ---------- luz do dia ---------- */
 const KEYS=[[600,{sky:['#8fd0f5','#e3f4fb'],tint:[255,255,255,0],night:0}],[930,{sky:['#8fd0f5','#e3f4fb'],tint:[255,255,255,0],night:0}],[1000,{sky:['#a3d0ec','#fbecd0'],tint:[255,214,150,.06],night:0}],[1060,{sky:['#f4a970','#fddcb8'],tint:[255,160,70,.14],night:0}],[1140,{sky:['#6f62b0','#f09a86'],tint:[90,60,140,.24],night:.5}],[1230,{sky:['#1d2350','#3a3f7a'],tint:[20,25,70,.44],night:1}],[1400,{sky:['#141a3e','#2d3266'],tint:[15,18,55,.5],night:1}]];
 // 1.77 · luz por material (etapa 6): sem filtro de cor sobre tudo; cada pixel desce ou sobe dentro da própria família
 const LUZ=(()=>{const T=[[154,215,255,0],[65,173,251,0],[22,118,185,0],[195,214,90,1],[136,165,27,1],[82,107,13,1],[242,238,131,2],[223,220,33,2],[167,165,26,2],[255,212,119,3],[244,171,45,3],[200,117,22,3],[244,154,112,4],[221,93,45,4],[159,60,32,4],[255,245,223,5],[243,227,189,5],[210,185,140,5],[181,138,97,6],[126,85,54,6],[75,48,32,6],[131,196,214,7],[57,131,163,7],[32,86,111,7],[132,145,122,8],[63,76,58,8],[38,48,39,8],[215,199,154,9],[172,153,101,9],[117,97,61,9],[70,81,111,10],[37,45,73,10],[21,27,48,10],[242,154,145,11],[214,83,79,11],[145,55,53,11],[201,172,221,12],[152,118,183,12],[96,69,111,12],[213,217,216,13],[146,156,157,13],[80,92,96,13],[245,217,154,14],[201,155,75,14],[128,92,45,14],[245,193,196,15],[217,133,150,15],[147,78,101,15],[165,230,181,16],[72,184,117,16],[38,115,71,16],[196,174,255,17],[137,105,219,17],[81,58,155,17],[246,217,189,18],[232,185,145,18],[188,134,98,18],[223,167,126,19],[187,128,90,19],[134,83,55,19],[169,111,80,20],[117,70,48,20],[73,45,37,20]],FAM=[[[154,215,255],[65,173,251],[22,118,185]],[[195,214,90],[136,165,27],[82,107,13]],[[242,238,131],[223,220,33],[167,165,26]],[[255,212,119],[244,171,45],[200,117,22]],[[244,154,112],[221,93,45],[159,60,32]],[[255,245,223],[243,227,189],[210,185,140]],[[181,138,97],[126,85,54],[75,48,32]],[[131,196,214],[57,131,163],[32,86,111]],[[132,145,122],[63,76,58],[38,48,39]],[[215,199,154],[172,153,101],[117,97,61]],[[70,81,111],[37,45,73],[21,27,48]],[[242,154,145],[214,83,79],[145,55,53]],[[201,172,221],[152,118,183],[96,69,111]],[[213,217,216],[146,156,157],[80,92,96]],[[245,217,154],[201,155,75],[128,92,45]],[[245,193,196],[217,133,150],[147,78,101]],[[165,230,181],[72,184,117],[38,115,71]],[[196,174,255],[137,105,219],[81,58,155]],[[246,217,189],[232,185,145],[188,134,98]],[[223,167,126],[187,128,90],[134,83,55]],[[169,111,80],[117,70,48],[73,45,37]]],NO2=[37,45,73],NO3=[21,27,48],SOL1=[255,212,119],CEU1=[154,215,255],near=new Map();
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
 function light(min){return lightRaw(Math.floor(min/15)*15);}
 function lightRaw(min){let a=KEYS[0],b=KEYS[KEYS.length-1];for(let i=0;i<KEYS.length-1;i++)if(min>=KEYS[i][0]&&min<=KEYS[i+1][0]){a=KEYS[i];b=KEYS[i+1];break;}
  const t=b[0]===a[0]?0:(min-a[0])/(b[0]-a[0]),A=a[1],B=b[1];
  return {sky:[mix(A.sky[0],B.sky[0],t),mix(A.sky[1],B.sky[1],t)],tint:A.tint.map((v,i)=>v+(B.tint[i]-v)*t),night:A.night+(B.night-A.night)*t,dusk:Math.max(0,1-Math.abs(min-1080)/170)};}

 /* ---------- primitivas ---------- */
 let c;
 function path(pts){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();}
 function poly(pts,fill,stroke,lw=1){path(pts);if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.lineJoin='round';c.stroke();}}
 const fY=(y,x0,x1,z0,z1)=>[P(x0,y,z0),P(x1,y,z0),P(x1,y,z1),P(x0,y,z1)];
 const fX=(x,y0,y1,z0,z1)=>[P(x,y0,z0),P(x,y1,z0),P(x,y1,z1),P(x,y0,z1)];
 const fZ=(z,x0,x1,y0,y1)=>[P(x0,y0,z),P(x1,y0,z),P(x1,y1,z),P(x0,y1,z)];
 function box(x,y,z,w,d,h,col,o={}){const st=o.stroke===false?null:(o.line||dk(col,.45));
  poly(fY(y+d,x,x+w,z,z+h),o.left||lit(col,.04),st);poly(fX(x+w,y,y+d,z,z+h),o.right||dk(col,.2),st);poly(fZ(z+h,x,x+w,y,y+d),o.top||lit(col,.2),st);
  if(st&&o.hi!==false&&h>.03)line([P(x,y+d,z+h),P(x+w,y+d,z+h),P(x+w,y,z+h)],'rgba(255,250,235,.34)',1);}
 // traço solto, sombra de contato no chão (em coordenadas do mundo) e elipse com contorno
 function line(pts,col,lw=1){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.lineJoin='round';c.stroke();}
 function shade(x,y,r,a=.16){const [sx,sy]=P(x,y),rr=r*TX*1.42;c.save();c.translate(sx,sy);c.scale(1,.5);const g=c.createRadialGradient(0,0,0,0,0,rr);g.addColorStop(0,'rgba(21,27,48,'+a+')');g.addColorStop(.55,'rgba(21,27,48,'+a*.6+')');g.addColorStop(1,'rgba(21,27,48,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,rr,0,Math.PI*2);c.fill();c.restore();}
 function oval(x,y,rx,ry,fill,stroke,lw=1,rot=0){c.beginPath();c.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),rot,0,Math.PI*2);if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke();}}
 function circle(x,y,r,fill,stroke,lw=1){c.beginPath();c.arc(x,y,Math.max(.1,r),0,Math.PI*2);if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke();}}
 function ellipse(x,y,rx,ry,fill){c.beginPath();c.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,0,Math.PI*2);c.fillStyle=fill;c.fill();}
 function rrect(x,y,w,h,r,fill,stroke,lw=1.5){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke();}}
 function glow(x,y,r,col,a=1){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=a;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();c.restore();}
 function label(x,y,text,o={}){const PX=window.PixelIcons,m=/^(\p{Extended_Pictographic}\uFE0F?)\s*/u.exec(text),ic=m&&PX?.keyOf(m[1]);if(ic)text=text.slice(m[0].length);c.save();c.font=(o.weight||800)+' '+(o.size||11)+'px '+FONT;const w=Math.round(c.measureText(text).width+18+(ic?15:0)),l=Math.round(x-w/2),t=Math.round(y-12),q=(X,Y,W,H,f)=>{c.fillStyle=f;c.fillRect(X,Y,W,H);};c.globalAlpha=o.alpha??1;q(l+3,t+3,w,24,'rgba(21,27,48,.35)');q(l+2,t,w-4,24,o.border||'#252D49');q(l,t+2,w,20,o.border||'#252D49');q(l+2,t+2,w-4,20,o.bg||'#FFF5DF');if(ic)PX.draw(c,ic,l+14,t+12,1);c.fillStyle=o.color||'#151B30';c.textAlign='left';c.textBaseline='middle';c.fillText(text,l+9+(ic?15:0),t+12.5);c.restore();c.textAlign='left';c.textBaseline='alphabetic';}
 function emoji(x,y,ch,size=14,a=1){c.save();c.globalAlpha=a;if(window.PixelIcons?.draw(c,ch,x,y,Math.max(1,Math.round(size/12)))){c.restore();return;}c.font=size+'px "Segoe UI Emoji","Apple Color Emoji",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(ch,x,y);c.restore();}

 /* ---------- gente ---------- */
 // k: shirt, pants, skin, hair, style ('short'|'long'|'bun'|'cap'|'curly'|'bald'), trim, hood, apron
 function person(sx,sy,k,t,o={}){const walking=!!o.walking,face=o.face||1,s=o.scale||1.12;c.save();c.translate(sx,sy);c.scale(s*face,s);
  const shirt=k.shirt||'#8A6AA5',skin=k.skin||'#E8B991',pants=k.pants||'#4B3020',ink=dk(shirt,.5),sk=dk(skin,.4),hair=k.hair||'#4B3020',hd=dk(hair,.4),st=k.style||'short';
  ellipse(0,0,12,4.8,'rgba(20,12,30,.14)');ellipse(0,0,8,3.1,'rgba(20,12,30,.18)');const sw=walking?Math.sin(t*11):0,bob=walking?Math.abs(Math.sin(t*11))*1.5:Math.sin(t*2.2)*.6;
  // pernas e tênis arredondados
  for(const [lx,dir] of [[-6,1],[1,-1]]){const ox=sw*1.8*dir,lift=walking?Math.max(0,sw*dir)*2.2:0;rrect(lx+ox,-17-bob,5,15+bob-lift,2,pants,dk(pants,.45),.8);rrect(lx+ox-.5,-3.8-lift,6.8,4,1.9,k.shoes||'#4B3020');c.fillStyle='rgba(255,255,255,.55)';c.fillRect(lx+ox+.2,-1.1-lift,5.6,.9);}
  c.translate(0,-bob);
  const arm=(side,rot,shadeArm)=>{c.save();c.translate(side*8,-32);c.rotate(side*(.22+sw*.25*side)+rot);rrect(-2.6,0,5.2,14,2.6,shadeArm?dk(shirt,.14):shirt,ink,.8);circle(0,15,2.7,skin,sk,.7);c.restore();};
  arm(-1,o.wave?-2.3+Math.sin(t*10)*.3:0,true);
  // tronco com sombra lateral, brilho e barra
  rrect(-8.5,-35,17,21.5,6.5,shirt);c.save();rrect(-8.5,-35,17,21.5,6.5);c.clip();c.fillStyle=dk(shirt,.15);c.fillRect(-8.5,-35,4,22);c.fillStyle='rgba(255,255,255,.16)';c.fillRect(3.6,-33.5,2.6,11);c.fillStyle=dk(shirt,.22);c.fillRect(-9,-16.3,18,3);
  if(k.trim){c.fillStyle=k.trim;c.fillRect(-1.5,-35,3,19);}c.restore();rrect(-8.5,-35,17,21.5,6.5,null,ink,.9);
  if(k.apron){rrect(-6,-28,12,14.5,2,k.apron,dk(k.apron,.35),.7);c.fillStyle=dk(k.apron,.2);c.fillRect(-4,-23,8,1.1);line([[-5,-28],[-3.5,-34.5]],dk(k.apron,.1),1.4);line([[5,-28],[3.5,-34.5]],dk(k.apron,.1),1.4);}
  if(k.hood){c.beginPath();c.arc(0,-35.5,8.2,Math.PI,0);c.closePath();c.fillStyle=dk(shirt,.16);c.fill();c.strokeStyle=ink;c.lineWidth=.8;c.stroke();}
  arm(1,0,false);
  // pescoço e cabeça
  c.fillStyle=dk(skin,.14);c.fillRect(-2.4,-38,4.8,4);if(st!=='long')circle(-7.7,-43.2,2.1,skin,sk,.7);
  circle(0,-44,8.2,skin,sk,.9);
  c.fillStyle=hair;c.strokeStyle=hd;c.lineWidth=.8;
  if(st==='long'){c.beginPath();c.arc(0,-45,9,Math.PI*.95,Math.PI*2.05);c.lineTo(9,-34);c.quadraticCurveTo(7,-32.5,5,-34);c.lineTo(5,-44);c.lineTo(-6,-44);c.lineTo(-7,-34);c.quadraticCurveTo(-8.5,-32.5,-9.5,-34);c.closePath();c.fill();c.stroke();}
  else if(st==='bun'){c.beginPath();c.arc(-1,-55,4.5,0,Math.PI*2);c.fill();c.stroke();c.beginPath();c.arc(0,-46,8.6,Math.PI,Math.PI*2);c.closePath();c.fill();c.stroke();}
  else if(st==='curly'){for(let i=0;i<7;i++){c.beginPath();c.arc(-7+i*2.3,-50+Math.sin(i*1.7)*1.5,3.8,0,Math.PI*2);c.fill();c.stroke();}for(let i=0;i<7;i++){c.beginPath();c.arc(-7+i*2.3,-49.4+Math.sin(i*1.7)*1.5,3.2,0,Math.PI*2);c.fill();}c.fillStyle=lit(hair,.2);for(let i=1;i<6;i+=2){c.beginPath();c.arc(-6.4+i*2.3,-51.5,1.1,0,Math.PI*2);c.fill();}}
  else if(st==='cap'){const cap=k.cap||'#E36C3E';c.fillStyle=hair;c.fillRect(-8,-45.5,5,3.4);c.fillStyle=cap;c.strokeStyle=dk(cap,.45);c.beginPath();c.arc(0,-46,8.7,Math.PI,Math.PI*2);c.closePath();c.fill();c.stroke();rrect(1.5,-47.4,11,3,1.5,dk(cap,.12),dk(cap,.45),.7);circle(0,-54.6,1.2,lit(cap,.3));}
  else if(st!=='bald'){c.beginPath();c.arc(0,-45.5,8.7,Math.PI*1.02,Math.PI*1.98);c.lineTo(8,-42);c.lineTo(6,-46.5);c.quadraticCurveTo(0,-48.5,-6,-46);c.lineTo(-8,-42);c.closePath();c.fill();c.stroke();}
  else{c.beginPath();c.arc(-5.6,-43.6,3.2,Math.PI*.55,Math.PI*1.6);c.fill();c.fillStyle=lit(skin,.3);c.beginPath();c.ellipse(-1.5,-49.2,3.2,1.8,-.3,0,Math.PI*2);c.fill();}
  if(st==='short'||st==='long'||st==='bun'){c.strokeStyle=lit(hair,.24);c.lineWidth=1.3;c.lineCap='round';c.beginPath();c.arc(.5,-46,6,Math.PI*1.25,Math.PI*1.6);c.stroke();c.lineCap='butt';}
  // rosto (olha para o lado em que anda)
  const blink=(Math.sin(t*.9+(k.seed||0))>.985)?.4:2.3;rrect(1.2,-45.2,2,blink,1,'#4B3020');rrect(5,-45.2,2,blink,1,'#4B3020');
  if(blink>1){c.fillStyle='#FFF5DF';c.fillRect(2.1,-44.8,.8,.8);c.fillRect(5.9,-44.8,.8,.8);}
  c.fillStyle='rgba(240,120,120,.38)';c.beginPath();c.arc(1.2,-41,1.8,0,Math.PI*2);c.fill();c.beginPath();c.arc(7.2,-41,1.6,0,Math.PI*2);c.fill();
  c.strokeStyle='#9F3C20';c.lineWidth=.9;c.lineCap='round';c.beginPath();c.arc(4.4,-41.3,1.6,.2,Math.PI-.2);c.stroke();c.lineCap='butt';
  c.restore();}
 // retrato grande para o diálogo, em pixel art: o mesmo sprite do bairro visto de perto (20×20 pixels de arte ampliados)
 function portrait(cv2,k,mood){if(globalThis.LowPoly?.retrato){LowPoly.retrato(cv2,k,mood==='happy'?'feliz':mood);return;}const x=cv2.getContext('2d'),W=cv2.width,H=cv2.height,S2=Math.max(1,Math.floor(Math.min(W,H)/20)),[pc,pg]=mkc(20,20),bg=lit(k.shirt||'#8A6AA5',.62);
  F(0,0,20,20,bg,pg);for(let y=0;y<20;y+=4)for(let xx=(y/4)%2*2;xx<20;xx+=4)F(xx,y,1,1,lit(bg,.35),pg);F(0,17,20,3,lit(k.shirt||'#8A6AA5',.35),pg);
  pg.drawImage(charSprite(k,'down',0),1,2);if(mood==='happy')for(const [a2,b,w] of [[14,2,1],[16,2,1],[13,3,5],[14,4,3],[15,5,1]])F(a2,b,w,1,'#E36C3E',pg);
  x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);x.imageSmoothingEnabled=false;x.drawImage(pc,0,0,20*S2,20*S2);}
 // desenho dos prêmios (no tabuleiro 2D da garrinha e na prateleira de casa)
 function prize(x,y,id,r,ctx){const prev=c;if(ctx)c=ctx;const p=PRIZES.find(q=>q.id===id)||PRIZES[0];
  if(id==='chaveiro'){rrect(x-r,y-r,r*2,r*2,r*.35,'#FFF5DF','#B58A61',1.4);for(const [a,b] of [[-.45,-.45],[.45,.45],[0,0],[-.45,.45],[.45,-.45]])circle(x+a*r,y+b*r,r*.14,'#BE4D27');circle(x,y-r*1.25,r*.35,null,'#929C9D',1.6);}
  else if(id==='gato'){circle(x,y,r,p.col);c.fillStyle=p.col;c.beginPath();c.moveTo(x-r*.9,y-r*.3);c.lineTo(x-r*.75,y-r*1.25);c.lineTo(x-r*.2,y-r*.85);c.fill();c.beginPath();c.moveTo(x+r*.9,y-r*.3);c.lineTo(x+r*.75,y-r*1.25);c.lineTo(x+r*.2,y-r*.85);c.fill();
   circle(x-r*.35,y-r*.1,r*.12,'#FFF5DF');circle(x+r*.35,y-r*.1,r*.12,'#FFF5DF');circle(x,y+r*.18,r*.1,'#EEB2B9');}
  else if(id==='pato'){ellipse(x,y+r*.25,r*1.05,r*.7,p.col);circle(x+r*.35,y-r*.45,r*.55,p.col);c.fillStyle='#F4AB2D';c.beginPath();c.moveTo(x+r*.8,y-r*.5);c.lineTo(x+r*1.3,y-r*.35);c.lineTo(x+r*.8,y-r*.25);c.fill();circle(x+r*.45,y-r*.6,r*.1,'#151B30');}
  else if(id==='fone'){c.strokeStyle='#2D3653';c.lineWidth=r*.28;c.beginPath();c.arc(x,y,r*.85,Math.PI*1.05,Math.PI*1.95);c.stroke();rrect(x-r*1.05,y-r*.1,r*.55,r*.95,r*.2,p.col);rrect(x+r*.5,y-r*.1,r*.55,r*.95,r*.2,p.col);}
  else if(id==='robo'){rrect(x-r*.8,y-r*.7,r*1.6,r*1.4,r*.3,p.col,'#616C6F',1.2);circle(x-r*.35,y-r*.1,r*.2,'#83C4D6');circle(x+r*.35,y-r*.1,r*.2,'#83C4D6');c.fillStyle='#616C6F';c.fillRect(x-r*.05,y-r*1.2,r*.1,r*.5);circle(x,y-r*1.25,r*.16,'#E36C3E');}
  if(id==='gato'||id==='pato'){c.strokeStyle=dk(p.col,.35);c.lineWidth=Math.max(.6,r*.08);c.beginPath();c.arc(x,id==='pato'?y+r*.25:y,id==='pato'?r*.9:r,Math.PI*.1,Math.PI*.9);c.stroke();}
  circle(x-r*.38,y-r*.42,r*.17,'rgba(255,255,255,.6)');
  c=prev;}

 /* ---------- cenas ---------- */
 let R=null,api=null;
 /* ---------- pixel art 2D (0.86): vista de cima em 3/4, tiles de 16 pixels de arte ----------
    As coordenadas do mundo continuam em tiles, as mesmas de antes (rotas, portas e pontos clicáveis não mudam).
    P converte para pixels de arte; a altura (z) sobe na tela. Tudo é desenhado numa tela pequena e ampliado sem suavizar. */
 const TT=16,ZH=12,WALL=40;
 let g=null,LOW=null,DARK=null;
 const mkc=(w,h)=>{const k=document.createElement('canvas');k.width=w;k.height=h;const x=k.getContext('2d',{willReadFrequently:true});x.imageSmoothingEnabled=false;return [k,x];};
 const hsh=(x,y,s=0)=>{let h=(x*374761393+y*668265263+s*1442695041)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296;};
 function F(x,y,w,h,col,ctx=g){if(!(w>0&&h>0))return;const x0=Math.round(x),y0=Math.round(y),x1=Math.round(x+w),y1=Math.round(y+h);if(x1<=x0||y1<=y0)return;ctx.fillStyle=col;ctx.fillRect(x0,y0,x1-x0,y1-y0);}
 function O(cx,cy,rx,ry,col,ctx=g){ctx.fillStyle=col;cx=Math.round(cx);cy=Math.round(cy);rx=Math.round(rx);ry=Math.round(ry);for(let dy=-ry;dy<=ry;dy++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(dy/(ry+.5))**2)));ctx.fillRect(cx-w,cy+dy,w*2+1,1);}}
 // 1.76 · contorno pelo material: a borda usa o tom escuro da família da cor vizinha (pele e cabelo: madeira escuro)
 const EDGE=[[154,215,255,"#1676B9"],[65,173,251,"#1676B9"],[22,118,185,"#164975"],[195,214,90,"#526B0D"],[136,165,27,"#526B0D"],[82,107,13,"#34431F"],[242,238,131,"#A7A51A"],[223,220,33,"#A7A51A"],[167,165,26,"#5E6025"],[255,212,119,"#C87516"],[244,171,45,"#C87516"],[200,117,22,"#6F4823"],[244,154,112,"#9F3C20"],[221,93,45,"#9F3C20"],[159,60,32,"#5A2C28"],[255,245,223,"#D2B98C"],[243,227,189,"#D2B98C"],[210,185,140,"#746A5E"],[181,138,97,"#4B3020"],[126,85,54,"#4B3020"],[75,48,32,"#302628"],[131,196,214,"#20566F"],[57,131,163,"#20566F"],[32,86,111,"#1B3950"],[132,145,122,"#263027"],[63,76,58,"#263027"],[38,48,39,"#1E262C"],[215,199,154,"#75613D"],[172,153,101,"#75613D"],[117,97,61,"#453E37"],[70,81,111,"#151B30"],[37,45,73,"#151B30"],[21,27,48,"#151B30"],[242,154,145,"#913735"],[214,83,79,"#913735"],[145,55,53,"#532933"],[201,172,221,"#60456F"],[152,118,183,"#60456F"],[96,69,111,"#3B3050"],[213,217,216,"#505C60"],[146,156,157,"#505C60"],[80,92,96,"#333C48"],[245,217,154,"#805C2D"],[201,155,75,"#805C2D"],[128,92,45,"#4B3C2F"],[245,193,196,"#934E65"],[217,133,150,"#934E65"],[147,78,101,"#54354B"],[165,230,181,"#267347"],[72,184,117,"#267347"],[38,115,71,"#1E473C"],[196,174,255,"#513A9B"],[137,105,219,"#513A9B"],[81,58,155,"#332B66"],[246,217,189,"#4B3020"],[232,185,145,"#4B3020"],[188,134,98,"#4B3020"],[223,167,126,"#4B3020"],[187,128,90,"#4B3020"],[134,83,55,"#4B3020"],[169,111,80,"#4B3020"],[117,70,48,"#4B3020"],[73,45,37,"#4B3020"]],EDGEC=new Map();
 function edgeOf(r,g,b){const key=r<<16|g<<8|b;let e=EDGEC.get(key);if(e)return e;let best=EDGE[0],bd=1e9;for(const t of EDGE){const d=(t[0]-r)**2+(t[1]-g)**2+(t[2]-b)**2;if(d<bd){bd=d;best=t;}}e=rgb(best[3]);EDGEC.set(key,e);return e;}
 function outl(k,col){const x=k.getContext('2d'),w=k.width,h=k.height,d=x.getImageData(0,0,w,h),a=d.data,s=new Uint8Array(w*h),q=col?rgb(col):null;
  for(let i=0;i<w*h;i++)s[i]=a[i*4+3]>140?1:0;
  for(let y=0;y<h;y++)for(let xx=0;xx<w;xx++){const i=y*w+xx;if(s[i])continue;{const j=xx>0&&s[i-1]?i-1:xx<w-1&&s[i+1]?i+1:y>0&&s[i-w]?i-w:y<h-1&&s[i+w]?i+w:-1;if(j>=0){const e=q||edgeOf(a[j*4],a[j*4+1],a[j*4+2]);a[i*4]=e[0];a[i*4+1]=e[1];a[i*4+2]=e[2];a[i*4+3]=255;}}}
  x.putImageData(d,0,0);}
 const MEMO={};
 function memo(key,w,h,paint,line){let m=MEMO[key];if(m)return m;const [k,x]=mkc(w+2,h+2);x.translate(1,1);paint(x);if(line!==false)outl(k,line||null);return (MEMO[key]=k);}
 // caixa vista de cima em 3/4: tampo e frente
 function B(x,y,z,w,d,h,col,o={},ctx=g){const x0=x*TT,x1=(x+w)*TT,top=y*TT-(z+h)*ZH,mid=(y+d)*TT-(z+h)*ZH,bot=(y+d)*TT-z*ZH,tp=o.top||lit(col,.18);
  F(x0,top,x1-x0,mid-top,tp,ctx);F(x0,mid,x1-x0,bot-mid,o.front||col,ctx);
  if(o.edge!==false){F(x0,mid,x1-x0,1,lit(tp,.25),ctx);F(x0,bot-1,x1-x0,1,dk(o.front||col,.3),ctx);F(x0,top,1,bot-top,dk(col,.3),ctx);F(x1-1,top,1,bot-top,dk(col,.35),ctx);F(x0,top,x1-x0,1,dk(tp,.25),ctx);}}
 const modeOf=L=>L.night>.55?'noite':(L.dusk>.35||L.tint[3]>.1)?'tarde':'dia';
 const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];

 /* ---------- chão ---------- */
 function tile(x2,type,x,y){const px=x*TT,py=y*TT,h=k=>hsh(x,y,k),rx=k=>Math.floor(h(k)*16),R2=(a,b,w,hh,col)=>F(a,b,w,hh,col,x2);
  if(type==='grass'){R2(px,py,TT,TT,'#88A51B');for(let k=0;k<7;k++)R2(px+rx(k),py+rx(k+20),1+(k%2),1,'#7B9718');
   for(let k=0;k<4;k++){const a=Math.min(14,rx(k+40)),b=Math.min(13,rx(k+60));R2(px+a,py+b,1,2,'#A6BE3B');R2(px+a+1,py+b+1,1,1,'#A6BE3B');}
   if(h(99)<.1){const a=3+Math.floor(h(98)*10),b=3+Math.floor(h(97)*10),c2=['#FFF5DF','#FFD477','#EEB2B9'][Math.floor(h(96)*3)];R2(px+a,py+b-1,1,1,c2);R2(px+a-1,py+b,3,1,c2);R2(px+a,py+b+1,1,1,c2);R2(px+a,py+b,1,1,'#F4AB2D');}}
  else if(type==='stone'){R2(px,py,TT,TT,'#D7C79A');for(const yy of [0,8]){R2(px,py+yy,TT,1,'#AC9965');R2(px,py+yy+1,TT,1,'#E3CEA5');R2(px+(yy?8:0),py+yy,1,8,'#AC9965');}for(let k=0;k<3;k++)R2(px+rx(k),py+rx(k+9),1,1,'#C2B080');}
  else if(type==='road'){R2(px,py,TT,TT,'#505C60');for(let k=0;k<7;k++)R2(px+rx(k),py+rx(k+9),1,1,k%2?'#616C6F':'#505C60');}
  else if(type==='plaza'){R2(px,py,TT,TT,'#AC9965');for(let r=0;r<4;r++){const yy=py+r*4,o=(r+y)%2?4:0;for(let c2=-1;c2<2;c2++){const x0=Math.max(px,px+o+c2*8),x1=Math.min(px+16,px+o+c2*8+7),tone=hsh(x*4+c2,y*4+r,3)<.5?'#CCBC8D':'#C2B080';R2(x0,yy,x1-x0,3,tone);R2(x0,yy,x1-x0,1,lit(tone,.18));}}}
  else if(type==='clay'){R2(px,py,TT,TT,'#B58A61');for(let k=0;k<8;k++)R2(px+rx(k),py+rx(k+9),1,1,k%3?'#B58A61':'#C2B080');}
  else if(type==='wood'||type==='darkwood'){const base=type==='wood'?'#B58A61':'#7E5536',alt=dk(base,.06),seam=dk(base,.3),hl=lit(base,.12);R2(px,py,TT,TT,base);
   for(let r=0;r<4;r++){const yy=py+r*4;R2(px,yy,TT,3,hsh(x,y*4+r,4)<.5?base:alt);R2(px,yy,TT,1,hl);R2(px,yy+3,TT,1,seam);R2(px+((Math.floor(hsh(x,y*4+r,5)*3))*5+((y*4+r)%2)*3)%16,yy,1,3,seam);}}
  else if(type==='kitchen'){R2(px,py,TT,TT,(x+y)%2?'#F3E3BD':'#D5D9D8');R2(px,py,TT,1,'#C4CAC9');R2(px,py,1,TT,'#C4CAC9');}
  else if(type==='check'){R2(px,py,TT,TT,(x+y)%2?'#FFF5DF':'#D5D9D8');R2(px+1,py+1,5,1,'#FFF5DF');}
  else R2(px,py,TT,TT,'#151B30');}
 function groundLayer(S,m){const key=S.id+m;if(S._gk===key)return S._gl;
  const [k,x2]=mkc(S.w*TT+64,S.h*TT+WALL+64);x2.translate(32,WALL+32);
  F(-32,-WALL-32,S.w*TT+64,S.h*TT+WALL+64,S.indoor?(S.warm?'#151B30':'#151B30'):'#6D8814',x2);
  if(S.paintGround)S.paintGround(x2);
  else if(!S.indoor)for(let y=-2;y<S.h+2;y++)for(let x=-2;x<S.w+2;x++)tile(x2,(x<0||y<0||x>=S.w||y>=S.h)?'grass':S.tile(x,y),x,y);
  else for(let y=0;y<S.h;y++)for(let x=0;x<S.w;x++)tile(x2,S.tile(x,y),x,y);
  if(!S.sunShadows)for(const s of S.shades||[])O(s[0]+(m==='tarde'?Math.round(s[2]*.25):0),s[1],Math.round(s[2]*(m==='tarde'?1.35:1)),s[3],'rgba(21,27,48,'+s[4]+')',x2);
  if(!S.sunShadows)for(const s of S.rects||[])F(s[0],s[1],s[2],s[3],'rgba(21,27,48,'+s[4]+')',x2);
  if(S.decor){const pg=g;g=x2;S.decor(m);g=pg;}
  if(S.wall){const pg=g;g=x2;S.wall(m);g=pg;}
  S._gk=key;S._gl=k;return k;}
 // parede do fundo dos interiores (acima da linha y=0), laterais finas e a parede da frente
 function interior(S,col,trim,o={}){S.wall=m=>{const w=S.w*TT;
  F(0,-WALL,w,WALL,col);for(let x=4;x<w;x+=8)for(let y=-WALL+4;y<-14;y+=7)F(x+((y/7)&1)*4,y,1,1,dk(col,.1));
  if(o.wains){F(0,-14,w,14,o.wains);for(let x=3;x<w;x+=8)F(x,-13,1,11,dk(o.wains,.22));F(0,-15,w,2,lit(o.wains,.25));}
  F(0,-3,w,3,trim);F(0,-WALL-3,w,3,dk(trim,.25));
  F(-6,-WALL-3,6,S.h*TT+WALL+9,dk(trim,.15));F(w,-WALL-3,6,S.h*TT+WALL+9,dk(trim,.15));F(0,S.h*TT,w,6,dk(trim,.15));
  F(-6,-WALL-3,6,2,lit(trim,.2));F(w,-WALL-3,6,2,lit(trim,.2));
  F(0,0,w,3,'rgba(30,18,30,.22)');F(0,0,3,S.h*TT,'rgba(30,18,30,.18)');
  for(const d of S.sideDoors||[]){F(-6,d.y*TT,6,d.d*TT,d.col||'#65432B');F(-6,d.y*TT,6,1,lit(d.col||'#65432B',.3));F(-2,d.y*TT+d.d*TT*.5,2,2,'#D7C79A');F(0,d.y*TT+1,5,d.d*TT-2,'rgba(140,110,80,.35)');}
  if(o.extra)o.extra(m);};}
 function wallWindow(x0,x1,m,curtain){const a=x0*TT,b=x1*TT,top=-WALL+6,h=22;
  F(a-2,top-2,b-a+4,h+4,'#F3E3BD');const sky=m==='noite'?['#252D49','#505C60']:m==='tarde'?['#8A6AA5','#D7C79A']:['#9AD7FF','#FFF5DF'];
  for(let i=0;i<h;i++)F(a,top+i,b-a,1,mix(sky[0],sky[1],i/(h-1)));
  if(m==='noite'){F(b-10,top+3,3,3,'#FFF5DF');for(const [p,q] of [[4,2],[10,6],[16,3]])F(a+p,top+q,1,1,'#FFF5DF');}else F(b-12,top+(m==='tarde'?12:4),4,4,m==='tarde'?'#F4AB2D':'#FFF5DF');
  for(let i=0;i<b-a;i+=3)F(a+i,top+h-5+((i*7)%4),3,5-((i*7)%4),m==='noite'?'#252D49':'#3983A3');
  F((a+b)/2-1,top,2,h,'#F3E3BD');F(a,top+h/2,b-a,1,'#F3E3BD');F(a-4,top+h+1,b-a+8,3,'#D7C79A');
  if(curtain){for(const cx of [a-8,b+1]){F(cx,top-3,7,h+8,curtain);for(let k=1;k<7;k+=2)F(cx+k,top-3,1,h+8,dk(curtain,.2));}F(a-10,top-5,b-a+20,2,'#4B3020');}}
 function frameOnWall(x,w,h,col,inner){F(x*TT,-WALL+8,w,h,'#8C6241');F(x*TT+1,-WALL+9,w-2,h-2,col);if(inner)inner(x*TT+1,-WALL+9);}

 function newScene(id,w,h,name){const S={id,w,h,name,items:[],hots:[],npcs:[],lamps:[],signs:[],shades:[],block:new Set(),tile:()=>'grass',decor:null,wall:null,indoor:true,warm:false};
  S.solid=(x,y,w2,d)=>{for(let i=Math.floor(x);i<x+w2;i++)for(let j=Math.floor(y);j<y+d;j++)S.block.add(i+','+j);};
  S.put=(x,y,w2,d,draw,solid=true,sort)=>{if(solid)S.solid(x,y,w2,d);S.items.push({sy:(sort??(y+d))*TT,draw});};
  S.box=(x,y,w2,d,h2,col,o={})=>{if(!o.z&&o.solid!==false)S.shades.push([(x+w2/2)*TT,(y+d)*TT,w2*8+2,3,.18]);S.put(x,y,w2,d,()=>B(x,y,o.z||0,w2,d,h2,col,o),o.solid!==false);};
  S.building=(x,y,w2,d,h2,col,o={})=>{S.solid(x,y,w2,d);const roof=o.roof||dk(col,.35),cw=w2*TT,rH=(d-2)*TT,top=8,fy=top+rH,brick=col==='#9F3C20',glass=/Galeria/.test(o.sign||''),door=o.door&&o.door.face==='y'?o.door.at-x:null,dcol=o.door?.col||'#65432B',chim=(x*13+y*7)%3;
   S.shades.push([(x+w2/2)*TT,(y+d)*TT+1,w2*8+3,4,.22]);
   for(let i=0;i<w2;i++)if(i!==door&&!glass)S.lamps.push({x:x+i+.5,y:y+d+.25,z:0,r:22,win:true,col:'rgba(255,190,90,.18)',k:(x*3+i*5)%4!==1});
   if(glass)for(let i=0;i<w2;i++)if(i!==door)S.lamps.push({x:x+i+.5,y:y+d+.3,z:0,r:26,win:true,col:'rgba(255,150,220,.2)',k:true});
   if(door!=null)S.lamps.push({x:x+door+.5,y:y+d+.4,z:0,r:30,win:true,col:'rgba(255,190,100,.22)',k:true});
   if(o.sign)S.signs.push({x:(x+w2/2)*TT,y:(y+d-2)*TT-6,text:o.sign,bg:o.signBg});
   const paint=(x2,m)=>{const R2=(a,b,w,hh,c2)=>F(a,b,w,hh,c2,x2);
    // telhado em fiadas de telhas
    R2(0,top,cw,rH,dk(roof,.3));
    for(let r=0;r*4<rH;r++){const yy=top+r*4,tone=r<2?lit(roof,.14):r%3===0?dk(roof,.05):roof;for(let xx=-(r%2)*4;xx<cw;xx+=8){const x0=Math.max(0,xx+1),x1=Math.min(cw,xx+8);R2(x0,yy,x1-x0,3,tone);R2(x0,yy+2,x1-x0,1,dk(tone,.12));if(xx+2>=0)R2(xx+2,yy,2,1,lit(tone,.2));}}
    R2(0,top,cw,2,dk(roof,.4));R2(0,top+2,cw,1,lit(roof,.3));R2(0,top,1,rH,dk(roof,.45));R2(cw-1,top,1,rH,dk(roof,.45));
    if(chim===0&&cw>40){const cx=cw-22;R2(cx,0,9,top+9,'#9A704C');R2(cx,0,9,2,'#7E5536');R2(cx+6,2,3,top+7,'#7E5536');}
    else if(chim===1&&cw>40){R2(8,top+3,12,6,'#D5D9D8');R2(8,top+3,12,1,'#FFF5DF');R2(8,top+8,12,1,'#929C9D');}
    R2(0,fy-2,cw,2,dk(roof,.5));
    // fachada
    R2(0,fy,cw,32,col);
    if(brick){for(let r=0;r<8;r++){R2(0,fy+r*4+3,cw,1,dk(col,.22));for(let xx=(r%2)*4;xx<cw;xx+=8)R2(xx,fy+r*4,1,3,dk(col,.22));}}
    else if(!glass)for(let yy=fy+3;yy<fy+30;yy+=4){R2(0,yy,cw,1,dk(col,.1));R2(0,yy+1,cw,1,lit(col,.12));}
    R2(0,fy,cw,3,dk(col,.25));R2(0,fy,1,32,dk(col,.3));R2(cw-1,fy,1,32,dk(col,.3));R2(0,fy+29,cw,3,dk(col,.35));
    const night=m==='noite';
    if(glass){for(let i=0;i<w2;i++){if(i===door)continue;const xx=i*TT+1;R2(xx,fy+6,14,20,'#F3E3BD');R2(xx+1,fy+7,12,18,night?'#C9ACDD':m==='tarde'?'#D7C79A':'#9AD7FF');if(!night){R2(xx+2,fy+8,4,1,'#ffffffaa');R2(xx+2,fy+9,1,4,'#ffffffaa');}R2(xx+3,fy+20,8,5,['#EEB2B9','#8A6AA5','#F4AB2D','#5EA4BD'][i%4]);}}
    else for(let i=0;i<w2;i++){if(i===door)continue;const xx=i*TT+3,yy=fy+8,on=(x*3+i*5)%4!==1,gl=night?(on?'#FFD477':'#252D49'):m==='tarde'?'#C2B080':'#83C4D6';
     R2(xx-1,yy-1,12,13,'#F3E3BD');R2(xx,yy,10,11,gl);if(night&&on)R2(xx,yy+7,10,4,'#F4AB2D');else{const hl=m==='tarde'?'#F3E3BD':'#F3E3BD';R2(xx+1,yy+1,3,1,hl);R2(xx+1,yy+2,1,2,hl);}
     R2(xx+5,yy,1,11,'#F3E3BD');R2(xx,yy+5,10,1,'#F3E3BD');R2(xx-2,yy+12,14,2,'#D7C79A');
     if(!o.awning&&(i===0||i===w2-1)&&!brick){R2(xx-1,yy+14,12,3,'#7E5536');for(let k=0;k<4;k++)R2(xx+k*3,yy+12,2,2,['#EEB2B9','#FFD477','#FFF5DF'][k%3]);}}
    if(door!=null){const xx=door*TT+3;R2(xx-1,fy+8,12,24,'#F3E3BD');R2(xx,fy+9,10,23,dcol);R2(xx+2,fy+11,6,6,night?'#FFD477':'#9AD7FF');R2(xx+2,fy+20,6,1,dk(dcol,.25));R2(xx+2,fy+24,6,1,dk(dcol,.25));R2(xx+7,fy+21,2,2,'#D7C79A');R2(xx-3,fy+30,16,2,'#AC9965');}
    if(o.awning){const a=o.awning,b='#FFF5DF';for(let xx=0;xx<cw;xx+=4){const c2=(xx/4)%2?b:a;R2(xx,fy-1,4,6,c2);R2(xx+1,fy+5,2,2,c2);R2(xx,fy-1,4,1,lit(c2,.25));}R2(0,fy+7,cw,2,'rgba(30,20,40,.25)');}};
   S.items.push({sy:(y+d)*TT,draw:()=>{const m=modeOf(R.light),k=memo('b'+S.id+x+','+y+m,cw,d*TT+top,x2=>paint(x2,m),dk(roof,.55));g.drawImage(k,x*TT-1,y*TT-top-1);}});};
  S.hot=h=>{S.hots.push(h);return h;};
  S.free=(x,y)=>x>=0&&y>=0&&x<S.w&&y<S.h&&!S.block.has(x+','+y);
  return S;}
 function tree(S,x,y,big){occ(S,{cx:x*TT+8,cy:(y+1)*TT-4,r:5,ht:3.2,can:big?13:11});S.shades.push([(x+.6)*TT,(y+.85)*TT,big?13:11,4,.3]);S.put(x,y,1,1,()=>{const f=Math.floor(R.t*1.2+x*.37+y*.61)%2,k=memo('tree'+(big?1:0)+f,32,46,x2=>{const R2=(a,b,w,hh,c2)=>F(a,b,w,hh,c2,x2);
   R2(13,28,6,16,'#7E5536');R2(17,28,2,16,'#65432B');R2(11,42,10,3,'#714C31');R2(14,33,1,4,'#9A704C');
   for(const [a,b,r] of [[10,19,9],[22,19,9],[16,12,11],[16,21,8]])O(a+f,b,r,r,'#526B0D',x2);
   for(const [a,b,r] of [[11,16,7],[21,15,7],[16,10,9]])O(a+f,b,r,r,'#6D8814',x2);
   for(const [a,b,r] of [[14,8,5],[20,12,4],[9,14,3]])O(a+f,b,r,r,'#88A51B',x2);
   R2(13+f,5,3,1,'#B4CA4A');R2(19+f,9,2,1,'#B4CA4A');R2(8+f,12,2,1,'#B4CA4A');
   if(big)for(const [a,b] of [[9,19],[22,17],[17,22],[13,13]]){R2(a+f,b,2,2,'#F4AB2D');R2(a+f,b,1,1,'#F3E3BD');}});g.drawImage(k,x*TT-9,(y+1)*TT-47);});}
 function bench(S,x,y){occ(S,{x:x*TT,y:(y+1)*TT-9,w:16,d:6,ht:.6});S.shades.push([(x+.5)*TT,(y+.85)*TT,9,2,.22]);S.put(x,y,1,1,()=>{const k=memo('bench',18,20,x2=>{const R2=(a,b,w,hh,c2)=>F(a,b,w,hh,c2,x2);
   R2(2,14,2,6,'#505C60');R2(14,14,2,6,'#505C60');R2(2,1,2,9,'#505C60');R2(14,1,2,9,'#505C60');R2(0,2,18,3,'#9A704C');R2(0,6,18,3,'#9A704C');R2(0,2,18,1,'#AC9965');R2(0,6,18,1,'#AC9965');
   R2(0,10,18,3,'#B58A61');R2(0,13,18,2,'#9A704C');R2(0,10,18,1,'#AC9965');});g.drawImage(k,x*TT-2,(y+1)*TT-21);});}
 function lampPost(S,x,y){S.shades.push([(x+.5)*TT,(y+.85)*TT,4,2,.3]);S.put(x,y,1,1,()=>{const m=modeOf(R.light),k=memo('lamp'+m,10,40,x2=>{const R2=(a,b,w,hh,c2)=>F(a,b,w,hh,c2,x2);
   R2(4,8,2,30,'#505C60');R2(5,8,1,30,'#505C60');R2(2,36,6,4,'#252D49');R2(1,1,8,1,'#252D49');R2(3,0,4,1,'#252D49');R2(2,2,6,6,m==='noite'?'#FFF5DF':m==='tarde'?'#F3E3BD':'#F3E3BD');R2(2,8,6,1,'#252D49');R2(3,3,1,3,'#FFF5DF');});if(window.LightingSystem)LightingSystem.tag(k,{emitRect:[3,3,6,6]});g.drawImage(k,x*TT+2,(y+1)*TT-42);});
  S.lamps.push({x:x+.5,y:y+.5,z:2.6,r:70,col:'rgba(255,214,140,.55)'});}
 function flowers(S,x,y,w,d){S.put(x,y,w,d,()=>{const k=memo('flw'+w+'x'+d,w*TT,d*TT+6,x2=>{const R2=(a,b,ww,hh,c2)=>F(a,b,ww,hh,c2,x2),W2=w*TT,H2=d*TT;
   R2(0,4,W2,H2-6,'#65432B');R2(0,H2-2,W2,6,'#8C6241');R2(0,H2-2,W2,1,'#9E8B5B');R2(0,4,W2,1,'#9E8B5B');
   for(let i=0;i<w*4;i++)for(let j=0;j<d*2;j++){const fx=2+i*4-(i%2),fy=3+j*(H2-8)/(d*2)+(i%3)*2,c2=['#EEB2B9','#FFD477','#FFF5DF','#C9ACDD'][(i+j)%4];R2(fx-1,fy+2,4,2,'#6D8814');R2(fx,fy-1,2,1,c2);R2(fx-1,fy,4,2,c2);R2(fx,fy+2,2,1,c2);R2(fx,fy,2,1,'#F4AB2D');}});g.drawImage(k,x*TT-1,y*TT-5);},true);}

 /* ---------- quem está onde (rotina) ---------- */
 const PEOPLE={
  duda:{name:'Duda',k:{shirt:'#7B9718',hair:'#583926',skin:'#BB805A',style:'bun',seed:1},col:'#7B9718',at:(m,d)=>m<18*60},
  teo:{name:'Juca',k:{shirt:'#F4AB2D',hair:'#4B3020',skin:'#DFA77E',style:'cap',cap:'#1676B9',seed:2},col:'#F4AB2D',at:(m,d)=>m>=14*60},
  ro:{name:'Rô',k:{shirt:'#FFF5DF',apron:'#CE552A',hair:'#4B3020',skin:'#BB805A',style:'curly',seed:3},col:'#CE552A',at:()=>true},
  lia:{name:'Lia',k:{shirt:'#EEB2B9',hair:'#4B3020',skin:'#865337',style:'long',seed:4},col:'#E36C3E',at:m=>m<20*60},
  ze:{name:'Seu Zé',k:{shirt:'#41ADFB',hair:'#D5D9D8',skin:'#E8B991',style:'bald',seed:5},col:'#2184CA',at:m=>m<20*60},
  bene:{name:'Seu Bené',k:{shirt:'#FFF5DF',apron:'#E36C3E',hair:'#4B3020',skin:'#865337',style:'cap',cap:'#E36C3E',seed:6},col:'#E36C3E',at:m=>m>=11*60&&m<21*60},
  carol:{name:'Carol',k:{shirt:'#EEB2B9',hair:'#9F3C20',skin:'#E8B991',style:'long',seed:7},col:'#E36C3E',at:m=>m<19*60},
  antonio:{name:'Seu Antônio',k:{shirt:'#C9ACDD',hair:'#D5D9D8',skin:'#DFA77E',style:'bald',seed:8},col:'#9876B7',at:m=>m<14*60},
  kaique:{name:'Kaique',k:{shirt:'#97B12B',hair:'#4B3020',skin:'#865337',style:'curly',seed:9},col:'#7B9718',at:m=>m>=15*60},
  kid1:{name:'',k:{shirt:'#FFD477',hair:'#4B3020',skin:'#DFA77E',pants:'#1676B9',style:'short',seed:10},at:m=>m<19*60,silent:true},
  kid2:{name:'',k:{shirt:'#E36C3E',hair:'#C99B4B',skin:'#EFC9A7',style:'bun',seed:11},at:m=>m<19*60,silent:true},
  freq1:{name:'Frequentador',k:{shirt:'#2C92DA',hair:'#583926',skin:'#E8B991',style:'short',seed:12},at:m=>m>=18*60},
  freq2:{name:'Frequentadora',k:{shirt:'#A484C1',hair:'#C99B4B',skin:'#DFA77E',style:'long',seed:13},at:m=>m>=19*60}};
 // 2.14 · quem passa na rua: anda de um lado para o outro, e parte deles usa o que você (ou o concorrente) vendeu
 const GC=['#e2503f','#2f7fb0','#f4ab2d','#1f2646','#4fc06a','#e2578c'],RUA=16,_peles=['#E8B991','#BB805A','#DFA77E','#865337','#EFC9A7','#6B4330'],_cab=['#4B3020','#2B1D16','#C99B4B','#7E5536','#9F3C20','#D5D9D8'],_rou=['#E47770','#3983A3','#F4AB2D','#7C5E93','#48B875','#FFF5DF','#5EA4BD','#D6534F','#97B12B','#EEB2B9'],_cal=['#252D49','#505C60','#65432B','#3D5A80','#8A6AA5'],_pen=['short','long','curly','bun','cap','bald','short','long'];
 for(let i=0;i<RUA;i++){const h=n=>hsh(i*7+3,n*5+1,n),de=(l,n)=>l[Math.floor(h(n)*l.length)],sai=i%4===3?22*60:i%4===2?19*60:23*60,entra=i%5===4?16*60:0;
  PEOPLE['rua'+i]={name:'',rua:true,k:{shirt:de(_rou,1),hair:de(_cab,2),skin:de(_peles,3),pants:de(_cal,4),style:_pen[i%8],cap:de(_rou,5),oculos:h(6)<.2,seed:30+i},at:m=>m>=entra&&m<sai};}
 // 2.16 · donos dos concorrentes: cada um com a sua cara
 const DONOK={sommax:{shirt:'#D55E00',hair:'#2B1D16',skin:'#BB805A',style:'short',oculos:true},zuvi:{shirt:'#56B4E9',hair:'#C99B4B',skin:'#EFC9A7',style:'bun',trim:'#FFF5DF'},fonix:{shirt:'#717C7F',hair:'#7E5536',skin:'#DFA77E',style:'cap',cap:'#D6534F'},klik:{shirt:'#CC79A7',hair:'#4B3020',skin:'#865337',style:'curly'},kora:{shirt:'#2F9F73',hair:'#2B1D16',skin:'#DFA77E',style:'short'},clicao:{shirt:'#8A8F9C',hair:'#9F3C20',skin:'#EFC9A7',style:'long'},teclab:{shirt:'#E69F00',hair:'#D5D9D8',skin:'#E8B991',style:'bun',oculos:true},tipo:{shirt:'#0072B2',hair:'#4B3020',skin:'#BB805A',style:'curly'},teklado:{shirt:'#8A8F9C',hair:'#2B1D16',skin:'#E8B991',style:'bald'},boombox:{shirt:'#D55E00',hair:'#2B1D16',skin:'#6B4330',style:'cap',cap:'#252D49'},nuvem:{shirt:'#9AD7FF',hair:'#D5D9D8',skin:'#EFC9A7',style:'long',mulher:true,velho:false},zumbox:{shirt:'#8A8F9C',hair:'#7E5536',skin:'#DFA77E',style:'short'}};
 const DUELO=[['Olha só quem saiu da toca. Como vão as vendas de {p}?',[['Subindo. E as suas?',2,'Boa. Gosto de concorrente que responde de frente.'],['Pergunta pros seus clientes. Eles tão comigo.',1,'Ha! Essa eu vou anotar.'],['Não é da sua conta.',0,'Credo. Era só educação.']]],
  ['Abri a {m} na garagem da minha tia. Você começou onde?',[['No meu quarto. Ainda tem caixa embaixo da cama.',2,'Rapaz... a gente começa tudo igual, né?'],['Isso importa?',0,'Importa pra quem lembra.'],['Num lugar melhor que uma garagem.',1,'Ah é? Garagem tem portão, meu bem.']]],
  ['Vi seu {p}. Desmontei um inteiro na bancada.',[['E o que achou?',2,'Bem pensado. Não espalha que eu falei isso.'],['Montou de volta?',2,'Sobrou um parafuso. Não conta pra ninguém.'],['Isso é espionagem.',0,'É pesquisa. Você devia fazer também.']]],
  ['Perdi uma pessoa boa do meu time essa semana.',[['Que chato. Era de muito tempo?',2,'Quatro anos. Obrigado por perguntar.'],['Aqui tem vaga, viu?',1,'Você é terrível. Mas foi rápido.'],['Menos concorrência pra mim.',0,'Um dia vai ser com você.']]],
  ['Se a gente parasse de brigar por preço, os dois ganhavam mais.',[['Concordo. Dá pra competir em outra coisa.',2,'Finalmente alguém com juízo nessa cidade.'],['Você para primeiro.',1,'Sabia que você ia falar isso.'],['Vou baixar mais ainda.',0,'Então depois não reclama.']]]];
 // 2.29 · de dia o dono está na praça; às 18h ele vai para o bar e chama você para a sinuca
 function fichaDono(r){const id='dono_'+r.id;PEOPLE[id]={name:r.dono+' · '+r.name,k:{seed:50,...(DONOK[r.id]||{})},col:r.color,at:m=>R.scene?.id==='bar'?m>=18*60&&m<23*60:m<18*60,dono:r};if(r.cat==='headphones')PEOPLE[id].k.fone=r.color;return id;}
 function donoNoBar(S){const r=api.get().prog&&Progress.rivalNaCidade?.(api.get());if(r)S.npcs.push({...npc(fichaDono(r),6.6,4.3,{face:-1}),dono:true});}
 function sinucaDono(r){R.duelo=r.dono;pool(r.dono);}
 function fimSinuca(win){const g=api.get(),r=Progress.rivalNaCidade(g);if(!r||g.prog.town.sinuca===Progress.semana(g))return;try{api.act({type:'life',prog:'sinuca:'+(win?1:0),patch:{}});}catch(e){return;}const id='dono_'+r.id,x=api.get().prog.town.sinucaDica;diary('🎱',win?'Ganhei de '+r.dono+' na sinuca.':'Perdeu na sinuca para '+r.dono+'.');R.falaDono=[id,win?(x?'Tá, você ganhou. Combinado é combinado: '+x:'Tá, você ganhou. Já te contei tudo que eu podia.'):'Vou postar isso, viu? Com foto da mesa.',win];}
 function clienteFicha(S){const g=api.get(),r=typeof Progress!=='undefined'&&Progress.clienteNaRua?.(g);if(!r)return;let h=0;for(const c of r.buyer)h=(h*31+c.charCodeAt(0))>>>0;const ela=/a$/.test(r.buyer.split(' ')[0]);
  PEOPLE.cliente={name:r.buyer,k:{shirt:_rou[h%10],hair:_cab[h%6],skin:_peles[(h>>3)%6],pants:_cal[h%4],style:ela?['long','bun','curly'][h%3]:['short','curly','spike'][h%3],oculos:h%5===0,seed:70},col:'#F49A70',at:m=>m>=9*60&&m<19*60};S.npcs.push({...npc('cliente',26.5,20.5,{wander:false}),cliente:r});}
 function falaCliente(n){const g=api.get(),r=n.cliente,fim=(ok,texto)=>{n.cliente=null;advance(10);emote(n,ok?'♥':'☁');if(ok)Amb.heart();diary(ok?'🌟':'💬',ok?r.buyer+' mudou a nota do '+g.name+'.':r.buyer+' foi embora sem mudar a nota.');say('cliente',texto,null,{mood:ok?'happy':'triste'});};
  if(!r)return bal(n,'Depois eu te conto se durou.');
  dialog('cliente','Pera, foi você que fez o '+esc(g.name)+'? Eu dei '+r.stars+(r.stars===1?' estrela. ':' estrelas. ')+'“'+esc(r.feedback)+'”',[...Progress.gestos(g,r).map(o=>({t:o.text,fn:()=>{try{api.act({type:'life',prog:'cliente:'+r.id+':'+o.id,patch:{}});}catch(e){toast(e.message);return;}const z=api.get(),v=z.reviews.find(x=>x.id===r.id);z.prog.viradaOk?fim(true,v.virou+' Vou mudar minha nota.'):fim(false,'Obrigado por parar pra ouvir. Mas não era esse o meu problema.');}})),{t:'Agora não dá'}],{mood:'triste'});}
 function donoNaRua(S){const g=api.get(),r=typeof Progress!=='undefined'&&Progress.rivalNaCidade?.(g);S.mundo={camp:null,eu:null};if(!g.prog)return;const cp=Progress.campanhaNaRua(g);if(cp)S.mundo.camp={nome:cp.name,cor:cp.color,cat:cp.cat};const rk=g.productId&&Progress.RIVALS[g.productId]?Progress.ranking(g):[];if(rk[0]?.you||g.prog.town?.cartazWeek===R.week)S.mundo.eu={nome:g.company||g.name,cor:'#f4ab2d',cat:g.productId};
  if(r){const id=fichaDono(r);S.npcs.push({...npc(id,cp?28.5:34.5,cp?17.8:18.5,{wander:!cp}),dono:true});}
  if(cp){S.solid(29,16,2,1);PEOPLE.promo={name:'',rua:true,k:{shirt:cp.color,hair:'#4B3020',skin:'#DFA77E',style:'cap',cap:cp.color,seed:60},at:m=>m<20*60};S.npcs.push({...npc('promo',29.5,17.2),rua:true,parado:true,fixo:'Leva um folheto da '+cp.name+'!'});
   for(let i=0;i<3;i++){PEOPLE['fila'+i]={name:'',rua:true,k:{shirt:_rou[(i*3+R.week)%10],hair:_cab[(i+R.week)%6],skin:_peles[(i*2+1)%6],pants:_cal[i],style:_pen[(i*3+R.week)%8],cap:'#3983A3',seed:61+i},at:m=>m<20*60};S.npcs.push({...npc('fila'+i,30.6+i*.8,17.4+(i%2)*.15),rua:true,parado:true,fixo:['Tão dando desconto aqui, ó.','Só vim pelo brinde.','Esse é bom? Você conhece?'][i]});}
   S.hot({id:'estande',x:29,y:16,w:2,d:1,h:1.6,label:'Estande da '+cp.name,stand:[30,17],use:()=>estande(cp)});}}
 const NOMEJ={durability:'Pergunta quanto tempo ele dura',economy:'Pergunta quanto custa de verdade',quality:'Pede pra olhar o acabamento de perto',performance:'Pede pra testar no limite',practicality:'Pergunta quanto tempo leva pra configurar',versatility:'Pergunta em quais aparelhos funciona'};
 function estande(r){const g=api.get();if(g.prog.rivals.filaWeek===R.week){say('','A fila já me ouviu. O pessoal do estande está de olho.',null,{name:'Estande da '+r.name});return;}
  const o=Progress.opcoesFila(g).map(a=>({t:NOMEJ[a],fn:()=>{try{api.act({type:'life',prog:'fila:'+a,patch:{}});}catch(e){toast(e.message);return;}advance(15);const ok=api.get().prog.town.fila,l=R.scene.npcs.filter(n=>/^fila/.test(n.id));
    if(ok){l.forEach(n=>{n.parado=false;n.wait=0;emote(n,'♥');});R.scene.npcs.filter(n=>n.id==='promo').forEach(n=>bal(n,'Ei! Voltem aqui!'));Amb.heart();diary('📣','Esvaziei a fila da '+r.name+'.');say('','O moço do estande gaguejou. A fila toda foi embora com o meu nome anotado. Era esse o ponto fraco da '+r.name+'.',null,{name:'Você acertou',col:'#48B875'});}
    else{l.forEach(n=>emote(n,'♪'));diary('📣','Tentei a sorte na fila da '+r.name+'.');say('','O moço respondeu na hora, sem piscar. Nisso eles são bons. A fila até cresceu.',null,{name:'Não era por aí'});}}}));
  menu('',[...o,{t:'Só olhar'}],'A fila está ouvindo. O que você fala em voz alta?',{name:'Estande da '+r.name,col:r.color});}
 function useDono(n){const r=PEOPLE[n.id].dono,g=api.get(),A=g.prog.rivals.aposta,U=g.prog.town?.aposta,k=friend(n.id),o=[],visto=life().flags?.apostaVista;
  if(U&&U.id===r.id&&visto!==U.v+'-'+U.n){save({flags:{apostaVista:U.v+'-'+U.n}});if(U.ok){emote(n,'☁');say(n.id,'Tá bom, tá bom. '+U.v+' unidades. Eu postei, não postei? Agora para de rir.',null,{mood:'triste'});}else{emote(n,'♥');say(n.id,'Olha quem apareceu! '+U.v+' de '+U.n+', né? Foi quase. Quer tentar de novo?',null,{mood:'happy'});}return;}
  o.push({t:'💬 Conversar',fn:()=>conversaDono(n)});
  if(R.scene.id==='bar'){const ja=g.prog.town?.sinuca===Progress.semana(g);if(ja)o.push({t:'🎱 Jogar outra, sem valer nada',fn:()=>pool(r.dono)});else o.push({t:'🎱 Sinuca valendo um segredo',fn:()=>sinucaDono(r)});}
  if(!A&&(g.stock||0)>0)o.push({t:'🤝 Apostar com '+r.dono,fn:()=>{const q=Progress.metaAposta(g);dialog(n.id,'Duvido você vender <b>'+q+' unidades</b> até sexta. Se vender, eu admito no Nexus. Se não vender, quem posta sou eu.',[{t:'Fechado',fn:()=>{try{api.act({type:'life',prog:'apostar',patch:{}});}catch(e){toast(e.message);return;}Amb.coin();emote(n,'♪');diary('🤝','Apostei com '+r.dono+' que vende '+q+' até sexta.');say(n.id,'Fechado. Todo mundo aqui na praça ouviu, hein?',null,{mood:'happy'});}},{t:'Melhor não'}]);}});
  if(k>=4&&!((g.prog.rivals.tregua||-9)>R.week))o.push({t:'🕊 Propor uma trégua no preço',fn:()=>{try{api.act({type:'life',prog:'tregua',patch:{}});}catch(e){toast(e.message);return;}diary('🕊','Combinei uma trégua com a '+r.name+'.');emote(n,'♥');say(n.id,'Um mês sem guerra de preço. Mas em todo o resto eu continuo querendo ganhar de você.',null,{mood:'happy'});}});
  o.push({t:'Tchau'});menu(n.id,o,A&&A.id===r.id?'E aí? '+A.n+' até sexta. Tá suando já?':r.camp?'Gostou do meu estande? Ficou bonito, né?':k>=4?'Fala, meu concorrente preferido.':'Ah, você é da '+esc(g.company||'outra empresa')+'.');}
 function conversaDono(n){const g=api.get(),r=PEOPLE[n.id].dono,F=life().flags||{},i=F['duelo_'+r.id]||0;if(R.talked[n.id]===R.week+R.day){bal(n,'Vai trabalhar, vai.');return;}const q=DUELO[(i+r.id.length)%DUELO.length],sub=s=>s.replace('{p}',g.name||'produto').replace('{m}',r.name);dialog(n.id,esc(sub(q[0])),q[1].map(o=>({t:sub(o[0]),fn:()=>responde(n,[o[0],o[1],sub(o[2])],{flag:{['duelo_'+r.id]:i+1}})})));}
 const PRAIA=[[25.2,47],[35.2,46],[46.2,47],[65.2,47],[69.2,44],[21.5,46,{crianca:1}],[22.9,46.1,{crianca:1}],[31.6,43.8],[43.2,43.4],[54.4,45.2],[55.3,45.4],[61.2,45.3,{pe:1}],[37.4,43.2,{pe:1,crianca:1}]];
 const FPRAIA=['Passa protetor em mim?','Só mais dez minutinhos.','Que horas são? Não importa.','A água tá gelada!','Alguém viu meu chinelo?','Dormi e queimei só um lado.','Hoje eu não abro e-mail.','Areia no sanduíche. Clássico.'],FCRI=['É um castelo com elevador!','A onda levou minha torre!','Olha minha pipa! Olha!','Achei uma concha!'];
 function useJair(n){menu('jair',[{t:'🧉 Mate com limão · R$ 8',fn:()=>{const P=api.get().prog,novo=P&&P.town?.mateWeek!==R.week&&api.get().productId;if(novo){progTown('jair','mate',8,null);advance(5);return;}if(spend(8)){advance(5);emote(n,'♥');diary('🧉','Tomei um mate gelado na areia.');say('jair','Geladinho! Esse é o segredo: gelo, limão e perna boa.');}}},{t:'Agora não'}],'Olha o maaaate! Ando essa praia inteira e escuto de tudo.');}
 // quanta gente usa a sua marca: cresce com o que você já vendeu perto do que os concorrentes vendem
 function vestirRua(){const g=api.get(),P=g.prog,cats=[...new Set([g.productId,...(g.history||[]).map(h=>h.productId)])].filter(Boolean),vend=(g.history||[]).filter(h=>h.cycle!==g.cycle).reduce((n,h)=>n+(h.sold||0),0)+(g.sold||0),eu=vend?Math.min(.6,.06+vend/(vend+900)):0,riv=(typeof Progress!=='undefined'?Progress.RIVALS:{})||{};
  R.vend=vend;for(let i=0;i<RUA;i++){const id='rua'+i,k={...PEOPLE[id].k},u=hsh(i,R.week+2,3),cat=cats.length?cats[Math.floor(hsh(i,R.week,5)*cats.length)]:'headphones';let usa=null;
   if(u<eu)usa={meu:true,cat,nome:g.productId===cat?g.name:(g.history||[]).filter(h=>h.productId===cat).at(-1)?.name||g.name,cor:'#F4AB2D'};
   else if(u<eu+.34){const l=riv[cat]||riv.headphones||[],r=l.length&&l[Math.floor(hsh(i,R.week,9)*l.length)];if(r)usa={cat,rival:r.id,nome:r.name,cor:r.color};}
   if(usa){if(usa.cat==='headphones')k.fone=usa.cor;else k.sacola=usa.cor;}R.rua??={};R.rua[id]={k,usa};}}
 const FALAS={meu:['Esse {n} é o melhor que já tive.','Comprei o {n} e já indiquei pra dois amigos.','Peraí. Foi você que fez o {n}?','Uso o {n} todo dia, viu?'],rival:['Peguei esse da {n}. Tava barato.','O da {n} é bonitinho, mas sei não...','Já é meu segundo da {n}.'],nada:['Tô atrasado pro almoço da minha sogra.','Hoje tem jogo. Já comprei a pipoca.','Você viu um cachorro caramelo por aí?','O pão da padaria acabou de sair.','Que calor, hein?','Domingo devia ter 40 horas.','Meu vizinho comprou um trompete.','A maré tá boa hoje.','Perdi meu guarda-chuva de novo.','Essa cidade tá crescendo rápido.']};
 function falaRua(n){if(chuva()>.3){const L=n.mate?['Olha o guarda-chuuuva!','Mate não combina, mas aceito!']:n.fixo?[n.fixo]:FCHUVA;let i=Math.floor(Math.random()*L.length);if(L.length>1&&L[i]===R.ultF)i=(i+1)%L.length;R.ultF=L[i];bal(n,L[i]);return;}if(n.praia||n.mate){const L=n.mate?['Olha o maaaate!','Mate e limão, geladinho!','Biscoito de polvilho!']:n.crianca?FCRI:FPRAIA;let i=Math.floor(Math.random()*L.length);if(L[i]===R.ultF)i=(i+1)%L.length;R.ultF=L[i];bal(n,L[i]);return;}const u=R.rua?.[n.id]?.usa,l=u?(u.meu?FALAS.meu:FALAS.rival):FALAS.nada;R.fk=(R.fk||0)+1;bal(n,l[(R.fk+n.id.length+Math.floor(n.t))%l.length].replace('{n}',u?.nome||''));if(u?.meu)emote(n,'♥');}
 // balão curto em cima da cabeça, sem parar o jogo
 function bal(n,texto){n.fala=texto;n.falaT=2.2+texto.length*.05;n.path=[];n.wait=n.falaT;}
 function npc(id,x,y,o={}){const p=PEOPLE[id];return {id,name:p.name,k:R?.rua?.[id]?.k||p.k,x,y,hx:x,hy:y,wander:!!o.wander,planOnly:!!o.plan,sit:o.sit||null,face:o.face||1,path:[],t:Math.random()*5,wait:1+Math.random()*3,emote:null,emoteT:0};}
 // 2.21 · chuva de verão: em alguns dias cai um pé-d'água de duas horas à tarde. Vai de 0 a 1
 function chuva(){if(R.chuvaT!=null)return R.chuvaT;if(festaB())return 0;const h=hsh(R.week*3+(R.day==='sat'?1:2),5,9);if(h>.36)return 0;const e=R.min-(12.5*60+h*620);return e<0||e>130?0:Math.min(1,e/12,(130-e)/16);}
 const FCHUVA=['Eu lavei o cabelo hoje!','Corre que piorou!','Cabe mais um aqui embaixo.','É só uma nuvem. Uma nuvem enorme.','Meu tênis é novo!','Adoro esse cheiro de chuva.'];
 // 2.24 · pelada na quadra durante o dia e roda de samba no coreto na noite de sábado
 const FUT=[[66.1,5.5],[67.4,3.9],[67.8,7.2],[71,5.5],[69.7,3.9],[69.4,7.1]],SAMBA=[[33.5,24.3,'pandeiro'],[34.6,24.1,'surdo'],[35.7,24.3,'cavaco'],[32.6,25.6],[34.4,25.9],[36.4,25.7]];
 function turma(S){FUT.forEach(([x,y],i)=>{const id='fut'+i,B=i>2;PEOPLE[id]={name:'',rua:true,k:{shirt:B?'#1676B9':'#D6534F',hair:_cab[(i*5+1)%6],skin:_peles[(i*2+3)%6],pants:'#FFF5DF',shoes:'#252D49',style:['short','curly','cap','short','curly','bun'][i],cap:B?'#1676B9':'#D6534F',seed:120+i},at:m=>m>=9*60&&m<18.5*60};S.npcs.push({...npc(id,x,y),rua:true,parado:true,fut:i+1,crianca:i%3===1});});
  SAMBA.forEach(([x,y,inst],i)=>{const id='samba'+i;PEOPLE[id]={name:'',rua:true,k:{shirt:_rou[(i*3+2)%10],hair:_cab[(i*5+3)%6],skin:_peles[(i*2+2)%6],pants:_cal[i%4],style:_pen[(i*3+1)%8],cap:'#FFF5DF',seed:140+i},at:(m,d)=>d==='sat'&&m>=18*60};S.npcs.push({...npc(id,x,y,{sit:!!inst}),rua:true,parado:true,inst,samba:true,danca:!inst});});
  S.fut={x:68.5,y:5.5,z:.2,de:null,t:0,dono:1,espera:1,gols:[0,0]};}
 function chuta(F,x,y,fim,alto=.5){const d=Math.hypot(x-F.x,y-F.y);F.de=[F.x,F.y,x,y,Math.max(.25,d/6.5),alto];F.t=0;F.fim=fim;}
 function joga(S,dt){const F=S.fut,g=S.npcs.filter(n=>n.fut);if(!g.length||!present(g[0])||Math.hypot(R.p.x-68.5,R.p.y-5.5)>22)return;
  if(F.de){F.t+=dt;const[a,b,x,y,d,h]=F.de,q=Math.min(1,F.t/d);F.x=a+(x-a)*q;F.y=b+(y-b)*q;F.z=.2+Math.sin(q*Math.PI)*h;if(q===1){F.de=null;F.fim();}}
  else if((F.espera-=dt)<=0){if(F.voce){F.voce=false;F.espera=1;Amb.pop();const gol=Math.random()<.55,n=g[4];chuta(F,71.7,gol?5.5+(Math.random()-.5):3.6,()=>{if(gol){F.gols[0]++;g.forEach(q=>{if(q.fut<4)emote(q,'♥');});bal(g[1],'GOLAÇO! Volta sempre!');Amb.heart();}else bal(n,'Uuuh! Essa foi na trave.');F.volta=true;F.espera=2;},.9);}
   else if(F.volta){F.volta=false;F.x=68.5;F.y=5.5;F.dono=1+Math.floor(Math.random()*6);chuta(F,g[F.dono-1].x,g[F.dono-1].y,()=>{F.espera=.6;});}
   else{const B=F.dono>3,r=Math.random();if(r<.2&&F.dono%3!==1){const gol=Math.random()<.4,n=g[F.dono-1];chuta(F,B?65.3:71.7,gol?5.5+(Math.random()-.5):Math.random()<.5?3.6:7.4,()=>{if(gol){F.gols[B?1:0]++;bal(n,'GOOOL! '+F.gols[0]+' a '+F.gols[1]+'!');}F.volta=true;F.espera=gol?2.4:1;},.7);}
    else{let k;do{k=(r<.8?(B?4:1):(B?1:4))+Math.floor(Math.random()*3);}while(k===F.dono);const n=g[k-1];F.dono=k;chuta(F,n.x,n.y,()=>{F.espera=.35+Math.random()*.7;},.15);}}}
  g.forEach((n,i)=>{const[bx,by]=FUT[i],gk=i%3===0,k=gk?.08:.38;let x=bx+(F.x-68.5)*k+Math.sin(R.t*.8+i*2)*(gk?.1:.4),y=by+(F.y-5.5)*(gk?.35:k)+Math.cos(R.t*.7+i)*(gk?.1:.35);if(F.dono===n.fut&&!F.de&&!F.volta){x=n.x;y=n.y;}const dx=x-n.x,dy=y-n.y,d=Math.hypot(dx,dy),st=2.1*dt;n.walking=d>.12;if(n.walking){n.x+=dx/d*Math.min(d,st);n.y+=dy/d*Math.min(d,st);}});}
 // 2.38 · pesca no píer: tudo na cena, sem tela. A boia afunda e você tem um instante para puxar
 const PEIXES=[['sardinha','Uma sardinha!',.34],['tainha','Uma tainha! Isso dá almoço.',.22],['robalo','ROBALO! Eu pesco aqui há trinta anos e nunca vi um desse.',.1],['baiacu','Um baiacu. Devolve, que ele tá bravo.',.12],['bota','Uma bota. O par dela eu já tenho.',.12],['bilhete','Uma garrafa com bilhete dentro!',.1]];
 const BILHETES=['"Se você achou isso, me deve um açaí."','"Não era para jogar no mar. Era para jogar fora."','"Vendo prancha. Motivo: tubarão."','"O melhor horário é sempre o que você tem."','"Mãe, cheguei. Manda a bola."'];
 const FNECO=['Peixe não gosta de pressa.','Fica olhando a boia, não o celular.','Ontem peguei um desse tamanho. Escapou.','Barulho de barco espanta tudo.'];
 function pescador(S){PEOPLE.neco={name:'',rua:true,k:{shirt:'#7A8F6A',hair:'#D5D9D8',skin:'#BB805A',pants:'#4A5A7A',style:'cap',cap:'#E9D3A0',seed:180},at:m=>m>=7*60&&m<18.5*60};S.npcs.push({...npc('neco',28.5,51.4,{sit:true}),rua:true,parado:true,neco:true});
  S.hot({id:'pesca',x:30,y:51,w:1,d:1,h:.6,label:'Pescar',stand:[29,51],use:pesca});}
 const neco=()=>R.scene.npcs.find(n=>n.id==='neco'),conta=x=>{const n=neco();if(n&&present(n))bal(n,x);else toast(x);};
 function pesca(){const q=R.pesca;if(!q||q.fase==='fim'){R.p._dir='down';R.pesca={fase:'espera',t:0,ate:1.6+Math.random()*3.6};Amb.pop();if(!R.seen.pesca){R.seen.pesca=1;conta('Quando a boia afundar, puxa! No ESPAÇO.');}return;}
  if(q.fase==='espera'){conta(q.t<.5?'Calma! Deixa a linha na água.':'Cedo demais! Ele só tava cheirando.');R.pesca={fase:'fim',t:0,peixe:null};return;}
  let r=Math.random(),k=PEIXES[0];for(const x of PEIXES){if((r-=x[2])<0){k=x;break;}}const F=life().flags||{},n=(F['px_'+k[0]]||0)+1,fl={['px_'+k[0]]:n};if(k[0]==='tainha'||k[0]==='robalo')fl.peixe=k[0];save({flags:fl});advance(15);R.pesca={fase:'fim',t:0,peixe:k[0]};Amb.heart();R.particles.push(...[0,1,2].map(i=>({kind:'heart',x:R.p.x,y:R.p.y,z:1,vz:.6+i*.15,life:1.4,dx:(i-1)*.2})));
  conta(k[1]);if(k[0]==='bilhete'){const b=BILHETES[n%BILHETES.length];setTimeout(()=>{if(R&&!busy())say('',b,null,{name:'Bilhete na garrafa',col:'#2F7FB0'});},1700);}
  if(n===1)diary('🎣',{sardinha:'Pescou a primeira sardinha.',tainha:'Pescou uma tainha. O Rô ia gostar.',robalo:'Pescou um robalo! O Rô ia gostar.',baiacu:'Pescou um baiacu e devolveu.',bota:'Pescou uma bota.',bilhete:'Achou uma garrafa com bilhete.'}[k[0]]);}
 function pescaria(dt){const q=R.pesca;if(!q)return;if(R.p.walk||R.scene.id!=='street'){R.pesca=null;return;}q.t+=dt;if(q.fase==='espera'&&q.t>q.ate){q.fase='puxa';q.t=0;Amb.pop();}else if(q.fase==='puxa'&&q.t>(life().flags?.lv_pesca?1.5:.95)){conta(['Escapou! Joga de novo.','Esse foi embora com a isca.','Quase! Mais ligeiro.'][Math.floor(Math.random()*3)]);R.pesca={fase:'fim',t:0,peixe:null};}else if(q.fase==='fim'&&q.t>1.8)R.pesca=null;}
 let _comp=0;function toca(S,dt){const n=S.npcs.find(q=>q.samba);if(!n||!present(n))return;S.npcs.forEach(q=>{if(q.danca)q.walking=true;if(q.samba&&Math.random()<dt*.12&&!(q.emoteT>0))emote(q,'♪');});const D=Math.hypot(R.p.x-34.6,R.p.y-24.3);if(D>11)return;if((_comp-=dt)>0)return;_comp=2;Amb.samba(1-D/11);}
 const FSAMBA=['Chega mais, tem lugar!','Essa é das antigas!','Eu só sei dois passos. São esses.','Bate palma que ajuda!','Toda noite de sábado é aqui.'];
 function useFut(n){const F=R.scene.fut;if(F.voce||F.volta){bal(n,'Calma, já vai!');return;}F.voce=true;F.de=null;bal(n,'Toma, chuta!');chuta(F,R.p.x,R.p.y,()=>{F.espera=.45;},.4);advance(5);if(!R.seen.fut){R.seen.fut=1;diary('⚽','Entrei na pelada da escola.');}}
 /* ---------- 2.61 · a história acontecendo no bairro: quem está onde, cenas, corridas e conversas dos outros ---------- */
 const Hs=Historia;// gente da história entra no mesmo cadastro da vizinhança
 for(const[w,p]of Object.entries(Hs.G))PEOPLE[w]={name:p.nome,k:p.k,col:p.cor,at:()=>true,silent:w==='mae'||w==='pai'};
 for(const[w,p]of Object.entries(Hs.Ge.passantes))PEOPLE['p_'+w]={name:p.nome,k:p.k,col:'#717C7F',at:()=>true,silent:true};
 for(const w of['duda','teo','ro','lia','ze','bene','antonio','kaique'])PEOPLE['x_'+w]={...PEOPLE[w],at:()=>true,silent:true};
 const hAct=p=>api.act({type:'life',prog:'h:'+p,patch:{}}),hDia=()=>R.day==='sun'?6:5,hE=()=>Hs.est(api.get()),idDe=(q,S)=>{const b=Hs.APELIDO[q]||q;return Hs.G[q]?q:Hs.Ge.passantes[q]?'p_'+q:b;};
 const Ba=Hs.Ba,hist=()=>api.get().life?.hist,abertoB=id=>!hist()||Ba.aberto(hist(),id),festaB=()=>hist()?.dia?.festa&&R.day==='sat'?hist().dia.festa:null,ir=(id,at)=>Passa.corte(()=>{if(!R)return;go(id,at);R.fade=0;});
 const pensaAi=t=>{R.pens=t;R.pensF=R.t+3.2+t.length*.06;};
 // o que passa pela cabeça enquanto você anda: primeiro o lugar, depois o resto. Cada pensamento aparece uma vez
 function pensando(S){if(R.pens&&R.t>R.pensF){R.pens=null;R.pensT=R.t;}if(R.pens||R.corrida||R.visita2?.length||R.t<(R.pensQ||0))return;R.pensQ=R.t+.8;const d=R.t-(R.pensT??-30),p=R.p,g=api.get();if(d<9)return;if(S.npcs.some(n=>n.falaT>0&&Math.hypot(n.x-p.x,n.y-p.y)<6))return;
  const L=S.id==='home'?['casa']:S.id==='bar'?['bar']:S.id==='gallery'?['galeria']:Object.entries(Hs.Ge.lugares).filter(([,l])=>l.cena==='street'&&Math.hypot(l.x+.5-p.x,l.y+.5-p.y)<4.2).map(([k])=>k),q=Hs.pensa(g,L)||S.id==='street'&&R.t>6&&d>32&&Hs.pensa(g,['rua']);if(!q)return;try{hAct('pe:'+q.id);}catch(e){}pensaAi(q.t);}
 const feitaH=id=>!!api.get().life?.hist?.ev[id];
 function vaga(S,x,y,min=.95){for(let r=0;r<9;r++){let m=null,md=99;for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){if(Math.max(Math.abs(i),Math.abs(j))!==r)continue;const a=x+i,b=y+j;if(!S.free(a,b)||S.pista?.has(a+','+b)||S.hots.some(h=>h.stand[0]===a&&h.stand[1]===b)||S.npcs.some(n=>Math.hypot(n.x-a-.5,n.y-b-.5)<min))continue;const d=Math.hypot(i,j*1.2);if(d<md){md=d;m=[a,b];}}if(m)return m;}return[x,y];}
 function poeGente(S,q,L,o={}){const id=idDe(q,S),nat=!Hs.G[q]&&!Hs.Ge.passantes[q]&&S.npcs.find(n=>n.id===id&&!n.planOnly);if(nat&&Math.hypot(nat.x-L.x,nat.y-L.y)<7&&!o.novo)return nat;
  const pid=Hs.G[q]||Hs.Ge.passantes[q]?id:'x_'+id;if(!PEOPLE[pid])return null;const[x,y]=vaga(S,L.x,L.y,o.min),n={...npc(pid,x+.5,y+.5),hq:q,janela:o.h||[10,23],name:Hs.nome(api.get(),q)};if(Hs.Ge.passantes[q]?.crianca)n.crianca=true;if(nat)n.nat=id;S.npcs.push(n);return n;}
 function povoa(S){S.papos=[];S.npcs=S.npcs.filter(n=>!n.hq);try{hAct('dia:'+hDia());}catch(e){return;}const g=api.get(),D=g.life.hist.dia,onde=e=>Hs.Ge.lugares[e.onde];
  const elenco=e=>{const p=q=>q==='par'||q==='ex'?Hs.pessoa(g,q):q;return[...new Set([p(e.arco),...e.quem.map(p)])].filter(q=>q&&(Hs.G[q]||Hs.APELIDO[q]||PEOPLE[q]));};
  for(const id of D.cenas){const e=Hs.EV[id],L=onde(e);if(L.cena!==S.id)continue;elenco(e).forEach((q,i)=>{const n=poeGente(S,q,L,{h:e.h,min:i?.95:2.2});if(n&&!i){if(!feitaH(id))n.ev=id;n.chama=e.chama;}});}
  for(const id of D.papos){const e=Hs.EV[id],L=onde(e);if(L.cena!==S.id||feitaH(id))continue;const ns=Object.fromEntries(e.quem.map(q=>[q,poeGente(S,q,L)]));S.papos.push({id,ns,L,l:e.corpo,i:0,t:0});}
  for(const r of Hs.rotina(g,hDia())){const L=Hs.Ge.lugares[r.onde];if(L.cena===S.id)poeGente(S,r.w,L,{h:r.h});}S.entrou=R.t;}
 const natFora=n=>R.visita2?.some(v=>v.nat===n.id)||R.scene.npcs.some(v=>v.nat===n.id&&presenteH(v)),presenteH=n=>!n.janela||R.min>=n.janela[0]*60&&R.min<n.janela[1]*60;
 function useHist(n){if(n.ev&&!feitaH(n.ev)){cenaH(n.ev,n);return;}const w=n.hq,cv=Zap.doDia(api.get(),hDia()).find(c=>c.who===w&&!c.ref.startsWith('h:'));if(cv){const c=Zap.cenaDe(cv);try{api.act({type:'life',prog:'z:ir:'+cv.k,patch:{}});}catch(e){}diary('📌','Cumpri o combinado com '+n.name+'.');say('',c?.t.join(' ')||'Foi um bom dia.',()=>sleep(false),{name:cv.nome[0].toUpperCase()+cv.nome.slice(1)});return;}if(!Hs.G[w]){bal(n,['Oi de novo!','Bom te ver.','Passa mais tarde!'][Math.floor(Math.random()*3)]);return;}
  const op=Hs.puxa(api.get(),w),dia=R.week+R.day,t=()=>Hs.frase(api.get(),w,(R.hn=(R.hn||0)+1)),oi=()=>{try{hAct('oi:'+w+':'+dia);}catch(e){}emote(n,Hs.est(api.get()).par===w?'♥':'♪');advance(5);};
  if(!op.length){const x=t();oi();say(w,x,null,{name:n.name});return;}const x=t();oi();menu(w,[...op.map(o=>({t:o.t,fn:()=>cenaH(o.id,n)})),{t:'Até mais!'}],esc(x),{name:n.name});}
 // uma cena inteira na caixa de conversa
 function cenaH(id,n){let ult=null;R.visita2=(R.visita2||[]);const G=()=>api.get(),e=Hs.EV[id],voce=()=>({name:'Você',k:pal(),col:'#1676B9'}),quem=q=>q==='eu'?['',voce()]:[Hs.G[q]?q:Hs.Ge.passantes[q]?'p_'+q:Hs.APELIDO[q]||q,{name:Hs.nome(G(),q)}];
  const fala=(q,t,segue,mood)=>{const[w,o]=quem(q);ult=[w,t,o];say(w,t,segue,{...o,mood});};
  Hs.toca(id,{get:G,act:p=>{try{hAct(p);hud();}catch(x){toast(x.message);}},fala,narra:(t,segue)=>{ult=['',t,{}];say('',t,segue,{});},pensa:(t,segue)=>{ult=null;say('',t,segue,{k:pal(),pensa:1});},
   escolhe:(ops,k)=>{const u=ult||['','',{}];dialog(u[0],esc(u[1]),ops.map((o,i)=>({t:(o.rom?'♥ ':'')+o.t,disabled:o.preso,fn:()=>k(i)})),u[2]);R.pula?.();},
   nome:segue=>nomeH(segue),sentiu:L=>{const a=L.find(t=>/^af[+-]/.test(t)),v=a?+a.slice(2):0;if(n&&v)emote(n,v<0?'☁':Hs.est(G()).par===n.hq?'♥':'♪');if(v>4)Amb.heart();},
   fim:r=>{R.histT=R.t;ult=null;if(r.volta){save();return;}const rua=e.arco==='rua';if(n)n.ev=null;if(e.titulo&&e.onde!=='fim'&&e.arco!=='papo')diary(rua?'📍':'📖',e.titulo+'.');advance(rua?5:25);save();hud();
    if(n?.ru)n.vai=1;if(r.vai&&Hs.pode(G(),Hs.EV[r.vai])){cenaH(r.vai,n);return;}if(r.ir){R.corrida={...r.ir,tot:r.ir.seg};return;}
    if(e.comb){const c=Zap.doDia(G(),hDia()).find(c=>c.ref==='h:'+id);if(c){try{api.act({type:'life',prog:'z:ir:'+c.k,patch:{}});}catch(x){}dialog('','O dia vai embora sem você perceber.',[{t:'Voltar para casa',fn:()=>sleep(false)}]);}}}});}
 function nomeH(segue){let v='';dialog('','',[{t:'É esse',fn:()=>{try{hAct('nome:'+v);}catch(x){toast(x.message);nomeH(segue);return;}segue();}}]);const i=document.createElement('input');i.className='tw-nome';i.maxLength=18;i.placeholder='O nome dele';i.setAttribute('aria-label','O nome do seu pai');i.oninput=()=>{v=i.value;};i.onkeydown=x=>{x.stopPropagation();if(x.key==='Enter')document.querySelector('#tw-dialog .tw-opts button')?.click();};const d=document.querySelector('#tw-dialog .tw-say');d.onclick=null;d.querySelector('.tw-text').replaceWith(i);setTimeout(()=>i.focus(),60);}
 // sua mãe acha uma foto antiga: é assim que o jogo fica sabendo de você
 function fotoAntiga(){dialog('','Achei você com seis anos, de astronauta. O capacete era uma panela. A vizinha perguntou quem era.',[{t:'Fala que era o astronauta mais bonito da rua.',fn:()=>hAct('g:m')},{t:'Fala que era a astronauta mais bonita da rua.',fn:()=>hAct('g:f')}],{name:'Mãe',col:'#D6534F',k:MOM,mood:'happy'});}
 function anda2(S,n,alvo,vel,dt){n.rt=(n.rt||0)-dt;if(n.rt<=0||!n.path.length){n.rt=.7;const r=route(S,n,alvo);if(r&&r.length)n.path=r;}const t=n.path[0];if(!t){n.walking=false;return;}const dx=t.x-n.x,dy=t.y-n.y,d=Math.hypot(dx,dy),s=vel*dt;if(d<=s){n.x=t.x;n.y=t.y;n.path.shift();}else{n.x+=dx/d*s;n.y+=dy/d*s;}n.walking=true;}
 function histPasso(S,dt){const p=R.p,g=api.get(),h=g.life?.hist;if(!h||busy())return;const D=h.dia,dist=n=>Math.hypot(n.x-p.x,n.y-p.y);
  if(!h.g&&R.t>1.2){fotoAntiga();return;}
  // corrida: o relógio anda, chegar é encostar no lugar
  const c=R.corrida;if(c){c.seg-=dt;const L=Hs.Ge.lugares[c.lugar];if(S.id==='street'&&Math.hypot(L.x+.5-p.x,L.y+.5-p.y)<2.6){R.corrida=null;Amb.heart();cenaH(c.ok);return;}if(c.seg<=0){R.corrida=null;cenaH(c.nao);return;}}
  pensando(S);
  if(S.id==='home'&&R.t-(S.entrou||0)>1.4){const n=S.npcs.find(n=>n.ev&&!feitaH(n.ev)&&present(n));if(n){cenaH(n.ev,n);return;}}
  for(const n of S.npcs)if(n.ev&&n.chama&&!n.chamou&&present(n)&&dist(n)<7&&!S.npcs.some(o=>o!==n&&o.falaT>0&&Math.hypot(o.x-n.x,o.y-n.y)<6)){n.chamou=1;bal(n,Hs.diz(g,n.chama,n.hq));}
  for(const q of S.papos||[]){const ns=Object.values(q.ns).filter(Boolean);if(q.fim||!ns.length||!ns.every(present)||dist(ns[0])>7)continue;if((q.t-=dt)>0)continue;const x=q.l[q.i++];if(!x){q.fim=1;hAct('fim:'+q.id);save();continue;}const n=q.ns[x.q];if(!n)continue;const t=Hs.diz(g,x.t,x.q);bal(n,t);q.t=n.falaT+.25;}
  if(S.id!=='street')return;
  // alguém corre até você
  if(!R.visita2?.length&&!c&&!R.pesca&&R.t-(R.histT||0)>18){const x=D?.rua.find(x=>!feitaH(x.id)&&!R.ign?.[x.id]&&R.min>=x.h&&R.min<x.h+300);if(x){const e=Hs.EV[x.id],l=S.calc.filter(q=>{const d=Math.hypot(q[0]-p.x,q[1]-p.y);return d>7&&d<11;}).map(q=>[q,Math.random()]).sort((a,b)=>a[1]-b[1]).slice(0,12);const de=l.find(([q])=>route(S,{x:q[0]+.5,y:q[1]+.5},near(p.x,p.y)||[0,0])?.length)?.[0];R.histT=R.t;if(de){R.visita2=e.quem.map((q,i)=>{const n=poeGente(S,q,{x:de[0],y:de[1]},{novo:1});if(n){n.janela=null;n.ru=x.id;n.espera=16;if(!i){n.ev=x.id;n.chama2=e.chama;}else n.lado=i;}return n;}).filter(Boolean);for(const n of R.visita2)if(!n.nat&&n.id.startsWith('x_'))n.nat=n.id.slice(2);}}}
  for(const n of[...(R.visita2||[])]){const lider=R.visita2[0];if(n!==lider&&lider?.vai)n.vai=1;if(n.vai){n.sai=(n.sai??9)-dt;n.fuga??=(S.calc.filter(q=>Math.hypot(q[0]-p.x,q[1]-p.y)>14).at(Math.floor(Math.random()*40))||S.calc[0]);anda2(S,n,n.fuga,2.6,dt);if(n.sai<=0||dist(n)>13){S.npcs=S.npcs.filter(q=>q!==n);R.visita2=R.visita2.filter(q=>q!==n);R.histT=R.t;}continue;}
   if(dist(n)>(n.lado?2.5:1.75)&&!n.falou||dist(n)>4){const a=near(p.x,p.y);if(a)anda2(S,n,a,5.2,dt);}else{n.walking=false;n.path=[];if(!n.falou){n.falou=1;if(n.chama2){bal(n,Hs.diz(g,n.chama2,n.hq));emote(n,'♪');}}}
   if(n===lider&&n.falou&&(n.espera-=dt)<=0){(R.ign??={})[n.ru]=1;bal(n,'Deixa, deixa. Já vi alguém ali.');n.vai=1;}}
 }
 // o que está acontecendo fora da tela ganha uma seta na borda
 function bordas(lb,W,H,S){const c=R.corrida,g=api.get(),pts=[];if(S.id!=='street')return pts;if(c){const L=Hs.Ge.lugares[c.lugar];pts.push([L.x+.5,L.y+.5,'pino']);}
  for(const n of S.npcs)if(n.ev&&!n.ru&&!feitaH(n.ev)&&present(n))pts.push([n.x,n.y,'pede']);
  for(const id of g.life?.hist?.dia?.cenas||[]){const e=Hs.EV[id],L=Hs.Ge.lugares[e.onde];if(L.cena==='street'||feitaH(id)||e.h&&(R.min<e.h[0]*60||R.min>=e.h[1]*60))continue;const h=S.hots.find(h=>h.id===L.cena);if(h)pts.push([h.stand[0]+.5,h.stand[1]-.4,'pede']);}
  const P0=LowPoly.cidadeTela(R.p.x,R.p.y,.5);return pts.map(([x,y,k])=>{const q=LowPoly.cidadeTela(x,y,k==='pino'?1.2:1.9),px=q[0]*W,py=q[1]*H,dentro=px>24&&px<W-24&&py>70&&py<H-40;if(dentro)return k==='pede'&&S.npcs.some(n=>n.ev&&n.x===x)?null:{[k]:1,x:px,y:py};
   const a=P0[0]*W,b=P0[1]*H,ux=x-R.p.x,uy=(y-R.p.y),m=Math.hypot(ux,uy)||1,t=Math.min(ux>0?(W-34-a)/(ux/m):ux<0?(34-a)/(ux/m):1e9,uy>0?(H-60-b)/(uy/m):uy<0?(96-b)/(uy/m):1e9);return{[k]:1,x:a+ux/m*t,y:b+uy/m*t,longe:Math.atan2(uy,ux)};}).filter(Boolean);}
 function caixaPai(){const h=hE(),l=h.lemb.map(i=>Hs.Ge.lembrancas[i]).filter(Boolean);dialog('',l.map(esc).join('<br>'),[{t:'Fechar a caixa'}],{name:h.nome?'A caixa de '+h.nome:'A caixa do seu pai',col:'#1676B9'});R.pula?.();}
 const present=n=>{if(!presenteH(n))return false;if(n.hq)return true;if(R.scene&&natFora(n))return false;if((n.praia||n.fut||n.samba)&&chuva()>.15)return false;if(n.samba&&!abertoB('samba')&&festaB()!=='junina'&&festaB()!=='carnaval')return false;const p=PEOPLE[n.id];if(n.planOnly)return !!(R.plan&&R.plan.who===n.id&&R.plan.place===R.scene.id&&Math.abs(R.min-R.plan.at)<=75);if(R.plan&&R.plan.who===n.id&&Math.abs(R.min-R.plan.at)<=75)return R.plan.place===R.scene.id;return p.at(R.min,R.day);};


 /* ---------- casa ---------- */
 function buildHome(g0,L){const S=newScene('home',10,8,'Casa');S.tile=(x,y)=>x<=1&&y>=4?'kitchen':'wood';
  S.sideDoors=[{y:1.2,d:1,col:'#7E5536'}];
  interior(S,'#F3E3BD','#8C6241',{wains:'#88A51B',extra:m=>{
   wallWindow(4.2,6.6,m,'#DD5D2D');S.windows=[[4.2,6.6]];
   frameOnWall(3.3,12,10,'#5EA4BD',(a,b)=>{F(a,b+5,10,3,'#6D8814');F(a+6,b+1,3,3,'#FFD477');});
   frameOnWall(2.3,9,12,'#F5C1C4',(a,b)=>F(a+2,b+3,3,4,'#FFF5DF'));
   // relógio com a hora do passeio
   {const cx=1.1*TT,cy=-WALL+14;O(cx,cy,6,6,'#7E5536');O(cx,cy,5,5,'#FFF5DF');const hh=(R.min/60%12)/12*Math.PI*2;F(cx,cy-4,1,4,'#252D49');F(cx+Math.round(Math.sin(hh)*2),cy-Math.round(Math.cos(hh)*2),1,1,'#DD5D2D');}
   // porta da rua na parede do fundo
   {const a=7.6*TT,top=-30;F(a-1,top-1,18,31,'#F3E3BD');F(a,top,16,30,'#65432B');F(a+3,top+3,10,8,m==='noite'?'#FFD477':'#F3E3BD');F(a+12,top+16,2,2,'#D7C79A');}
   // azulejos e temperos sobre a bancada
   F(0,-14,1*TT,11,'#FFF5DF');for(let x=0;x<TT;x+=4)F(x,-14,1,11,'#D5D9D8');
   F(1,-22,14,2,'#9A704C');[['#DD5D2D',2],['#FAC052',5],['#88A51B',8],['#5EA4BD',11]].forEach(([c2,x])=>F(x,-26,2,4,c2));}});
  S.decor=()=>{// tapete da sala e capacho
   const cozy=L.flags?.homeCozy,a=cozy?'#DD5D2D':'#828C8E',b=cozy?'#C2B080':'#71B4C9';
   F(1*TT,1.4*TT,3.6*TT,2.2*TT,a);F(1*TT+3,1.4*TT+3,3.6*TT-6,2.2*TT-6,b);F(1*TT+6,1.4*TT+6,3.6*TT-12,2.2*TT-12,a);
   for(let i=0;i<4;i++)F(1*TT+10+i*13,1.4*TT+9,6,2.2*TT-18,lit(b,.25));
   for(let yy=1.4*TT+1;yy<3.6*TT-1;yy+=2){F(1*TT-2,yy,2,1,'#F3E3BD');F(4.6*TT,yy,2,1,'#F3E3BD');}
   F(7.5*TT,0,18,6,'#8C6241');for(let i=0;i<3;i++)F(7.5*TT+2,1+i*2,14,1,'#9E8B5B');
   // caminha do gato
   O(7.5*TT,4.5*TT+4,11,6,'#DD5D2D');O(7.5*TT,4.5*TT+3,8,4,'#C2B080');};
  // TV e rack
  S.box(1,0,2,1,.45,'#4B3020',{top:'#7E5536'});S.put(1,0,2,1,()=>{const x0=1.12*TT,y0=-0.45*ZH-18;F(x0,y0,30,18,'#151B30');F(x0+2,y0+2,26,13,R.tvOn?mix('#9AD7FF','#FFD477',(Math.sin(R.t*3)+1)/2):'#252D49');if(!R.tvOn)F(x0+3,y0+3,6,1,'#505C60');F(x0+13,y0+18,4,2,'#151B30');},false,1.05);
  S.hot({id:'tv',x:1,y:0,w:2,d:1,h:1.4,label:'TV',stand:[2,1],use:()=>menu('TV',[{t:'📺 Assistir um pouco (+1h)',fn:watchTV},{t:'Deixar pra lá'}])});
  // estante com a coleção da garrinha
  S.box(0,2.6,.7,1.2,1.85,'#9A704C',{top:'#B58A61'});S.put(0,2.6,.7,1.2,()=>{const col=L.collection||[],top=2.6*TT-1.85*ZH;
   for(let i=0;i<Math.min(8,col.length);i++){const px=2+(i%2)*5,py=top+3+Math.floor(i/2)*5;prizePx(g,px+2,py+2,col[i],2);}
   if(!col.length){F(2,top+3,4,6,'#8A6AA5');F(6,top+5,3,4,'#DD5D2D');F(3,top+12,6,4,'#F4AB2D');}},false,3.81);
  S.hot({id:'shelf',x:0,y:2.6,w:.7,d:1.2,h:1.85,label:'Coleção',stand:[1,2],use:()=>L.hist?.f.caixa?caixaPai():say('Coleção',(L.collection||[]).length?'Prêmios da garrinha: '+[...new Set(L.collection)].map(id=>{const n=L.collection.filter(x=>x===id).length;return PRIZES.find(p=>p.id===id)?.name+(n>1?' ×'+n:'');}).join(', ')+'.':'A prateleira ainda está vazia. A garrinha da galeria está esperando você.')});
  // planta que cresce com os cuidados
  const pl=L.plant||{water:0},stage=Math.min(4,Math.floor((pl.water||0)/2));
  S.put(6,0,1,1,()=>{const k=memo('plant'+stage,16,30,x2=>{const R2=(a,b,w,hh,c2)=>F(a,b,w,hh,c2,x2);
    R2(3,20,10,9,'#DD5D2D');R2(2,19,12,3,'#E97C4F');R2(4,19,8,1,'#4B3020');R2(11,22,2,7,'#BE4D27');
    const Ls=[[8,16,'#6D8814'],[5,14,'#6D8814'],[11,13,'#6D8814'],[8,10,'#97B12B'],[4,9,'#6D8814'],[12,8,'#6D8814'],[8,5,'#97B12B'],[6,3,'#6D8814']];
    Ls.slice(0,4+stage).forEach(([x,y,c2])=>{R2(x-1,y-2,2,5,c2);R2(x-2,y-1,4,3,c2);R2(x,y-2,1,2,lit(c2,.3));R2(x,y+2,1,3,'#526B0D');});
    if(stage>=3){R2(11,4,3,3,'#F5C1C4');R2(12,5,1,1,'#FFD477');}if(stage>=4){R2(3,6,3,3,'#FFD477');R2(4,7,1,1,'#F4AB2D');}});g.drawImage(k,6*TT-1,TT-31);},true,1);
  S.hot({id:'plant',x:6,y:0,w:1,d:1,h:1.2,label:'Planta',stand:[6,1],use:waterPlant});
  // guarda-roupa
  S.box(9,0,1,1,2.1,'#9A704C',{top:'#B58A61'});S.put(9,0,1,1,()=>{const top=TT-2.1*ZH+TT-ZH*0;F(9*TT+2,TT-2.1*ZH+2+0,5,2.1*ZH-4,'#9E8B5B');F(9*TT+9,TT-2.1*ZH+2,5,2.1*ZH-4,'#9E8B5B');F(9*TT+7,TT-ZH,1,2,'#D7C79A');F(9*TT+9,TT-ZH,1,2,'#D7C79A');void top;},false,1.01);
  S.hot({id:'wardrobe',x:9,y:0,w:1,d:1,h:2.1,label:'Guarda-roupa',stand:[9,1],use:wardrobe});
  // sofá voltado para a TV
  S.put(1,3,3,1,()=>{B(.85,3.05,0,.2,.9,.72,'#1676B9',{top:'#8A6AA5'});B(3.95,3.05,0,.2,.9,.72,'#1676B9',{top:'#8A6AA5'});B(1,3.05,0,3,.6,.42,'#8A6AA5',{top:'#9876B7'});
   for(let i=0;i<3;i++)B(1.1+i*.97,3.1,.42,.85,.45,.1,'#5EA4BD',{top:'#83C4D6',edge:false});B(1,3.65,0,3,.3,1.04,'#1676B9',{top:'#9876B7'});if(L.flags?.homeCozy)B(2.3,3.45,1.04,.5,.15,.3,'#F4AB2D');});
  S.hot({id:'sofa',x:1,y:3,w:3,d:1,h:.9,label:'Sofá',stand:[2,2],use:()=>menu('Sofá',[{t:'🛋 Cochilar um pouco (+1h)',fn:()=>{advance(60);diary('🛋','Cochilei no sofá.');say('','Cochilei no sofá. Acordei com a marca da almofada no rosto.');}},{t:'Deixar pra lá'}])});
  // mesa de centro com caneca fumegante
  S.put(2,2,1,1,()=>{B(2.1,2.2,0,.8,.6,.32,'#9A704C',{top:'#B58A61'});const sx=2.45*TT,sy=2.5*TT-.32*ZH;F(sx-2,sy-5,4,5,'#DD5D2D');F(sx+2,sy-4,1,2,'#DD5D2D');F(sx-1,sy-5,2,1,'#4B3020');
   if(R.coffee>0)for(let i=0;i<3;i++){const tt=(R.t*.8+i/3)%1;g.globalAlpha=(1-tt)*.7;F(sx+Math.round(Math.sin(tt*6+i)*2),sy-8-Math.round(tt*10),1,2,'#FFF5DF');g.globalAlpha=1;}});
  // cozinha: bancada com fogão, geladeira e cafeteira
  S.box(0,4,1,2,.9,'#F3E3BD',{top:'#C4CAC9'});S.put(0,4,1,2,()=>{const t=4*TT-.9*ZH;for(const yy of [4,12])F(4,t+yy,8,5,'#505C60');for(const yy of [4,12])F(6,t+yy+1,4,3,'#505C60');
   F(5,t+20,7,9,'#252D49');F(6,t+23,5,5,'#7E5536');if(R.coffee>0){F(7,t+21,3,1,'#F4AB2D');}for(let k=0;k<3;k++)F(TT-1,4*TT+k*7+2,1,5,'#B4BBBB');},false,6.01);
  S.box(0,6,1,1,2.0,'#FFF5DF',{top:'#FFF5DF',front:'#FFF5DF'});S.put(0,6,1,1,()=>{const t=7*TT-2*ZH;F(2,t+10,12,1,'#B4BBBB');F(3,t+3,1,5,'#929C9D');F(3,t+13,1,7,'#929C9D');F(7,t+14,2,2,'#DD5D2D');F(10,t+16,2,2,'#FFD477');},false,7.01);
  S.hot({id:'kitchen',x:0,y:4,w:1,d:2,h:1,label:'Cozinha',stand:[1,5],use:()=>menu('Cozinha',[{t:'☕ Passar um café (+15 min)',fn:()=>{R.coffee=240;advance(15);diary('☕','Passei um café.');say('','A casa ficou com cheiro de café. Levei a caneca para a sala.');}},{t:'🍳 Fazer um lanche (+30 min)',fn:()=>{advance(30);diary('🍳','Fiz um sanduíche caprichado.');say('','Pão na chapa com queijo. Comi em pé, na cozinha.');}},{t:'Agora não'}])});
  // luminária de chão
  S.put(5,2,1,1,()=>{const m=modeOf(R.light),x0=5.5*TT,b=2.5*TT;O(x0,b+1,4,1,'#505C60');F(x0-1,b-24,2,25,'#505C60');for(let i=0;i<8;i++)F(x0-3-(i>>1),b-34+i,6+(i>>1)*2,1,i<7?(m==='noite'?'#F3E3BD':'#F4AB2D'):'#B58A61');});
  S.shades.push([5.5*TT,2.5*TT+2,5,2,.25]);S.lamps.push({x:5.5,y:2.5,z:1.6,r:90,col:'rgba(255,190,110,.6)',indoor:true});
  if(L.flags?.homeCozy){S.box(7,1,1,1,.5,'#A484C1',{top:'#C9ACDD'});S.box(7,1.75,1,.25,1.0,'#9876B7',{solid:false});
   S.put(8,6,1,1,()=>{B(8.3,6.3,0,.4,.4,.45,'#F3E3BD');const sx=8.5*TT,sy=6.5*TT-10;for(const [dx,dy,c2] of [[-4,-4,'#6D8814'],[4,-5,'#88A51B'],[0,-9,'#97B12B']]){F(sx+dx-2,sy+dy-4,4,7,c2);F(sx+dx-1,sy+dy-5,2,1,c2);}});}
  // mesa redonda com frutas
  S.put(8,6,1,1,()=>{B(8.1,6.35,0,.3,.3,.45,'#9A704C');F(8.47*TT,6.5*TT-8,2,8,'#4B3020');O(8.5*TT,6.5*TT-10,7,3,'#B58A61');O(8.5*TT,6.5*TT-11,6,2,'#C2B080');F(8.5*TT-5,6.5*TT-19,10,7,'#252D49');F(8.5*TT-4,6.5*TT-18,8,5,'#9AD7FF');F(8.5*TT-6,6.5*TT-12,12,2,'#929C9D');F(8.5*TT+3,6.5*TT-13,3,2,'#FFD477');});
  S.solid(5,5,2,1);S.solid(9,4,1,2);S.hot({id:'mesa',x:5,y:5,w:2,d:1,h:.9,label:'Mesa de jantar',stand:[5,6],use:mesaJantar});
  S.hot({id:'study',x:8,y:6,w:1,d:1,h:1,label:'Estudar os resultados',stand:[7,6],use:studyWeekend});
  S.hot({id:'bedroom',x:0,y:1,w:.2,d:1.2,h:1.95,label:'Porta do quarto',stand:[0,1],use:bedroomDoor});
  S.hot({id:'front',x:7.6,y:0,w:1,d:.2,h:1.95,label:'Sair para a rua',stand:[8,0],use:()=>ir('street',{x:14,y:21})});
  S.cat={x:7.5,y:4.5,tx:7.5,ty:4.5,state:'sleep',t:0,face:1};
  S.spawn=g0.office?{x:8,y:1}:{x:1,y:1};
  return S;}

 /* ---------- rua ---------- */
 /* ---------- cidade (1.53): mapa em tiles com morro, canal, praça irregular e orla ----------
    O chão é desenhado pixel a pixel a partir de uma grade de tiles (cantos de calçada arredondados; grama, terra,
    areia e mar com borda irregular) e fica pronto uma vez só. Andar, clicar e colidir continuam em tiles. */
 const CW=72,CHT=54,GRA=0,ROA=1,SID=2,PLA=3,SAN=4,SEA=5,WOO=6,LOT=7,DIR=8,CAL=9,CAN=10,LED=11,STA=12,VWA=13,COU=14;
 const CNAT=[1,0,0,0,1,1,0,0,1,0,0,0,0,0,0],CTN=['grass','road','stone','cobble','sand','water','wood','lot','dirt','calc','canal','ledge','stairs','vwall','court'];
 const Q=(x2,x,y,w,h,col)=>F(x,y,w,h,col,x2),Ov=(x2,cx,cy,rx,ry,col)=>O(cx,cy,rx,ry,col,x2),Dc=(x2,cx,cy,r,col)=>O(cx,cy,r,r,col,x2);
 function vn(x,y,s){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf),a=hsh(xi,yi,s),b=hsh(xi+1,yi,s),c2=hsh(xi,yi+1,s),d=hsh(xi+1,yi+1,s);return a+(b-a)*u+(c2-a)*v+(a-b-c2+d)*u*v;}
 const CICONS={casa:['.XX.XX.','XRRXRRX','XRRRRRX','.XRRRX.','..XRX..','...X...'],caneca:['.WWWW..','XYYYYX.','XYYYYXX','XYYYYX.','XYYYYX.','.XXXX..'],pao:['..XXX..','.XBBBX.','XBLBLBX','XBBBBBX','.XXXXX.'],
  sacola:['..XXX..','.X...X.','XRRRRRX','XRRRRRX','XRRWRRX','XXXXXXX'],cruz:['..GGG..','..GGG..','GGGGGGG','GGGGGGG','..GGG..','..GGG..'],livro:['XXXXXXX','XWWXWWX','XWWXWWX','XWWXWWX','XXXXXXX'],sorvete:['..XXX..','.XRRRX.','.XRWRX.','..XXX..','..XLX..','...X...']};
 const CIPAL={X:'#252D49',R:'#DD5D2D',W:'#FFF5DF',Y:'#F4AB2D',B:'#B7A572',L:'#E3CEA5',G:'#7B9718'};
 function cicon(x2,x,y,rows){rows.forEach((row,j)=>[...row].forEach((ch,i)=>{if(CIPAL[ch])Q(x2,x+i,y+j,1,1,CIPAL[ch]);}));}
 function ctile(g,type,x,y){const px=x*TT,py=y*TT,h=k=>hsh(x,y,k),rx=k=>Math.floor(h(k)*16);
  if(type==='grass'){Q(g,px,py,TT,TT,'#88A51B');for(let k=0;k<7;k++)Q(g,px+rx(k),py+rx(k+20),1+(k%2),1,'#7B9718');
   for(let k=0;k<4;k++){const a=Math.min(14,rx(k+40)),b=Math.min(13,rx(k+60));Q(g,px+a,py+b,1,2,'#A6BE3B');Q(g,px+a+1,py+b+1,1,1,'#A6BE3B');}
   if(h(99)<.1){const a=3+Math.floor(h(98)*10),b=3+Math.floor(h(97)*10),c2=['#FFF5DF','#FFD477','#EEB2B9'][Math.floor(h(96)*3)];Q(g,px+a,py+b-1,1,1,c2);Q(g,px+a-1,py+b,3,1,c2);Q(g,px+a,py+b+1,1,1,c2);Q(g,px+a,py+b,1,1,'#F4AB2D');}}
  else if(type==='stone'){Q(g,px,py,TT,TT,'#D7C79A');for(const yy of [0,8]){Q(g,px,py+yy,TT,1,'#AC9965');Q(g,px,py+yy+1,TT,1,'#E3CEA5');Q(g,px+(yy?8:0),py+yy,1,8,'#AC9965');}for(let k=0;k<3;k++)Q(g,px+rx(k),py+rx(k+9),1,1,'#C2B080');}
  else if(type==='cobble'){Q(g,px,py,TT,TT,'#AC9965');for(let r=0;r<4;r++){const o=(r+y)%2?2:0;for(let c2=-1;c2<4;c2++){const x0=Math.max(px,px+o+c2*4),x1=Math.min(px+16,px+o+c2*4+3);if(x1<=x0)continue;const tn=['#D7C79A','#C2B080','#D7C79A'][Math.floor(hsh(x*5+c2,y*4+r,6)*3)];Q(g,x0,py+r*4,x1-x0,3,tn);Q(g,x0,py+r*4,1,1,lit(tn,.25));}}}
  else if(type==='road'){Q(g,px,py,TT,TT,'#505C60');for(let k=0;k<7;k++)Q(g,px+rx(k),py+rx(k+9),1,1,k%2?'#616C6F':'#505C60');}
  else if(type==='lot'){Q(g,px,py,TT,TT,'#616C6F');for(let k=0;k<6;k++)Q(g,px+rx(k),py+rx(k+9),1,1,k%2?'#717C7F':'#505C60');}
  else if(type==='sand'){Q(g,px,py,TT,TT,'#D7C79A');for(let k=0;k<9;k++)Q(g,px+rx(k),py+rx(k+9),1,1,k%3?'#C2B080':'#F3E3BD');}
  else if(type==='dirt'){Q(g,px,py,TT,TT,'#C2B080');for(let k=0;k<8;k++)Q(g,px+rx(k),py+rx(k+9),1,1,k%2?'#AC9965':'#D7C79A');if(h(50)<.3)Q(g,px+rx(51),py+rx(52),2,1,'#AC9965');}
  else if(type==='wood'){Q(g,px,py,TT,TT,'#B58A61');for(let c2=0;c2<4;c2++){const xx=px+c2*4,tone=hsh(x*4+c2,y,4)<.5?'#B58A61':'#A77D56';Q(g,xx,py,3,TT,tone);Q(g,xx,py,1,TT,'#B58A61');Q(g,xx+3,py,1,TT,'#7E5536');Q(g,xx,py+((Math.floor(hsh(x*4+c2,y,5)*3))*5)%16,3,1,'#7E5536');}}
  else if(type==='water'){Q(g,px,py,TT,TT,'#3983A3');for(let k=0;k<5;k++)Q(g,px+rx(k),py+rx(k+9),2,1,k%2?'#5EA4BD':'#3983A3');if(h(50)<.35)Q(g,px+rx(51),py+rx(52),4,1,'#83C4D6');}
  else if(type==='canal'){Q(g,px,py,TT,TT,'#3983A3');for(let k=0;k<4;k++)Q(g,px+rx(k),py+rx(k+9),3,1,k%2?'#3983A3':'#2D6D89');}
  else if(type==='court'){Q(g,px,py,TT,TT,'#6D8814');for(let k=0;k<5;k++)Q(g,px+rx(k),py+rx(k+9),1,1,'#607A11');}}
 let CITY=null;
 function cityData(){if(CITY)return CITY;const W=CW*TT,H=CHT*TT,N=W*H,G=new Uint8Array(CW*CHT);
  const Fl=(t,x,y,w,h)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(i>=0&&j>=0&&i<CW&&j<CHT)G[j*CW+i]=t;};
  const gt=(x,y)=>G[Math.max(0,Math.min(CHT-1,y))*CW+Math.max(0,Math.min(CW-1,x))];
  const trail=(pts,w)=>{for(let k=0;k<pts.length-1;k++){const [a,b]=pts[k],[c2,d]=pts[k+1],n=Math.max(1,Math.abs(c2-a),Math.abs(d-b));for(let s=0;s<=n;s++)Fl(DIR,Math.round(a+(c2-a)*s/n),Math.round(b+(d-b)*s/n),w,w);}};
  // morro do parque com muro de arrimo e escadas
  Fl(SAN,2,2,6,4);Fl(SEA,17,2,6,4);Fl(SEA,19,6,3,1);
  trail([[6,9],[6,7],[9,6],[13,6],[16,8],[22,8],[22,9]],2);trail([[13,6],[14,3],[15,0]],2);trail([[22,8],[25,6],[27,2],[27,0]],2);trail([[6,7],[5,5]],2);
  Fl(LED,0,11,31,1);Fl(STA,6,11,2,1);Fl(STA,22,11,2,1);Fl(VWA,30,0,1,11);
  // adro da igreja, canal, frente da escola e quadra da escola
  Fl(PLA,31,11,18,1);Fl(CAN,49,0,3,40);Fl(SID,52,11,20,1);Fl(COU,65,2,7,7);
  // avenida principal e ruas que descem até a orla
  Fl(SID,0,12,CW,1);Fl(ROA,0,13,CW,2);Fl(SID,0,15,CW,1);
  for(const x of [17,58]){Fl(SID,x,16,1,19);Fl(ROA,x+1,15,2,21);Fl(SID,x+3,16,1,19);}
  Fl(SID,0,21,17,1);Fl(ROA,0,22,18,2);Fl(SID,0,24,17,1);
  // praça com canteiros e passagem até a orla
  Fl(PLA,21,16,25,9);Fl(GRA,23,17,3,2);Fl(GRA,23,22,3,2);Fl(PLA,33,25,3,10);
  // calçadas do canal, mesinhas da sorveteria, galeria e estacionamento
  Fl(SID,47,16,2,19);Fl(SID,52,16,2,19);Fl(PLA,54,22,4,2);Fl(SID,62,23,10,1);Fl(LOT,62,24,10,11);
  // orla
  Fl(SID,0,35,CW,1);Fl(ROA,0,36,CW,2);Fl(CAL,0,38,CW,2);Fl(SAN,0,40,CW,CHT-40);Fl(SEA,49,40,3,CHT-40);Fl(WOO,28,41,2,12);
  const shoreY=x=>{const q=x&~1;return 48*TT+9*Math.sin(q/57)+5*Math.sin(q/21+1.3);};
  const RAD=(a,b)=>{if(CNAT[a]&&CNAT[b])return 7;if((a===ROA&&b===SID)||(a===SID&&b===ROA))return 6;for(const h of [CAN,LED,STA,VWA,CAL,WOO,ROA])if(a===h||b===h)return 0;return 4;};
  const corner=(x,y)=>{const tx=x>>4,ty=y>>4,lx=x&15,ly=y&15,t=gt(tx,ty);
   for(const sx of [-1,1])for(const sy of [-1,1]){const ix=sx<0?lx:15-lx,iy=sy<0?ly:15-ly;if(ix>=8||iy>=8)continue;
    const n1=gt(tx+sx,ty),n2=gt(tx,ty+sy),d=gt(tx+sx,ty+sy);if(n1!==n2||n1!==d||n1===t)continue;
    const r=RAD(t,n1);if(r&&ix<r&&iy<r){const a=r-ix-.5,b=r-iy-.5;if(a*a+b*b>r*r)return n1;}}
   return t;};
  const TY=new Uint8Array(N);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){let t=corner(x,y);
   if(CNAT[t]){const qx=x&~1,qy=y&~1,jx=Math.round((vn(qx/7,qy/7,1)-.5)*9),jy=Math.round((vn(qx/7,qy/7,2)-.5)*9),t2=corner(Math.max(0,Math.min(W-1,x+jx)),Math.max(0,Math.min(H-1,y+jy)));if(CNAT[t2])t=t2;}
   if(t===SAN&&y>shoreY(x))t=SEA;TY[y*W+x]=t;}
  const calc=(x,y)=>{const yy=y-38*TT;if(yy>=30)return '#D7C79A';const ph=yy+3.5*Math.sin(x*Math.PI/12);return Math.floor((ph+20)/5)%2?'#505C60':'#F3E3BD';};
  const ledge=(x,y)=>{const ly=y&15,lip=2+Math.floor(vn((x&~1)/5,3,7)*3);if(ly<lip)return ly===lip-1?'#6D8814':'#88A51B';if(ly>=14)return ly===15?'#505D4A':'#616C6F';
   const r=Math.floor((ly-lip)/4),off=(r%2)*5,bx=(x+off)%10,yy=(ly-lip)%4;if(bx===0||yy===3)return '#717C7F';const dark=hsh(Math.floor((x+off)/10),r+(y>>4)*5,8)>=.5;return yy===0?(dark?'#929C9D':'#B4BBBB'):(dark?'#929C9D':'#929C9D');};
  const stairs=(x,y)=>{const tx=x>>4,ty=y>>4,lx=x&15,ly=y&15;if((gt(tx-1,ty)!==STA&&lx<2)||(gt(tx+1,ty)!==STA&&lx>13))return '#717C7F';const b=ly%4;return b===0?'#F3E3BD':b===3?'#929C9D':'#D7C79A';};
  const [cv2,x2]=mkc(W,H),img=x2.createImageData(W,H),a=img.data,[,tg]=mkc(16,16),cache=new Map(),RGB={};
  const put=(i,hx)=>{const v=RGB[hx]||(RGB[hx]=rgb(hx));a[i*4]=v[0];a[i*4+1]=v[1];a[i*4+2]=v[2];};
  const tex=(t,tx,ty)=>{const k=t*65536+ty*CW+tx;let d=cache.get(k);if(!d){tg.setTransform(1,0,0,1,0,0);tg.clearRect(0,0,16,16);tg.setTransform(1,0,0,1,-tx*TT,-ty*TT);ctile(tg,CTN[t],tx,ty);d=tg.getImageData(0,0,16,16).data;cache.set(k,d);}return d;};
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,t=TY[i];let hx=null;
   if(t===CAL)hx=calc(x,y);else if(t===LED)hx=ledge(x,y);else if(t===STA)hx=stairs(x,y);else if(t===VWA&&(x&15)>=10)hx=(x&15)<12?'#A3ABAC':'#717C7F';
   if(hx)put(i,hx);else{const d=tex(t===VWA?GRA:t,x>>4,y>>4),j=((y&15)*16+(x&15))*4;a[i*4]=d[j];a[i*4+1]=d[j+1];a[i*4+2]=d[j+2];}a[i*4+3]=255;}
  // bordas: meio-fio, grama escura, espuma, margens do canal e pontes
  const at=(x,y)=>x<0||y<0||x>=W||y>=H?-1:TY[y*W+x];
  const near=(x,y,t,d)=>{for(let k=1;k<=d;k++)if(at(x-k,y)===t||at(x+k,y)===t||at(x,y-k)===t||at(x,y+k)===t)return k;return 0;};
  const MAN=new Set([ROA,SID,PLA,LOT,CAL,STA,COU,CAN,WOO]),DECK=new Set([ROA,SID,CAL,PLA]),WET=new Set([CAN,SEA]),out=[];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,t=TY[i];let hx=null;
   if(t===SID){const r=near(x,y,ROA,2);if(r===1)hx='#828C8E';else if(r===2)hx='#B7A572';else if(near(x,y,GRA,1))hx='#AC9965';for(let k=1;k<=3;k++)if(at(x,y-k)===LED){hx='#AC9965';break;}}
   else if(t===ROA){if(near(x,y,SID,1)||near(x,y,CAL,1))hx='#505C60';}
   else if(t===CAL){if(near(x,y,ROA,1))hx='#828C8E';else if(near(x,y,SAN,2)||near(x,y,SEA,2))hx='#D7C79A';}
   else if(t===GRA){if(at(x-1,y)===VWA||at(x-2,y)===VWA||at(x-3,y)===VWA)hx='#6D8814';else{const n=[at(x-1,y),at(x+1,y),at(x,y-1),at(x,y+1)];if(n.some(v=>MAN.has(v)))hx='#6D8814';else if(n.some(v=>v===DIR||v===SAN||v===SEA))hx='#7B9718';}}
   else if(t===DIR){if(near(x,y,GRA,1))hx='#AC9965';}
   else if(t===PLA){const r=near(x,y,GRA,2);if(r===1)hx='#9E8B5B';else if(r===2)hx='#AC9965';}
   else if(t===LOT){if([at(x-1,y),at(x+1,y),at(x,y-1),at(x,y+1)].some(v=>v!==LOT&&v>=0))hx='#828C8E';}
   else if(t===SAN){if(near(x,y,SEA,1))hx='#B58A61';else for(let k=2;k<=4;k++)if(at(x,y+k)===SEA){hx='#C2B080';break;}}
   else if(t===WOO){if([at(x-1,y),at(x+1,y)].some(v=>v===SEA||v===SAN))hx='#7E5536';}
   if(WET.has(t)){let d=0,u=-1;for(let k=1;k<=9;k++){const v=at(x,y-k);if(!WET.has(v)){d=k;u=v;break;}}
    if(t===CAN){const side=[1,2,3].find(k=>{const l=at(x-k,y),r=at(x+k,y);return(l>=0&&l!==CAN)||(r>=0&&r!==CAN);});
     if(side)hx=side===1?'#AC9965':'#D7C79A';else if((at(x,y+1)!==CAN&&at(x,y+1)>=0)||(at(x,y+2)!==CAN&&at(x,y+2)>=0))hx='#D7C79A';
     else if(d&&d<=5)hx=y%4===0?'#717C7F':'#929C9D';else if(d&&d<=8)hx='#20566F';}
    else if(d&&DECK.has(u)){if(d<=5)hx=y%4===0?'#717C7F':'#929C9D';else if(d<=8)hx='#20566F';}
    else if(d&&u===SAN){if(d<=2)hx='#FFF5DF';else if(d<=5)hx='#83C4D6';}
    else if(d&&(u===GRA||u===DIR)){if(d<=2)hx='#26617C';else if(d<=4)hx='#83C4D6';}
    if(t===SEA&&!hx&&(at(x-1,y)===WOO||at(x+1,y)===WOO))hx='#26617C';}
   if(hx)out.push(i,hx);}
  for(let k=0;k<out.length;k+=2)put(out[k],out[k+1]);
  x2.putImageData(img,0,0);
  // sinalização: faixas, faixas de pedestre, bueiros, vagas e linhas das quadras
  const Y='#E3CEA5',Wz='#F3E3BD',S2=(x,y,w,h,col)=>Q(x2,x,y,w,h,col);
  const dashH=(y,x0,x1,skip)=>{for(let x=x0;x<x1;x+=14)if(!skip.some(([s,e])=>x+6>s&&x<e))S2(x,y-1,7,2,Y);};
  const dashV=(x,y0,y1,skip)=>{for(let y=y0;y<y1;y+=14)if(!skip.some(([s,e])=>y+6>s&&y<e))S2(x-1,y,2,7,Y);};
  const cruz=[[16*TT,22*TT],[57*TT,63*TT]];dashH(14*TT,0,W,cruz);dashH(37*TT,0,W,cruz);dashH(23*TT,0,16*TT,[]);dashV(19*TT,17*TT,34*TT,[[20*TT,26*TT]]);dashV(60*TT,17*TT,34*TT,[]);
  const zebraX=(x0,y0,w,h)=>{for(let x=x0;x<x0+w;x++)if((x-x0)%5<3)S2(x,y0,1,h,Wz);},zebraY=(x0,y0,w,h)=>{for(let y=y0;y<y0+h;y++)if((y-y0)%5<3)S2(x0,y,w,1,Wz);};
  for(const x of [18,59]){zebraX(x*TT+1,16*TT+2,30,11);zebraX(x*TT+1,34*TT+3,30,11);}
  for(const x of [16,22,36,57,63])zebraY(x*TT+2,13*TT+1,11,30);for(const x of [16,22,34,57,63])zebraY(x*TT+2,36*TT+1,11,30);zebraY(15*TT+2,22*TT+1,11,30);
  for(const [x,y] of [[120,216],[700,230],[1000,588],[400,600],[296,450],[956,300]]){Ov(x2,x,y,4,2,'#505C60');S2(x-3,y,7,1,'#505C60');}
  for(let k=0;k<=8;k++){const x=62*TT+1+k*20;S2(x,25*TT-2,1,32,Wz);S2(x,31*TT-2,1,32,Wz);}for(let x=62*TT+8;x<72*TT-8;x+=12)S2(x,28*TT+7,6,2,Y);
  {const x0=65*TT+4,y0=2*TT+4,w=7*TT-8,h=7*TT-8,mx=x0+(w>>1),my=y0+(h>>1);S2(x0,y0,w,1,Wz);S2(x0,y0+h-1,w,1,Wz);S2(x0,y0,1,h,Wz);S2(x0+w-1,y0,1,h,Wz);S2(mx,y0,1,h,Wz);
   for(let k=0;k<64;k++){const an=k/64*6.283;S2(Math.round(mx+Math.cos(an)*12),Math.round(my+Math.sin(an)*12),1,1,Wz);}for(const gx of [x0-3,x0+w])S2(gx,my-12,3,24,'#FFF5DF');
   for(const [ax,dir] of [[x0,1],[x0+w-1,-1]]){S2(Math.min(ax,ax+dir*15),my-18,16,1,Wz);S2(Math.min(ax,ax+dir*15),my+18,16,1,Wz);S2(ax+dir*15,my-18,1,37,Wz);}}
  for(let k=0;k<3;k++){S2(35*TT-k*3,11*TT+k*3,3*TT+k*6,3,k%2?'#E3CEA5':'#D7C79A');S2(35*TT-k*3,11*TT+k*3+2,3*TT+k*6,1,'#AC9965');}
  {const x0=5*TT+4,y0=42*TT,w=9*TT-8,h=4*TT;S2(x0,y0,w,1,'#FFF5DF');S2(x0,y0+h,w,1,'#FFF5DF');S2(x0,y0,1,h,'#FFF5DF');S2(x0+w,y0,1,h+1,'#FFF5DF');}
  for(const [x,y,cc] of [[376,742,'#E36C3E'],[860,726,'#F4AB2D'],[1020,736,'#7C5E93']])for(let j=0;j<10;j++)for(let i=0;i<22;i++)S2(x+i,y+j,1,1,(i>>2)%2?'#FFF5DF':cc);
  for(let y=41*TT;y<53*TT;y+=12){S2(28*TT-2,y,2,4,'#714C31');S2(30*TT,y,2,4,'#714C31');}
  // tiles onde não se anda: mar, lago, canal, muro do morro
  const hard=new Uint8Array(CW*CHT);for(let ty=0;ty<CHT;ty++)for(let tx=0;tx<CW;tx++){const t=G[ty*CW+tx],c2=TY[(ty*TT+8)*W+tx*TT+8];if([CAN,LED,VWA].includes(t)||c2===SEA)hard[ty*CW+tx]=1;}
  const sparks=[];for(let i=0;i<700;i++){const x=Math.floor(hsh(i,1,3)*W),y=Math.floor(hsh(i,2,3)*H);if(TY[y*W+x]===SEA)sparks.push([x,y,hsh(i,3,3)*6.28]);}
  return (CITY={G,TY,W,H,img:cv2,hard,sparks});}

 /* objetos da cidade: imagem pronta por quadro (e por luz, nos prédios), contorno roxo-escuro, ordenada pela base */
 // obstáculos de luz da cidade (LightingSystem): ret x,y,w,d ou círculo cx,cy,r; ht em tiles
 function occ(S,o){(S.occ||(S.occ=[])).push(o);}
 function cobj(S,o){o.ox=o.ox||0;o.fw=o.fw||1;o.fh=o.fh||1;const key='cty'+o.tx+','+o.ty+':'+o.cw+'x'+o.ch+(o.k||'');
  for(let i=o.tx-1;i<o.tx+o.fw+1;i++)for(let j=o.ty-1;j<o.ty+o.fh+2;j++)S.res.add(i+','+j);
  S.put(o.tx,o.ty,o.fw,o.fh,()=>{const m=o.night?modeOf(R.light):'',fr=o.frames?Math.floor(R.t*(o.fps||1.5)+(o.phase||0))%o.frames:0,ln=o.line===false?false:(o.line||'#252D49'),img=memo(key+fr+m,o.cw,o.ch,x2=>o.paint(x2,fr,m||'dia'),ln);if(window.LightingSystem&&(o.facade||m==='noite'))LightingSystem.tag(img,{facade:!!o.facade,alt:m==='noite'?()=>memo(key+fr+'tarde',o.cw,o.ch,x2=>o.paint(x2,fr,'tarde'),ln):null});g.drawImage(img,o.tx*TT+o.ox-1,(o.ty+o.fh)*TT-o.ch-1+(o.oy||0));},o.solid!==false,o.sort);
  return o;}
 const glassOf=(m,on)=>m==='noite'?(on?'#FFD477':'#252D49'):m==='tarde'?'#C2B080':'#83C4D6';

 // os prédios de verdade estão em src/lowpoly/predios.js; aqui só o lugar, a sombra e um bloco liso para quem não tem 3D
 function bloco(g,cw,ch,rD,W,m){Q(g,0,0,cw,rD,lit(W,.2));Q(g,0,rD,cw,ch-rD,W);for(let y=rD+5;y<ch-20;y+=18)for(let x=4;x<cw-8;x+=16)Q(g,x,y,8,9,glassOf(m,(x+y)%3));Q(g,(cw>>1)-5,ch-18,10,18,dk(W,.4));}
 function predio(S,o){
  const cw=o.fw*TT,casa=o.ground==='casa',rD=o.roofD||(o.telha?26:20),gH=casa?30:26,fH=18,up=o.floors-1,ch=rD+gH+up*fH,fh=Math.ceil(ch/TT),ty=o.base-fh+1,top=fh*TT-ch;
  occ(S,{x:o.tx*TT,y:(o.base+1)*TT-rD,w:cw,d:rD,ht:(ch-rD)/ZH});S.rects.push([(o.tx+o.fw)*TT,ty*TT+top+rD,6,ch-rD,.2],[o.tx*TT,(o.base+1)*TT,cw,3,.22]);
  for(const s of o.shops||[])S.lamps.push({x:o.tx+s.x+s.w/2,y:o.base+1.3,z:0,r:34,win:true,col:'rgba(255,190,100,.24)',k:true});
  if(!o.shops)S.lamps.push({x:o.tx+(casa?o.door+.5:o.fw/2),y:o.base+1.3,z:0,r:26,win:true,col:'rgba(255,190,100,.2)',k:true});
  return cobj(S,{tx:o.tx,ty,fw:o.fw,fh,cw,ch,night:true,facade:true,paint:(g,fr,m)=>bloco(g,cw,ch,rD,o.wall,m)});}
 function igreja(S,tx,base){occ(S,{x:tx*TT,y:(base+1)*TT-30,w:9*TT,d:30,ht:10});const fw=9,cw=fw*TT,ch=150,fh=Math.ceil(ch/TT),ty=base-fh+1;S.rects.push([(tx+fw)*TT,(ty*TT+fh*TT-ch)+20,6,ch-20,.2]);
  S.lamps.push({x:tx+4.5,y:base+1.4,z:0,r:30,win:true,col:'rgba(255,190,100,.22)',k:true});
  return cobj(S,{tx,ty,fw,fh,cw,ch,night:true,facade:true,paint:(g,fr,m)=>bloco(g,cw,ch,40,'#F3E3BD',m)});}
 function shopping(S,tx,base){occ(S,{x:tx*TT,y:(base+1)*TT-32,w:10*TT,d:32,ht:4.7});const fw=10,cw=fw*TT,rD=32,ch=rD+56,fh=Math.ceil(ch/TT),ty=base-fh+1;S.rects.push([(tx+fw)*TT,ty*TT+(fh*TT-ch)+rD,6,ch-rD,.2]);
  for(const dx of [2,5,8])S.lamps.push({x:tx+dx,y:base+1.3,z:0,r:34,win:true,col:'rgba(255,150,220,.2)',k:true});
  return cobj(S,{tx,ty,fw,fh,cw,ch,night:true,facade:true,paint:(g,fr,m)=>bloco(g,cw,ch,rD,'#C9ACDD',m)});}
 function pine(S,x,y){occ(S,{cx:x*TT+8,cy:(y+1)*TT-4,r:5,ht:3,can:9});S.shades.push([x*TT+9,y*TT+13,11,4,.3]);
  return cobj(S,{tx:x,ty:y,cw:30,ch:46,ox:-7,frames:2,fps:1,phase:x*.29+y*.5,k:'pine',paint(g,f){Q(g,13,34,5,10,'#7E5536');Q(g,16,34,2,10,'#65432B');Q(g,10,42,11,3,'#714C31');
   for(const [cy,rx,ry,c2] of [[32,14,6,'#3F4C3A'],[24,12,6,'#526B0D'],[16,9,6,'#526B0D'],[8,6,5,'#6D8814']]){const s=cy<20?f:0;Ov(g,15+s,cy,rx,ry,c2);Q(g,15-rx+4+s,cy-ry+2,rx-2,1,lit(c2,.25));}Q(g,13+f,3,3,1,'#88A51B');}});}
 function bush(S,x,y){occ(S,{cx:x*TT+8,cy:(y+1)*TT-5,r:7,ht:.9});return cobj(S,{tx:x,ty:y,cw:20,ch:15,ox:-2,k:'bush',paint(g){for(const [a,b,r] of [[6,9,5],[13,9,5],[10,6,5]])Dc(g,a,b,r,'#526B0D');for(const [a,b,r] of [[7,7,3],[12,6,3]])Dc(g,a,b,r,'#6D8814');Q(g,8,4,2,1,'#88A51B');Q(g,12,4,2,1,'#88A51B');}});}
 function palm(S,x,y){occ(S,{cx:x*TT+8,cy:(y+1)*TT-4,r:3,ht:3.8,can:11});S.shades.push([x*TT+9,y*TT+13,9,3,.28]);
  return cobj(S,{tx:x,ty:y,cw:44,ch:62,ox:-14,frames:2,fps:1.1,phase:x*.3,paint(g,f){
   for(let k=0;k<46;k++){const yy=60-k,xx=Math.round(22+Math.sin(k/28)*5);Q(g,xx-2,yy,5,1,k%5===0?'#7E5536':'#A77D56');Q(g,xx+2,yy,1,1,'#7E5536');}
   const hx=Math.round(22+Math.sin(46/28)*5),hy=14;
   for(const [dx,dy] of [[-1,-.4],[1,-.4],[-.9,.4],[.9,.4],[-.35,-1],[.4,-1]])for(let s=0;s<17;s++){const t=s/17,px=hx+dx*s*1.25+(f?t*t*2:0),py=hy+dy*s*.75+t*t*9;Dc(g,Math.round(px),Math.round(py),Math.max(1,Math.round(2.6*(1-t*.7))),s<7?'#6D8814':'#526B0D');if(s%3===1&&s<12)Q(g,Math.round(px),Math.round(py)-1,1,1,'#88A51B');}
   Dc(g,hx-2,hy+3,2,'#714C31');Dc(g,hx+2,hy+3,2,'#714C31');Dc(g,hx,hy+1,3,'#6D8814');}});}
 function cityLamp(S,x,y){(S.poles||(S.poles=[])).push([(x+.5)*TT,(y+.85)*TT,2.6]);lampPost(S,x,y);S.block.delete(x+','+y);S.res.add(x+','+y);}
 function semaforo(S,x,y,ox){(S.poles||(S.poles=[])).push([x*TT+ox+5,(y+1)*TT-2,2.4]);return cobj(S,{tx:x,ty:y,cw:10,ch:40,ox,solid:false,paint(g){Q(g,4,16,2,22,'#505C60');Q(g,5,16,1,22,'#505C60');Q(g,2,36,6,4,'#252D49');Q(g,1,0,8,17,'#252D49');Dc(g,5,4,2,'#DD5D2D');Q(g,4,3,1,1,'#F5C1C4');Dc(g,5,9,2,'#65432B');Dc(g,5,14,2,'#3F4C3A');}});}
 function lixeira(S,x,y){return cobj(S,{tx:x,ty:y,cw:7,ch:12,ox:5,solid:false,paint(g){Q(g,0,2,7,9,'#F4AB2D');Q(g,0,2,7,1,lit('#F4AB2D',.3));Q(g,0,0,7,2,'#505C60');Q(g,1,4,5,1,dk('#F4AB2D',.2));}});}
 function chafariz(S,x,y){occ(S,{cx:x*TT+24,cy:(y+2)*TT-10,r:16,ht:1});S.shades.push([x*TT+26,y*TT+30,26,6,.22]);
  return cobj(S,{tx:x,ty:y,fw:3,fh:2,cw:52,ch:44,ox:-2,frames:3,fps:4,paint(g,f){
   Ov(g,26,30,25,11,'#929C9D');Q(g,1,30,51,6,'#929C9D');Ov(g,26,29,25,10,'#D5D9D8');Ov(g,26,29,21,8,'#3983A3');Ov(g,26,28,18,6,'#5EA4BD');
   for(let i=0;i<5;i++)Q(g,10+((i*9+f*4)%32),24+(i%3)*3,4,1,'#9AD7FF');
   Q(g,23,12,6,17,'#D5D9D8');Q(g,23,12,2,17,'#F3E3BD');Ov(g,26,12,8,3,'#B4BBBB');Ov(g,26,11,6,2,'#5EA4BD');
   for(let i=0;i<4;i++){const h=(i*3+f*2)%9;Q(g,24+(i%2?3:-1)+(i>1?(i%2?2:-2):0),2+h,1,2,'#F3E3BD');}Q(g,25,0,2,4,'#FFF5DF');}});}
 function coreto(S,x,y){S.shades.push([x*TT+26,y*TT+30,26,6,.25]);
  return cobj(S,{tx:x,ty:y,fw:3,fh:2,cw:52,ch:62,ox:-2,line:'#9F3C20',paint(g){
   Q(g,2,48,48,10,'#D7C79A');Q(g,2,48,48,2,'#E3CEA5');Q(g,2,56,48,2,'#AC9965');Q(g,18,57,16,3,'#B7A572');
   for(const px of [6,17,32,43]){Q(g,px,22,3,27,'#F3E3BD');Q(g,px+2,22,1,27,'#D7C79A');}Q(g,4,40,44,2,'#F3E3BD');for(let x=6;x<46;x+=4)Q(g,x,42,1,6,'#D5D9D8');
   for(let r=0;r<6;r++){const w=6+r*4,y=6+r*3;Q(g,26-w,y,w*2,3,r%2?'#AF4423':'#CE552A');Q(g,26-w,y,w*2,1,lit('#CE552A',.25));}
   Q(g,2,24,48,3,'#9F3C20');Q(g,24,0,4,7,'#CE552A');Q(g,25,0,2,2,'#F3E3BD');}});}
 function banca(S,x,y){occ(S,{x:x*TT,y:(y+1)*TT-12,w:32,d:12,ht:2});S.rects.push([(x+2)*TT,y*TT+4,4,12,.2]);
  return cobj(S,{tx:x,ty:y,fw:2,cw:32,ch:34,paint(g){const C='#607A11';Q(g,1,8,30,26,C);Q(g,1,8,2,26,lit(C,.2));Q(g,0,2,32,8,dk(C,.2));Q(g,0,2,32,2,lit(C,.25));
   for(let i=0;i<32;i+=4){const c2=(i/4)%2?'#F3E3BD':'#DD5D2D';Q(g,i,9,4,4,c2);Q(g,i+1,13,2,1,c2);}
   for(let r=0;r<3;r++)for(let i=3;i<29;i+=5)Q(g,i,16+r*6,4,5,['#5EA4BD','#F4AB2D','#EEB2B9','#FFF5DF','#88A51B','#C9ACDD'][(i+r*3)%6]);}});}
 function guardaSol(S,x,y,col){S.shades.push([x*TT+8,y*TT+13,11,4,.25]);
  return cobj(S,{tx:x,ty:y,cw:28,ch:34,ox:-6,k:col,paint(g){Q(g,13,8,2,24,'#929C9D');Ov(g,14,7,13,5,col);for(let i=-12;i<=12;i+=6)Q(g,14+i,3,3,8,lit(col,.35));Ov(g,14,5,9,2,lit(col,.15));Q(g,2,11,25,1,dk(col,.35));}});}
 function mesaBar(S,x,y,col){S.shades.push([(x+.5)*TT,(y+.8)*TT,10,3,.25]);
  return cobj(S,{tx:x,ty:y,cw:28,ch:34,ox:-6,k:'mesa'+col,paint(g){Q(g,13,8,2,24,'#929C9D');Q(g,7,22,14,3,'#F3E3BD');Q(g,7,22,14,1,'#FFF5DF');Q(g,12,25,4,7,'#505C60');Ov(g,14,7,13,5,col);for(let i=-12;i<=12;i+=6)Q(g,14+i,3,3,8,lit(col,.35));Ov(g,14,5,9,2,lit(col,.15));Q(g,2,11,25,1,dk(col,.35));Q(g,9,19,2,3,'#FFD477');Q(g,17,19,2,3,'#FFF5DF');}});}
 function quiosque(S,x,y){occ(S,{x:x*TT,y:(y+1)*TT-12,w:32,d:12,ht:2.2});S.shades.push([x*TT+16,y*TT+14,18,4,.25]);
  return cobj(S,{tx:x,ty:y,fw:2,cw:36,ch:42,ox:-2,paint(g){for(const px of [4,30])Q(g,px,14,3,22,'#7E5536');
   Q(g,2,26,32,14,'#F3E3BD');Q(g,2,26,32,2,'#FFF5DF');Q(g,2,32,32,3,'#3983A3');Q(g,2,38,32,2,'#D7C79A');for(const cx of [10,16,24])Dc(g,cx,24,2,'#88A51B');
   for(let r=0;r<8;r++){const w=6+r*4;Q(g,18-w/2,r*2,w,2,r%2?'#B7A572':'#B58A61');}Q(g,0,16,36,2,'#9A704C');for(let i=1;i<36;i+=3)Q(g,i,16,1,3,'#B58A61');}});}
 function salvaVidas(S,x,y){S.shades.push([x*TT+15,y*TT+14,13,3,.25]);
  return cobj(S,{tx:x,ty:y,fw:2,cw:30,ch:50,ox:-1,paint(g){for(const px of [4,24]){Q(g,px,24,2,26,'#F3E3BD');Q(g,px+1,24,1,26,'#D7C79A');}for(let y=30;y<48;y+=4)Q(g,10,y,8,1,'#D7C79A');
   Q(g,2,10,26,15,'#CE552A');Q(g,2,16,26,3,'#FFF5DF');Q(g,6,11,18,4,'#83C4D6');Q(g,0,6,30,5,'#FFF5DF');Q(g,0,10,30,1,'#D7C79A');Q(g,25,0,1,7,'#505C60');Q(g,26,0,6,4,'#DD5D2D');}});}
 function balanco(S,x,y){return cobj(S,{tx:x,ty:y,fw:3,cw:48,ch:32,paint(g){const C='#CE552A';for(const bx of [3,43])for(let i=0;i<28;i++){Q(g,bx-(i>>3),3+i,2,1,C);Q(g,bx+2+(i>>3),3+i,2,1,dk(C,.15));}
   Q(g,2,1,44,3,C);Q(g,2,1,44,1,lit(C,.3));for(const sx of [12,28]){Q(g,sx,4,1,16,'#929C9D');Q(g,sx+8,4,1,16,'#929C9D');Q(g,sx-1,20,11,3,'#717C7F');Q(g,sx-1,20,11,1,lit('#717C7F',.3));}}});}
 function pontoOnibus(S,x,y){return cobj(S,{tx:x,ty:y,fw:3,cw:48,ch:36,solid:false,paint(g){Q(g,2,6,2,30,'#505C60');Q(g,44,6,2,30,'#505C60');Q(g,4,8,40,17,'#F3E3BD');Q(g,5,9,38,15,'#9AD7FF');
   Q(g,30,9,12,15,'#F4AB2D');Q(g,32,12,8,2,'#FFF5DF');Q(g,32,16,6,1,'#FFF5DF');Q(g,8,26,28,3,'#929C9D');Q(g,8,26,28,1,'#D5D9D8');Q(g,10,29,2,5,'#505C60');Q(g,32,29,2,5,'#505C60');Q(g,0,0,48,6,'#D5D9D8');Q(g,0,0,48,1,'#FFF5DF');Q(g,0,5,48,1,'#929C9D');}});}
 function railH(S,tx,ty,n,oy){return cobj(S,{tx,ty,fw:n,cw:n*TT,ch:10,oy,solid:false,line:'#505D4A',paint(g){const w=n*TT;Q(g,0,0,w,3,'#E3CEA5');Q(g,0,2,w,1,'#B7A572');for(let x=1;x<w-1;x+=4)Q(g,x,3,2,5,'#D7C79A');Q(g,0,8,w,2,'#B7A572');Q(g,0,0,3,10,'#D7C79A');Q(g,w-3,0,3,10,'#D7C79A');}});}
 function railV(S,tx,ty,ox){return cobj(S,{tx,ty,cw:4,ch:20,ox,solid:false,line:'#505D4A',paint(g){Q(g,0,0,4,20,'#B7A572');Q(g,1,0,2,20,'#E3CEA5');for(let y=3;y<20;y+=4)Q(g,0,y,4,1,'#717C7F');}});}
 function alambrado(S,tx,ty,n){return cobj(S,{tx,ty,fw:n,cw:n*TT,ch:24,line:false,paint(g){const w=n*TT;for(let y=2;y<22;y++)for(let x=(y%4<2?0:2);x<w;x+=4)Q(g,x,y,1,1,'rgba(190,198,210,.75)');Q(g,0,0,w,2,'#929C9D');for(let x=0;x<w;x+=16)Q(g,x,0,2,24,'#505C60');Q(g,w-2,0,2,24,'#505C60');}});}
 function redeVolei(S,x,y,n){return cobj(S,{tx:x,ty:y,fh:n,cw:16,ch:n*TT+12,line:false,paint(g){const H2=n*TT+12;for(let yy=4;yy<H2-6;yy+=3)Q(g,13,yy,4,1,'rgba(255,255,255,.55)');for(let xx=13;xx<17;xx+=2)Q(g,xx,4,1,H2-10,'rgba(255,255,255,.4)');Q(g,12,3,6,2,'#FFF5DF');Q(g,14,0,2,16,'#D5D9D8');Q(g,14,H2-16,2,16,'#D5D9D8');}});}
 function carroV(S,px,py,col){occ(S,{x:px+1,y:py+12,w:16,d:20,ht:1});const tx=Math.floor(px/TT);return cobj(S,{tx,ty:Math.floor(py/TT),fh:2,cw:18,ch:30,ox:px-tx*TT,oy:py%TT,k:col,paint(g){
   Q(g,2,1,14,28,col);Q(g,3,0,12,1,col);Q(g,3,29,12,1,col);Q(g,2,1,14,2,lit(col,.25));Q(g,15,1,1,28,dk(col,.2));Q(g,4,7,10,4,'#83C4D6');Q(g,5,8,3,1,'#F3E3BD');Q(g,4,11,10,9,lit(col,.18));Q(g,4,20,10,3,'#83C4D6');
   for(const wy of [5,21]){Q(g,0,wy,2,5,'#252D49');Q(g,16,wy,2,5,'#252D49');}Q(g,3,1,3,1,'#FFD477');Q(g,12,1,3,1,'#FFD477');Q(g,3,28,3,1,'#D6534F');Q(g,12,28,3,1,'#D6534F');}});}

 /* ---------- rua: a cidade ---------- */
 function buildStreet(g0,L){const C=cityData(),S=newScene('street',CW,CHT,'Cidade');S.indoor=false;S.spawn={x:14,y:21};S.rects=[];S.res=new Set();S.sparks=C.sparks;S.sunShadows=true;S.lightExtra=[{x:42.5*TT,y:21.5*TT,z:2.4,col:[255,206,140],int:.3,R:60,att:2,type:'janela',on:true}];S.leaf=[22,16,22,8];
  S.paintGround=x2=>{const W=C.W,H=C.H;x2.drawImage(C.img,0,0);x2.drawImage(C.img,0,0,W,1,0,-WALL-32,W,WALL+32);x2.drawImage(C.img,0,H-1,W,1,0,H,W,32);x2.drawImage(C.img,0,0,1,H,-32,0,32,H);x2.drawImage(C.img,W-1,0,1,H,W,0,32,H);};
  for(let ty=0;ty<CHT;ty++)for(let tx=0;tx<CW;tx++)if(C.hard[ty*CW+tx])S.solid(tx,ty,1,1);
  const sign=(x,y,text,bg)=>S.signs.push({x:x*TT,y:y*TT,text,bg});
  // norte: igreja de frente para a praça, escritórios, escola e quadra
  igreja(S,32,10);
  predio(S,{tx:42,base:10,fw:6,floors:8,style:'glass',wall:'#3983A3',base2:'#929C9D',line:'#252D49'});
  predio(S,{tx:53,base:10,fw:11,floors:3,wall:'#FFD477',telha:true,roof:'#BE4D27',roofD:28,band:'#F49A70',icon:'livro',base2:'#CCBC8D'});
  alambrado(S,65,1,7);alambrado(S,65,9,3);alambrado(S,69,9,3);
  // parque do morro
  balanco(S,3,3);bench(S,18,7);bench(S,12,9);bench(S,25,9);cityLamp(S,9,9);cityLamp(S,20,9);
  // avenida
  pontoOnibus(S,8,15);semaforo(S,17,15,1);semaforo(S,61,15,5);semaforo(S,20,35,1);semaforo(S,58,35,5);
  for(const x of [3,27,44,56,68])cityLamp(S,x,12);for(const x of [5,13,26,46,55,66])cityLamp(S,x,15);
  for(const [x,y] of [[11,15],[34,12],[64,15],[24,35],[44,35]])lixeira(S,x,y);
  for(const [x,y] of [[38,11],[40,11],[62,11],[63,11],[47,20],[47,21]])S.solid(x,y,1,1);
  // rua de baixo: lojinhas e a sua casa
  predio(S,{tx:1,base:20,fw:5,floors:2,wall:'#83C4D6',roofD:16,shops:[{x:0,w:5,awn:['#7B9718','#F3E3BD'],icon:'cruz'}]});sign(3.5,17.4,'💊 Farmácia');
  predio(S,{tx:7,base:20,fw:5,floors:2,wall:'#FFD477',roofD:16,shops:[{x:0,w:5,awn:['#D6534F','#F3E3BD'],icon:'pao'}]});sign(9.5,17.4,'🥖 Padaria');
  predio(S,{tx:12,base:20,fw:5,floors:2,ground:'casa',telha:true,wall:'#F5C1C4',roof:'#BE4D27',door:2,wins:[0,1,3,4],trim:'#7E5536'});sign(14.5,16.6,'🏠 Sua casa');
  // prédios de frente para o mar
  predio(S,{tx:1,base:34,fw:6,floors:7,wall:'#D2B98C',balcony:true});
  predio(S,{tx:8,base:34,fw:5,floors:6,wall:'#F49A70',balcony:true,balOdd:1,shops:[{x:0,w:5,awn:['#F4AB2D','#FFF5DF'],icon:'sacola'}]});
  predio(S,{tx:21,base:34,fw:6,floors:5,wall:'#84917A',shops:[{x:0,w:3,awn:['#D6534F','#F3E3BD'],icon:'caneca'},{x:3,w:3,awn:['#717C7F','#F3E3BD'],icon:'sacola'}]});
  predio(S,{tx:27,base:34,fw:6,floors:7,style:'glass',wall:'#3983A3',line:'#252D49'});
  predio(S,{tx:36,base:34,fw:5,floors:6,wall:'#F3E3BD',balcony:true});
  predio(S,{tx:41,base:34,fw:5,floors:4,wall:'#D7C79A',shops:[{x:0,w:5,awn:['#8A6AA5','#F3E3BD'],icon:'casa'}]});
  predio(S,{tx:54,base:34,fw:4,floors:5,wall:'#9AD7FF',balcony:true});
  // praça: bar, mesinhas, chafariz, coreto, banca, pipoca
  predio(S,{tx:39,base:19,fw:7,floors:2,wall:'#9F3C20',style:'brick',roofD:16,line:'#4B3020',shops:[{x:0,w:7,awn:['#D6534F','#F3E3BD'],icon:'caneca'}]});sign(42.5,16.4,'🍺 Bar da Praça','#FFD477');
  mesaBar(S,40,21,'#D6534F');mesaBar(S,44,21,'#3983A3');
  for(const x of [32,34])S.res.add(x+',16'),S.solid(x,16,1,1);chafariz(S,28,18);coreto(S,33,21);banca(S,36,16);sign(37,15.3,'📰 Banca');bench(S,25,20);bench(S,32,18);bench(S,24,24);flowers(S,28,22,2,1);
  for(const [x,y] of [[26,17],[32,20],[38,19],[27,23],[37,24]])cityLamp(S,x,y);
  S.shades.push([31.5*TT,23.85*TT,9,3,.3]);S.res.add('31,23');S.res.add('31,24');
  S.put(31,23,1,1,()=>{const k=memo('pipoca',22,34,x2=>{const R2=(a,b,w,hh,c2)=>F(a,b,w,hh,c2,x2);
    R2(3,18,16,10,'#D6534F');R2(3,18,16,2,'#F49A70');R2(3,25,16,1,'#B44542');R2(4,28,4,4,'#505C60');R2(14,28,4,4,'#505C60');R2(5,29,2,2,'#929C9D');R2(15,29,2,2,'#929C9D');
    R2(5,8,12,10,'#FFF5DF');for(let i=0;i<9;i++)R2(6+(i*5)%10,12+(i%3)*2,2,2,i%2?'#FFF5DF':'#E3CEA5');R2(10,5,2,3,'#929C9D');for(let x=0;x<22;x+=4)R2(x,1,4,5,(x/4)%2?'#FFF5DF':'#D6534F');R2(0,6,22,1,'#B44542');});
   g.drawImage(k,31*TT-4,24*TT-35);R.labels.push({x:31.5*TT,y:24*TT-40,text:'Pipoca',o:{size:9,bg:'#FFF5DF'}});});
  // canal: pontes e guarda-corpos
  railH(S,49,11,3,3);railH(S,49,15,3,0);railH(S,49,34,3,3);railH(S,49,39,3,0);
  for(let r=16;r<35;r++){railV(S,48,r,12);railV(S,52,r,0);}
  // sorveteria, galeria e estacionamento
  predio(S,{tx:54,base:21,fw:4,floors:2,wall:'#F5C1C4',roofD:16,shops:[{x:0,w:4,awn:['#E47770','#FFF5DF'],icon:'sorvete'}]});sign(56,18.4,'🍦 Sorveteria');
  guardaSol(S,54,23,'#E47770');guardaSol(S,57,23,'#5EA4BD');
  shopping(S,62,22);sign(67,16.6,'🛍 Galeria do Bairro','#C9ACDD');
  for(const [k,row,col] of [[0,0,'#D6534F'],[2,0,'#5EA4BD'],[3,0,'#F3E3BD'],[6,0,'#3983A3'],[1,1,'#F4AB2D'],[4,1,'#7C5E93'],[5,1,'#929C9D']])carroV(S,62*TT+3+k*20,(row?31:25)*TT,col);
  // orla: coqueiros, quiosques, salva-vidas e a quadra de areia
  for(const x of [3,15,21,34,40,46,56,63,69])palm(S,x,40);
  quiosque(S,18,42);quiosque(S,58,41);salvaVidas(S,40,44);redeVolei(S,9,42,4);
  guardaSol(S,24,46,'#3983A3');guardaSol(S,34,45,'#E47770');guardaSol(S,45,46,'#F4AB2D');guardaSol(S,64,46,'#717C7F');guardaSol(S,68,43,'#D6534F');
  for(const x of [12,31,52,66])cityLamp(S,x,38);
  for(let i=5;i<14;i++)for(let j=41;j<47;j++)S.res.add(i+','+j);
  // árvores onde sobrar grama
  {const free=(tx,ty)=>{for(let y=ty*TT+1;y<ty*TT+16;y+=3)for(let x=tx*TT+1;x<tx*TT+16;x+=3)if(C.TY[y*C.W+x]!==GRA)return false;return true;},placed=new Set();
   for(let ty=0;ty<CHT-1;ty++)for(let tx=0;tx<CW;tx++){if(S.res.has(tx+','+ty)||S.block.has(tx+','+ty)||!free(tx,ty))continue;
    let p=.3;if(tx<30&&ty<11)p=.5;if(ty<11&&tx>30)p=.55;if(tx>=14&&tx<=16&&ty>=25)p=.6;if(hsh(tx,ty,7)>p)continue;
    let nb=false;for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)if(placed.has((tx+i)+','+(ty+j)))nb=true;if(nb)continue;placed.add(tx+','+ty);
    const r=hsh(tx,ty,9);if(r<.18)bush(S,tx,ty);else if(r<.5)pine(S,tx,ty);else tree(S,tx,ty,hsh(tx,ty,11)<.15);}}
  // portas e balcões
  S.hot({id:'home',x:14,y:20,w:1,d:1,h:1.3,label:'Entrar em casa',stand:[14,21],use:()=>ir('home',{x:8,y:1})});
  S.hot({id:'bar',x:42,y:19,w:1,d:1,h:1.3,label:'Bar da Praça',stand:[42,20],use:()=>{if(!abertoB('bar')){pensaAi('Fechado para reforma. Mas o cheiro de coxinha já voltou.');return;}ir('bar',{x:1,y:7});}});
  S.hot({id:'gallery',x:66,y:22,w:2,d:1,h:1.3,label:'Galeria do Bairro',stand:[66,23],use:()=>{if(!abertoB('galeria')){pensaAi('Obra. Tem alguém lá dentro mandando em todo mundo.');return;}if(R.min>=20*60){say('','A galeria fechou às 20h. Abre amanhã às 10h.');return;}ir('gallery',{x:1,y:7});}});
  S.hot({id:'padaria',x:9,y:20,w:1,d:1,h:1.3,label:'Padaria · café R$ 8',stand:[9,21],use:()=>{if(R.min>=20*60){say('','A padaria fechou. Amanhã cedo tem pão quentinho.',null,{name:'Padaria'});return;}snack(8,'☕','Tomei um café com pão de queijo na padaria.','Café passado na hora e pão de queijo saindo do forno.','Padaria');}});
  S.hot({id:'sorvete',x:56,y:21,w:1,d:1,h:1.3,label:'Sorveteria · R$ 10',stand:[56,22],use:()=>!abertoB('sorvete')?pensaAi('"Em breve, sorvete." Em breve quando?'):snack(10,'🍦','Tomei um sorvete na beira do canal.','Duas bolas: coco e maracujá. Escorre rápido no calor!','Sorveteria')});
  S.hot({id:'popcorn',x:31,y:23,w:1,d:1,h:1.6,label:'Pipoca · R$ 6',stand:[30,24],use:()=>{if(!present({id:'bene'})){say('','O carrinho está fechado agora.');return;}buyPopcorn();}});
  // gente: vôlei na quadra de areia, pipoqueiro e frequentadores da praça
  S.npcs.push(npc('duda',7.5,44.6),npc('kid1',8.2,43.4),npc('kid2',11.6,44.3,{face:-1}),npc('bene',31.5,24.4),npc('carol',38,12.5,{wander:true}),npc('antonio',25.5,20.8,{sit:true}),npc('kaique',14,7.5,{wander:true}),npc('teo',41.5,20.6,{plan:true}));
  if(!R.rua)vestirRua();S.calc=[];for(let y=11;y<41;y++)for(let x=1;x<CW-1;x++)if([SID,PLA].includes(C.TY[(y*TT+8)*C.W+x*TT+8])&&S.free(x,y))S.calc.push([x,y]);S.pista=new Set();for(let y=0;y<CHT;y++)for(let x=0;x<CW;x++)if(C.TY[(y*TT+8)*C.W+x*TT+8]===ROA)S.pista.add(x+','+y);
  for(let i=0;i<RUA;i++){const q=S.calc[Math.floor(Math.random()*S.calc.length)];S.npcs.push({...npc('rua'+i,q[0]+.5,q[1]+.5),rua:true,vel:1.2+hsh(i,4,4)*.9,wait:Math.random()*2});}
  S.solid(20,20,3,1);donoNaRua(S);clienteFicha(S);if(abertoB('pier'))pescador(S);else S.solid(28,42,2,1);seboNaRua(S);cavaletes(S);equipeNaRua(S);if(abertoB('patinetes'))patinetes(S);
  S.fechado=['bar','galeria','sorvete','pier'].filter(i=>!abertoB(i));{const a=hist()&&Ba.abriu(hist(),R.week);S.abriu=a?.id||null;}
  {const f=festaB();if(f){const orla=Ba.FESTAS.find(x=>x.id===f).onde==='orla',barr=[],livre=(x,y,w)=>{for(let i=-1;i<=w;i++)for(let j=0;j<3;j++)if(!S.free(x+i,y+j)||S.hots.some(h=>h.stand[0]===x+i&&h.stand[1]===y+j)||S.npcs.some(n=>!n.rua&&Math.hypot(n.x-x-i,n.y-y-j)<1))return false;return true;},poe=(k,x,y,w)=>{for(let r=0;r<6;r++)for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++)if(Math.max(Math.abs(i),Math.abs(j))===r&&livre(x+i,y+j,w)){S.solid(x+i,y+j,w,1);barr.push([k,x+i,y+j]);return;}};
   if(f==='maes')poe('mesa',26,24,5);if(f==='junina')poe('fogo',23,20,1);if(f==='luzes')poe('pinheiro',23,20,1);if(f==='carnaval')poe('som',26,24,2);for(const[x,y]of(orla?[[27,40],[37,40]]:f==='maes'?[]:f==='feira'?[[25,17],[34,19],[25,23],[35,24]]:[[25,17],[35,24]]))poe('barraca',x,y,2);S.festa={id:f,orla,barr};S.calc=S.calc.filter(([x,y])=>S.free(x,y));S.npcs.filter(n=>/^rua\d/.test(n.id)).forEach((n,i)=>{if(i%3===2)return;const L=S.calc.filter(([x,y])=>orla?y>37&&x>20&&x<44:x>23&&x<40&&y>16&&y<27),q=L[Math.floor(Math.random()*L.length)];if(q){n.x=n.hx=q[0]+.5;n.y=n.hy=q[1]+.5;n.festeiro=1;}});}}
  if(casal()){PEOPLE.par={name:'Juca',silent:true,k:PEOPLE.teo.k,col:PEOPLE.teo.col,at:m=>m>=9*60&&m<18*60&&!(chuva()>.15)};S.npcs.push({...npc('par',6.4,44.9),casal:true});}
  // 2.19 · praia com gente: cadeiras, toalhas, castelo de areia e o Jair do mate
  turma(S);
  PRAIA.forEach(([x,y,o],i)=>{const id='praia'+i;PEOPLE[id]={name:'',rua:true,k:{shirt:o?.crianca?'#FFD477':_rou[(i*3+1)%10],hair:_cab[(i*5+2)%6],skin:_peles[(i*2+1)%6],pants:_rou[(i*7+4)%10],shoes:_peles[(i*2+1)%6],style:o?.crianca?'curly':_pen[(i*5+R.week)%8],cap:'#F4AB2D',seed:80+i},at:m=>m>=(8+i%3)*60&&m<(17.5+i%3*.4)*60};S.npcs.push({...npc(id,x,y,{sit:!o?.pe}),rua:true,parado:true,praia:true,crianca:!!o?.crianca});});
  PEOPLE.jair={name:'Jair do Mate',silent:true,col:'#C87516',k:{shirt:'#F4AB2D',hair:'#2B1D16',skin:'#6B4330',pants:'#FFF5DF',style:'cap',cap:'#E36C3E',sacola:'#C87516',seed:97},at:m=>m>=9*60&&m<18*60};S.npcs.push({...npc('jair',22,43.6),rua:true,mate:true,vel:1.1});
  S.cao={x:23.5,y:19.5,a:0,v:0,t:0,wait:2,path:[]};
  S.pigeons=Array.from({length:7},(_,i)=>({x:25+Math.random()*6,y:20.3+Math.random()*1.4,hx:0,hy:0,fly:0,vx:0,vy:0,peck:Math.random()*5}));S.pigeons.forEach(p=>{p.hx=p.x;p.hy=p.y;});
  S.cars=[{x:-3,y:13.5,dir:1,col:'#E47770'},{x:40,y:14.4,dir:-1,col:'#2FA7A0',tipo:'kombi',vm:2.2},{x:20,y:36.5,dir:1,col:'#F4AB2D',tipo:'fusca'},{x:CW+2,y:37.4,dir:-1,col:'#2F6FA8',tipo:'onibus',vm:2.1},{x:55,y:13.5,dir:1,col:'#3983A3',tipo:'picape'},{x:28,y:14.4,dir:-1,col:'#F4AB2D',vm:2.1,taxi:true},{x:60,y:36.5,dir:1,col:'#48B875',vm:3}];
  return S;}
 function snack(cost,icon,log,line,name){menu('',[{t:'Comprar por '+money(cost),fn:()=>{if(spend(cost)){advance(15);diary(icon,log);say('',line,null,{name});}}},{t:'Agora não'}],name==='Padaria'?'Café com pão de queijo?':'Uma casquinha com duas bolas?',{name});}
 const PXF={B:['XXX','X.X','XX.','X.X','XXX'],A:['.X.','X.X','XXX','X.X','X.X'],R:['XX.','X.X','XX.','X.X','X.X']};
 function buildBar(g0,L){const S=newScene('bar',11,9,'Bar da Praça');S.warm=true;S.tile=()=>'darkwood';S.sideDoors=[{y:6.6,d:1.1,col:'#252D49'}];
  interior(S,'#9A704C','#4B3020',{wains:'#7E5536',extra:m=>{
   // prateleiras de garrafas
   for(const yy of [-30,-19]){F(1*TT,yy+8,6*TT,2,'#4B3020');for(let i=0;i<14;i++){const x=1*TT+3+i*7,c2=['#7B9718','#DD5D2D','#F4AB2D','#5EA4BD','#6D8814'][(i+(yy>-25?2:0))%5];F(x,yy,3,8,c2);F(x+1,yy-2,1,2,dk(c2,.2));F(x,yy+1,1,3,lit(c2,.3));}}
   // lousa do cardápio
   F(7.6*TT,-34,30,22,'#8C6241');F(7.6*TT+2,-32,26,18,'#252D49');for(let i=0;i<4;i++)F(7.6*TT+5,-29+i*4,i?14+(i*5)%8:18,1,i?'#D5D9D8':'#FFF5DF');
   // alvo de dardos
   for(const [r,c2] of [[7,'#252D49'],[5,'#FFF5DF'],[3,'#DD5D2D'],[1,'#FFF5DF']])O(.4*TT+2,-24,r,r,c2);
   // letreiro de neon (pisca de vez em quando)
   {const fl=Math.sin(R.t*1.3)>.93&&Math.floor(R.t*20)%2?'#DD5D2D':'#F3E3BD';let x=9.6*TT;for(const ch of 'BAR'){PXF[ch].forEach((row,j)=>[...row].forEach((q,i)=>{if(q==='X')F(x+i*2,-36+j*2,2,2,fl);}));x+=8;}}}});
  S.lamps.push({x:10.3,y:.2,z:2.6,r:40,col:'rgba(255,110,180,.25)',indoor:true});
  S.decor=()=>{F(0.2*TT,6.6*TT+2,8,1.1*TT-4,'#7E5536');};
  S.box(1,2,6,1,1.1,'#7E5536',{top:'#9A704C'});S.solid(1,0,6,2);S.hot({id:'dardo',x:0,y:0,w:1,d:.4,h:2.4,label:'Dardos',stand:[0,2],use:dardos});
  S.put(1,2,6,1,()=>{const t=2*TT-1.1*ZH;for(const x of [2.2,3.2]){F(x*TT,t-6,2,6,'#D5D9D8');F(x*TT-1,t-7,4,1,'#929C9D');}F(5.5*TT-3,t-8,6,8,'#F4AB2D');F(5.5*TT-2,t-7,2,3,'#F3E3BD');F(3.9*TT,t-4,5,4,'#F3E3BD');},false,3);
  for(const x of [2,4,6])S.put(x,3,1,1,()=>{F((x+.47)*TT,3.5*TT-8,2,8,'#505C60');O((x+.5)*TT,3.5*TT-9,4,2,'#DD5D2D');O((x+.5)*TT,3.5*TT-10,3,1,'#DD5D2D');});
  // jukebox
  S.box(10,0,1,1,1.65,'#8A6AA5',{top:'#F3E3BD'});S.put(10,0,1,1,()=>{const h=(Math.sin(R.t*2)+1)/2,t=TT-1.65*ZH;F(10*TT+2,t+2,12,7,mix('#F5C1C4','#FFD477',h));F(10*TT+3,t+11,10,6,'#252D49');for(let i=0;i<5;i++)F(10*TT+4+i*2,t+12,1,4,mix('#9AD7FF','#F5C1C4',(i/5+h)%1));},false,1.01);
  S.hot({id:'jukebox',x:10,y:0,w:1,d:1,h:1.65,label:'Jukebox',stand:[10,1],use:()=>{R.song=(R.song+1)%4;const songs=['um samba antigo','uma bossa nova tranquila','um rock de garagem','um pagode de domingo'];toast('🎵 Tocando '+songs[R.song]+'.');diary('🎵','Escolhi '+songs[R.song]+' na jukebox.');}});
  S.lamps.push({x:10.5,y:1,z:1.2,r:44,col:'rgba(255,140,200,.3)',indoor:true});
  // mesa de sinuca com bolas e luminária
  S.shades.push([5.5*TT,7*TT,26,4,.3]);
  S.put(4,5,3,2,()=>{for(const [a,b] of [[4.1,5.6],[6.65,5.6],[4.1,6.65],[6.65,6.65]])F(a*TT,b*TT-.75*ZH+4,4,.75*ZH-4+5,'#4B3020');
   B(4,5,.75,3,2,.12,'#65432B',{top:'#7E5536'});const tz=.87*ZH;F(4.2*TT,5.2*TT-tz,2.6*TT,1.6*TT,'#526B0D');F(4.2*TT,5.2*TT-tz,2.6*TT,1,'#7B9718');
   for(const [a,b] of [[4.2,5.2],[5.5,5.15],[6.8,5.2],[4.2,6.8],[5.5,6.85],[6.8,6.8]])O(a*TT,b*TT-tz,2,1,'#151B30');
   [[5.9,5.8,'#F49A70'],[6.05,5.95,'#3983A3'],[6.05,5.65,'#F49A70'],[6.2,5.8,'#3983A3'],[4.8,6.1,'#FFF5DF']].forEach(([a,b,c2])=>{F(a*TT-1,b*TT-tz-1,3,3,c2);F(a*TT-1,b*TT-tz-1,1,1,'#FFF5DF');});
   F(5.5*TT,3.4*TT,1,1.4*TT,'#252D49');F(5.5*TT-8,4.8*TT,17,4,'#3983A3');F(5.5*TT-6,4.8*TT+4,13,1,'#FFF5DF');},true,7);
  S.lamps.push({x:5.5,y:6,z:1.6,r:110,col:'rgba(255,220,150,.5)',indoor:true});
  S.hot({id:'pool',x:4,y:5,w:3,d:2,h:.95,label:'Mesa de sinuca',stand:[5,7],use:poolTable});
  // mesinhas com cadeiras
  for(const [x,y] of [[8,4],[8,7],[1,6]])S.put(x,y,1,1,()=>{F((x+.45)*TT,(y+.5)*TT-9,2,9,'#505C60');O((x+.5)*TT,(y+.5)*TT-10,7,3,'#9A704C');O((x+.5)*TT,(y+.5)*TT-11,6,2,'#B58A61');F((x+.5)*TT-1,(y+.5)*TT-15,3,4,'#FFD477');});
  S.lamps.push({x:8.5,y:4.5,z:1.6,r:80,col:'rgba(255,200,130,.45)',indoor:true},{x:2,y:2.6,z:1.8,r:90,col:'rgba(255,200,130,.4)',indoor:true});
  S.npcs.push(npc('ro',3.5,1.3),npc('teo',8.5,5.7,{face:-1}),npc('freq1',7.5,7.5,{face:1}),npc('freq2',9.3,4.5,{face:-1}),npc('duda',2.2,4.2,{plan:true}));donoNoBar(S);
  S.hot({id:'exit',x:0,y:6.6,w:.2,d:1.1,h:1.95,label:'Sair para a rua',stand:[0,7],use:()=>ir('street',{x:42,y:20})});
  return S;}

 /* ---------- galeria ---------- */
 function buildGallery(g0,L){const S=newScene('gallery',13,9,'Galeria do Bairro');S.tile=()=>'check';S.sideDoors=[{y:6.6,d:1.1,col:'#8A6AA5'}];
  interior(S,'#FFF5DF','#929C9D',{extra:m=>{
   for(const [x0,x1,c2] of [[.8,4.6,'#F5C1C4'],[5.8,10.4,'#9AD7FF']]){const a=x0*TT,b=x1*TT;F(a,-30,b-a,26,'rgba(207,238,253,.7)');F(a,-30,b-a,1,dk(c2,.3));for(let q=a+20;q<b-6;q+=20)F(q,-30,1,26,dk(c2,.25));F(a+2,-28,6,1,'#FFF5DF');F(a+2,-27,1,6,'#FFF5DF');
    for(let xx=a;xx<b;xx+=4)F(xx,-38,4,7,(xx/4)%2?'#FFF5DF':c2);for(let xx=a;xx<b;xx+=4)F(xx+1,-31,2,2,(xx/4)%2?'#FFF5DF':c2);}
   F(0,-22,TT,8,'#DFDC21');}});
  S.decor=()=>{F(0.2*TT,6.6*TT+2,8,1.1*TT-4,'#C9ACDD');g.fillStyle='rgba(255,255,255,.22)';for(const [a,b] of [[5,6.3],[9.6,10.1]]){for(let y=0;y<S.h*TT;y++){const s=y*.32;g.fillRect(Math.round(a*TT-s),y,Math.round((b-a)*TT),1);}}};
  S.signs.push({x:2.7*TT,y:-40,text:'LOJA DA LIA',bg:'#FFF5DF'},{x:8.1*TT,y:-40,text:'GADGETS DO ZÉ',bg:'#FFF5DF'},{x:.5*TT,y:1.2*TT,text:'CASA & CIA',bg:'#FFF5DF'});
  // arara de roupas da Lia
  S.put(1,1,3,1,()=>{F(1.1*TT,2*TT-24,2,24,'#929C9D');F(3.85*TT,2*TT-24,2,24,'#929C9D');F(1.1*TT,2*TT-24,2.8*TT,2,'#929C9D');
   Object.values(OUTFITS).forEach((o,i)=>{const sx=1.5*TT+i*10,sy=2*TT-21;F(sx-4,sy,9,12,o.shirt);F(sx-4,sy,9,1,lit(o.shirt,.3));if(o.trim)F(sx,sy,1,11,o.trim);F(sx,sy-2,1,2,'#616C6F');});});
  // manequim
  S.put(4,1,1,1,()=>{F(4.35*TT,2*TT-2,5,2,'#929C9D');drawPerson({shirt:'#3983A3',trim:'#9AD7FF',skin:'#FFF5DF',hair:'#FFF5DF',style:'bald',pants:'#505C60'},4.5,1.9,'down',0);});
  // balcão de vidro do Zé com gadgets
  S.box(6,1,4,1,.95,'#F3E3BD',{top:'#F3E3BD'});S.solid(6,0,4,1);
  S.put(6,1,4,1,()=>{const t=2*TT-.95*ZH;['fone','robo','pato','chaveiro'].forEach((id,i)=>prizePx(g,6.5*TT+i*15,t+2+(i%2),id,3));
   if(R.productShelf)R.labels.push({x:8*TT,y:t-14,text:'★ '+R.productShelf,o:{bg:'#F4AB2D',size:10}});},false,2.01);
  // prateleira Casa & Cia
  S.box(0,2,1,3,1.3,'#F3E3BD',{top:'#FFF5DF'});S.put(0,2,1,3,()=>{const t=2*TT-1.3*ZH;F(4,t+6,8,9,'#F4AB2D');F(5,t+20,6,10,'#88A51B');F(6,t+18,4,3,'#97B12B');F(3,t+34,10,5,'#DD5D2D');},false,5.01);
  // garrinha iluminada
  S.shades.push([11.5*TT,4*TT+1,9,3,.3]);
  S.put(11,3,1,1,()=>{B(11,3,0,1,1,.8,'#F49A70',{top:'#F5C1C4'});const t=4*TT-.8*ZH;F(11*TT+3,t+2,10,6,'#DD5D2D');F(11*TT+11,t+3,2,3,'#252D49');
   const top=3*TT-1.75*ZH;F(11*TT,top,TT,(1.75-.8)*ZH+TT,'rgba(207,238,253,.55)');for(const [a,b,id] of [[3,10,'pato'],[9,13,'gato'],[5,15,'robo'],[12,9,'fone']])prizePx(g,11*TT+a,top+b+6,id,2);
   F(11*TT,top-3,TT,4,'#F49A70');F(11*TT,top-3,TT,1,'#FFD477');for(let i=0;i<5;i++)F(11*TT+1+i*3,top-2,2,2,Math.floor(R.t*4+i)%2?'#F2EE83':'#DD5D2D');F(11*TT+7,top+1,1,6,'#929C9D');F(11*TT+5,top+7,5,2,'#929C9D');});S.solid(11,3,1,1);
  S.lamps.push({x:11.5,y:3.5,z:1.8,r:70,col:'rgba(255,140,190,.45)',indoor:true});
  // banco central com vasos
  S.box(5,5,2,1,.38,'#C9ACDD',{top:'#C9ACDD'});for(const x of [4,7])S.put(x,5,1,1,()=>{B(x+.25,5.25,0,.5,.5,.45,'#F3E3BD');const sx=(x+.5)*TT,sy=5.75*TT-.45*ZH;for(const [dx,dy,c2] of [[-4,-4,'#6D8814'],[4,-5,'#88A51B'],[0,-9,'#97B12B']]){F(sx+dx-2,sy+dy-4,4,7,c2);F(sx+dx-1,sy+dy-5,2,1,lit(c2,.2));}});
  S.npcs.push(npc('lia',2.5,2.2),npc('ze',8,.55),npc('carol',7.5,7.5,{wander:true}));
  S.solid(9,6,2,1);S.solid(1,7,2,1);[[9.95,5.95],[4.5,7.4],[8.3,3.6],[3.6,4.1]].forEach(([x,y],i)=>{const id='gal'+i;PEOPLE[id]={name:'',rua:true,k:i?{shirt:_rou[(i*3+R.week)%10],hair:_cab[(i*5+1)%6],skin:_peles[(i*2+R.week)%6],pants:_cal[i%4],style:_pen[(i*3+R.week)%8],cap:'#F4AB2D',seed:160+i}:{shirt:'#FFF5DF',apron:'#7A3F96',hair:'#4B3020',skin:'#DFA77E',style:'bun',seed:160},at:()=>true};const n=npc(id,x,y,{wander:!!i});if(!i)n.fixo='Com banana ou granola?';S.npcs.push(n);});
  S.hot({id:'acai',x:9,y:6,w:2,d:1,h:1.2,label:'Açaí · R$ 14',stand:[10,7],use:()=>{if(spend(14)){advance(15);diary('🥣','Tomei um açaí na galeria.');say('','Caprichado na granola. Só parei quando a colher bateu no fundo.',null,{name:'Açaí da Galeria',col:'#8A6AA5'});}}});
  S.hot({id:'claw',x:11,y:3,w:1,d:1,h:2,label:'Garrinha · R$ 5',stand:[10,3],use:clawStart});
  S.hot({id:'home',x:0,y:2,w:1,d:3,h:1.3,label:'Casa & Cia',stand:[1,3],use:homeShop});
  S.hot({id:'exit',x:0,y:6.6,w:.2,d:1.1,h:1.95,label:'Sair para a rua',stand:[0,7],use:()=>ir('street',{x:66,y:23})});
  return S;}
 // 2.04 · cada peça da rua também entra numa lista, que o low poly usa para montar a cidade em 3D
 const anota=(n,f)=>(S,...a)=>{(S.pecas||(S.pecas=[])).push([n,...a]);return f(S,...a);};
 igreja=anota('igreja',igreja);predio=anota('predio',predio);shopping=anota('shopping',shopping);alambrado=anota('alambrado',alambrado);balanco=anota('balanco',balanco);bench=anota('bench',bench);cityLamp=anota('cityLamp',cityLamp);pontoOnibus=anota('pontoOnibus',pontoOnibus);semaforo=anota('semaforo',semaforo);lixeira=anota('lixeira',lixeira);mesaBar=anota('mesaBar',mesaBar);chafariz=anota('chafariz',chafariz);coreto=anota('coreto',coreto);banca=anota('banca',banca);flowers=anota('flowers',flowers);railH=anota('railH',railH);railV=anota('railV',railV);guardaSol=anota('guardaSol',guardaSol);carroV=anota('carroV',carroV);palm=anota('palm',palm);quiosque=anota('quiosque',quiosque);salvaVidas=anota('salvaVidas',salvaVidas);redeVolei=anota('redeVolei',redeVolei);bush=anota('bush',bush);pine=anota('pine',pine);tree=anota('tree',tree);
 const BUILD={home:buildHome,street:buildStreet,bar:buildBar,gallery:buildGallery};


 /* ---------- estado e gravação ---------- */
 let root=null,cv=null,raf=0,last=0;
 const life=()=>api.get().life||{outfit:'basic',owned:['basic'],collection:[],friends:{},flags:{}};
 function save(extra={},spend=0){const outing={week:R.week,day:R.day,min:Math.round(R.min),scene:R.scene.id,x:Math.floor(R.p.x),y:Math.floor(R.p.y),plan:R.plan||null,log:R.log.slice(-30),dayLog:R.dayLog};try{api.act({type:'life',spend,patch:{outing,...extra}});return true;}catch(e){toast(e.message);return false;}}
 function spend(v,patch={}){if(api.get().cash<v){toast('Dinheiro insuficiente.');return false;}if(save(patch,v)){R.spentToday=(R.spentToday||0)+v;hud();return true;}return false;}
 function advance(m){const before=R.min;R.min=Math.min(LIMIT,R.min+m);storeTick(R.min-before);}
 function diary(icon,text){R.dayLog.push({icon,text});}
 function go(id,at){if(R.scene.id==='street'&&id!=='street')R.lastStreet={x:R.p.x,y:R.p.y};R.scene=BUILD[id](api.get(),life());const sp=at||R.scene.spawn;R.p={x:sp.x+.5,y:sp.y+.5,path:[],face:1};R.fade=1;R.particles=[];advance(2);save();povoa(R.scene);if(id!=='street')R.visita2=[];hud();Amb.scene(id);
  if(!R.seen[id]){R.seen[id]=1;const first={street:'Primeira volta no bairro.',bar:'Conheceu o Bar da Praça.',gallery:'Conheceu a Galeria do Bairro.'}[id];if(first)diary('📍',first);}}
 // o mesmo visual vale para o quarto, o escritório e a cidade: cabelo, pele e camisa do fundador, ou a roupa comprada na loja
 const look=g=>{const f=g?.founder||{},cor=(c,d)=>/^#[0-9a-f]{6}$/i.test(c||'')?c:d,id=g?.life?.outfit,o=OUTFITS[id]||OUTFITS.basic;const F=g?.life?.flags||{},x={},ela=g?.life?.hist?.g==='f';if(ela)x.mulher=true;for(const i of['gravata','gola','faixa','listra','flor','colete','longa'])if(o[i])x[i]=o[i];if(F.acess==='escuros')x.oculos=x.lente=true;return {...x,cap:'#E36C3E',shirt:o===OUTFITS.basic?cor(f.shirt,o.shirt):o.shirt,trim:o.trim,hood:o.hood,hair:cor(f.hair,'#4B3020'),skin:cor(f.skin,'#E8B991'),pants:o.pants||'#46516F',style:F.acess==='bone'?'cap':F.corte||(ela?'long':'spike'),seed:0};},pal=()=>look(api.get());
 const friend=id=>(life().friends||{})[id]||0;

 /* ---------- loja online durante o fim de semana ---------- */
 function storeTick(townMin){const g=api.get();if(g.phase!=='selling'||!(townMin>0))return;R.simAcc=(R.simAcc||0)+townMin*120/(DAYLEN*2);const n=Math.floor(R.simAcc);if(n<1)return;R.simAcc-=n;
  const sold0=g.sold,cash0=g.cash;let next;try{next=api.act({type:'weekendSales',minutes:n});}catch(e){return;}const units=next.sold-sold0,cash=next.cash-cash0;
  if(units>0){R.sales.units+=units;R.sales.cash+=cash;R.daySales.units+=units;R.daySales.cash+=cash;R.phoneBadge=true;toast('📦 Loja online: '+units+' venda'+(units>1?'s':'')+' · +'+money(cash));Amb.coin();hud();}}

 /* ---------- caminho (A*) ---------- */
 function route(S,from,to){const key=(x,y)=>x+','+y,sx=Math.floor(from.x),sy=Math.floor(from.y),tx=to[0],ty=to[1];if(!S.free(tx,ty))return null;
  const open=[[sx,sy]],inOpen=new Set([key(sx,sy)]),gs={},fs={},came={};gs[key(sx,sy)]=0;const h=(x,y)=>Math.hypot(x-tx,y-ty);fs[key(sx,sy)]=h(sx,sy);const seen=new Set();
  while(open.length){let bi=0;for(let i=1;i<open.length;i++)if(fs[key(...open[i])]<fs[key(...open[bi])])bi=i;const cur=open.splice(bi,1)[0],ck=key(...cur);inOpen.delete(ck);
   if(cur[0]===tx&&cur[1]===ty){const out=[];let k=ck;while(k){const [x,y]=k.split(',').map(Number);out.unshift({x:x+.5,y:y+.5});k=came[k];}return out.slice(1);}
   seen.add(ck);if(seen.size>6000)return null;
   for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const nx=cur[0]+dx,ny=cur[1]+dy,nk=key(nx,ny);if(!S.free(nx,ny)||seen.has(nk))continue;if(dx&&dy&&(!S.free(cur[0]+dx,cur[1])||!S.free(cur[0],cur[1]+dy)))continue;
    const ng=gs[ck]+(dx&&dy?1.414:1)*(from.rua&&S.pista?.has(nk)?5:1);if(gs[nk]===undefined||ng<gs[nk]){gs[nk]=ng;fs[nk]=ng+h(nx,ny);came[nk]=ck;if(!inOpen.has(nk)){inOpen.add(nk);open.push([nx,ny]);}}}}
  return null;}
 function walkTo(cell,then){const p=route(R.scene,R.p,cell);if(!p){toast('Não dá pra chegar ali.');return;}R.p.path=p;R.pending=then||null;}

 /* ---------- som ambiente gerado na hora ---------- */
 const Amb=(()=>{let ctx=null,master=null,noise=null,bed=null,bedGain=null,timer=0,where='home';
  const on=()=>{try{return JSON.parse(localStorage.getItem('the-founder-audio')||'{}').sfx!==false;}catch(e){return true;}};
  function init(){if(ctx||!on())return;try{ctx=new (window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.gain.value=.5;master.connect(ctx.destination);
   const len=ctx.sampleRate*2,buf=ctx.createBuffer(1,len,ctx.sampleRate),d=buf.getChannelData(0);let b=0;for(let i=0;i<len;i++){b=(b+.02*(Math.random()*2-1))/1.02;d[i]=b*3.5;}noise=buf;}catch(e){ctx=null;}}
  function startBed(){if(!ctx)return;stopBed();const src=ctx.createBufferSource();src.buffer=noise;src.loop=true;const f=ctx.createBiquadFilter();f.type=where==='bar'?'bandpass':'lowpass';f.frequency.value=where==='bar'?420:where==='street'?900:300;f.Q.value=where==='bar'?.8:.3;
   bedGain=ctx.createGain();bedGain.gain.value=where==='bar'?.22:where==='street'?.08:where==='gallery'?.05:.03;src.connect(f).connect(bedGain).connect(master);src.start();bed=src;bed.f=f;}
  function stopBed(){try{bed&&bed.stop();}catch(e){}bed=null;}
  function chirp(){const t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';const f0=2400+Math.random()*1600;o.frequency.setValueAtTime(f0,t);for(let i=0;i<3;i++){o.frequency.linearRampToValueAtTime(f0*(1.25-i*.05),t+.04+i*.09);o.frequency.linearRampToValueAtTime(f0,t+.08+i*.09);}
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+.02);g.gain.linearRampToValueAtTime(0,t+.32);o.connect(g).connect(master);o.start(t);o.stop(t+.35);}
  function cricket(){const t=ctx.currentTime;for(let i=0;i<4;i++){const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=4400;g.gain.setValueAtTime(0,t+i*.06);g.gain.linearRampToValueAtTime(.025,t+i*.06+.01);g.gain.linearRampToValueAtTime(0,t+i*.06+.04);o.connect(g).connect(master);o.start(t+i*.06);o.stop(t+i*.06+.05);}}
  function clack(){const t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();o.type='triangle';o.frequency.value=1800;g.gain.setValueAtTime(.06,t);g.gain.exponentialRampToValueAtTime(.001,t+.06);o.connect(g).connect(master);o.start(t);o.stop(t+.07);}
  function tone(f,d,v=.05,type='sine',delay=0){if(!ctx)return;const t=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(master);o.start(t);o.stop(t+d+.02);}
  return {start(){init();if(ctx&&ctx.state==='suspended')ctx.resume();startBed();},stop(){stopBed();},scene(w){where=w;if(ctx)startBed();},
   tick(dt,night){if(!ctx||!on())return;timer-=dt;if(timer>0)return;timer=1.2+Math.random()*2.6;if(where==='street'){if(night>.6)cricket();else if(Math.random()<.7)chirp();}else if(where==='bar'&&Math.random()<.35)clack();else if(where==='home'&&Math.random()<.15&&R.tvOn)tone(300+Math.random()*200,.2,.02);},
   coin(){tone(988,.12,.05,'square');tone(1319,.25,.05,'square',.09);},purr(){if(!ctx)return;for(let i=0;i<6;i++)tone(48+Math.random()*6,.18,.08,'sawtooth',i*.2);},step(){if(!ctx)return;tone(180+Math.random()*60,.05,.012,'triangle');},
   samba(v){if(!ctx)return;for(let i=0;i<2;i++){tone(92,.16,.09*v,'sine',i);tone(70,.24,.13*v,'sine',.5+i);}[0,.12,.25,.375,.5,.62,.75,.875].forEach((d,i)=>{for(let q=0;q<2;q++)tone(i%4===3?5200:6900,.035,(i%4===0?.018:.009)*v,'square',d+q);});const n=[587,740,880,740,659,784,988,784][Math.floor(R.t/2)%8];[0,.19,.38,.63,.88].forEach(d=>{tone(n,.12,.022*v,'triangle',d);tone(n*1.26,.12,.016*v,'triangle',d+1);});},chuva(k,m=0){if(!ctx||!bed||where!=='street')return;const g=.08+k*.3+m*.17;if(Math.abs(bedGain.gain.value-g)>.01){bedGain.gain.value=g;bed.f.frequency.value=900+k*2600+m*420;}},sino(){if(!ctx)return;for(const d of[0,.12]){tone(1560,.18,.035,'sine',d);tone(2340,.14,.018,'sine',d);}},fogo(){if(!ctx)return;tone(420+Math.random()*200,.5,.012,'sine');for(let i=0;i<3;i++)tone(70+Math.random()*50,.35,.12,'sine',.5+i*.03);for(let i=0;i<7;i++)tone(1800+Math.random()*2600,.04,.008,'square',.62+Math.random()*.6);},latido(){if(!ctx)return;tone(330,.09,.07,'sawtooth');tone(250,.12,.07,'sawtooth',.13);},buzina(){tone(415,.16,.035,'square');tone(523,.2,.03,'square');},pop(){tone(660,.08,.05);tone(880,.12,.05,'sine',.07);},heart(){tone(784,.1,.05);tone(1047,.2,.05,'sine',.1);}};})();

 /* ---------- interface ---------- */
 function ensureDom(){if(root)return;root=document.createElement('div');root.id='town';root.hidden=true;
  root.innerHTML='<canvas id="town-cv"></canvas><div class="tw-hud"><div class="tw-brand">THE FOUNDER</div><div class="tw-time"><i id="tw-sun"></i><b id="tw-day"></b><span id="tw-clock"></span></div><div class="tw-where" id="tw-where"></div><div class="tw-cash" id="tw-cash"></div><span class="tw-sp"></span><button id="tw-phone" class="tw-btn">📱 Celular<i id="tw-badge" hidden></i></button><button id="tw-home" class="tw-btn tw-btn2">🏠 Ir para o quarto</button><button id="tw-end" class="tw-btn tw-end">💼 Encerrar fim de semana</button></div><div id="tw-dialog" hidden></div><div id="tw-toast"></div><div id="tw-phone-ui" hidden></div><div id="tw-diary" hidden></div><div id="tw-mini" hidden><canvas id="tw-mini-fd"></canvas><div class="tw-mini-box"><div class="tw-mini-head"><b id="tw-mini-title"></b><span id="tw-mini-score"></span></div><canvas id="tw-mini-cv" width="1520" height="840"></canvas><p id="tw-mini-help"></p><div id="tw-mini-actions"></div></div></div>';
  document.body.appendChild(root);cv=document.getElementById('town-cv');
  cv.addEventListener('pointerdown',onClick);cv.addEventListener('pointermove',e=>{if(!R)return;const h=pick(e);R.hover=h;cv.style.cursor=h?'var(--c-dedo,pointer)':'';});
  document.getElementById('tw-phone').onclick=()=>{if(!busy())openPhone();};
  document.getElementById('tw-end').onclick=()=>{if(busy())return;dialog('','Encerrar o fim de semana e voltar ao trabalho na segunda-feira?',[{t:'💼 Voltar ao trabalho',fn:()=>finish('rest')},{t:'Ainda não'}],{name:'Fim de semana',col:'#48B875'});};document.getElementById('tw-home').onclick=()=>{if(busy())return;if(R.scene.id==='home'){toast('Já estou em casa.');return;}advance(30);ir('home',{x:8,y:1});};}
 const busy=()=>!R||Passa.on||R.dialog||R.mini||R.phone||R.diaryOpen||R.dardo;
 function hud(){if(!R)return;const g=api.get(),L=R.light||light(R.min);{const wk=g.weekly?.reports?.length||1,di=R.day==='sat'?5:6;document.getElementById('tw-day').innerHTML='SEMANA '+wk+' <span class="tw-strip">'+['S','T','Q','Q','S','S','D'].map((l,k)=>'<i class="'+(k===di?'on':'')+(k>4?' fds':'')+'">'+l+'</i>').join('')+'</span> '+(R.day==='sat'?'SÁB':'DOM')+' '+(window.TheFounderDate?window.TheFounderDate(wk,di):'');}document.getElementById('tw-clock').textContent=hhmm(R.min);
  document.getElementById('tw-sun').textContent=R.min<17*60?'☀️':R.min<19*60?'🌇':'🌙';document.getElementById('tw-where').textContent=R.scene.name;document.getElementById('tw-cash').textContent=money(g.cash);
  document.getElementById('tw-home').hidden=R.scene.id==='home';document.getElementById('tw-badge').hidden=!R.phoneBadge;}
 let toastT=0;function toast(t){const el=document.getElementById('tw-toast');el.textContent=t;el.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('on'),2800);}
 // diálogo com retrato, corações e texto que vai aparecendo
 let typeT=0;
 function dialog(who,text,opts,o={}){R.dialog=true;const el=document.getElementById('tw-dialog');el.hidden=false;const p=who&&PEOPLE[who],name=o.name||(p?p.name:who)||'',hearts=p&&!PEOPLE[who].silent&&who!=='mom'&&who!=='cliente'&&!/^eq_/.test(who)?friend(who):null;
  el.innerHTML='<div class="tw-say'+(p||o.k?' has-pic':'')+'">'+(p||o.k?'<canvas class="tw-pic" width="180" height="180"></canvas>':'')+'<div class="tw-body">'+(name?'<b class="tw-name" style="background:'+(o.col||p?.col||'#8969DB')+'">'+esc(name)+'</b>':'')+(hearts!==null?'<span class="tw-hearts">'+[0,1,2,3,4].map(i=>'<i class="'+(i<Math.min(5,hearts)?'on':'')+'">♥</i>').join('')+'</span>':'')+
   '<p class="tw-text"></p><div class="tw-opts">'+opts.map((op,i)=>'<button data-i="'+i+'" '+(op.disabled?'disabled':'')+'>'+esc(op.t)+'</button>').join('')+'</div></div></div>';
  if(p||o.k)portrait(el.querySelector('.tw-pic'),o.k||p.k,o.mood);
  const tx=el.querySelector('.tw-text'),full=text;let i=0;clearInterval(typeT);tx.innerHTML='';const optsEl=el.querySelector('.tw-opts');optsEl.style.visibility=full?'hidden':'visible';
  const done=()=>{clearInterval(typeT);tx.innerHTML=full;optsEl.style.visibility='visible';if(!optsEl.querySelector('.sel'))optsEl.querySelector('button:not([disabled])')?.classList.add('sel');};el.firstChild.classList.toggle('pensa',!!o.pensa);const so=opts.length===1&&opts[0].t==='Ok';el.firstChild.classList.toggle('so',so);R.pronto=()=>optsEl.style.visibility==='visible';R.pula=done;if(!full)done();
  if(full){typeT=setInterval(()=>{i+=2;tx.innerHTML=esc(full.replace(/<[^>]+>/g,'').slice(0,i));if(i%6===0)Amb.step();if(i>=full.replace(/<[^>]+>/g,'').length)done();},22);el.querySelector('.tw-say').onclick=e=>{if(e.target.tagName==='BUTTON')return;if(so&&R.pronto())optsEl.firstChild.click();else done();};}
  el.querySelectorAll('.tw-opts button').forEach(b=>b.onclick=ev=>{ev.stopPropagation();const op=opts[+b.dataset.i];clearInterval(typeT);el.hidden=true;R.dialog=false;hud();op.fn&&op.fn();});}
 const say=(who,text,next,o)=>dialog(who,esc(text),[{t:'Ok',fn:next}],o);
 const menu=(who,opts,text='',o)=>dialog(who,text,opts,o);
 function emote(n,ch){n.emote=ch;n.emoteT=2.2;}

 /* ---------- conversas ---------- */
 const LINES={
  duda:['Ei! Nunca te vi por aqui. Sou a Duda, jogo vôlei aqui quase todo fim de semana. Bora uma partida qualquer hora?','Voltou! Sabia que essa quadra foi pintada pelos moradores? Ficou torta, mas é nossa.','Você tem cara de quem trabalha demais. Aqui celular fica no banco durante o jogo, tá?','Tô pensando em montar um torneio do bairro. Topa ajudar na organização? Brincadeira... ou não.','Sabe que eu gosto desses sábados com você por aqui? O bairro fica mais animado.'],
  teo:['E aí! Juca. Venho aqui pela sinuca, fico pela coxinha. Joga?','Dizem que a mesa é torta pro lado da janela. Eu digo que é desculpa de quem perde.','Faço entrega de bike. Vejo muita caixa de eletrônico passando por aí. Uma hora vejo a sua.','Já é freguês da casa. O Rô até guarda o taco bom pra você.','Se um dia sua empresa precisar de entregador de confiança, já sabe quem chamar.'],
  ro:['Bem-vindo ao Bar da Praça! Aqui o suco é de verdade e a música é baixa. Senta aí.','Sábado à noite enche. Domingo é mais família.','Se precisar de um canto pra pensar, a mesa do fundo é a mais quieta.','O segredo da coxinha? Frango desfiado na mão. Não conta pro Juca.'],
  lia:['Oi! Loja da Lia: roupa boa e sem frescura. Dá uma olhada.','Essa jaqueta jeans é a que mais sai. Combina com quem anda muito.','Se trouxer amigo, faço desconto. Mentira, mas faço um café.','Comecei vendendo camiseta na feira. A loja veio sete anos depois.'],
  ze:['Gadgets do Zé! Conserto, vendo e troco ideia.','Semana passada abri um fone de 500 reais. Tinha cola quente dentro.','Se um dia fizer um produto bom, traz que eu boto na vitrine.','Meu cliente volta porque eu lembro o nome dele. E porque às vezes o conserto não dura.'],
  bene:['Pipoca quentinha! Doce ou salgada? Tô nessa praça faz vinte anos.','Já vi muita criança dessa praça virar gente grande. Você tem cara de quem vai longe.'],
  carol:['Oi, vizinho! Mudou faz pouco? Seja bem-vindo.','Domingo de manhã tem feirinha aqui perto. A pastelaria é imperdível.'],
  antonio:['Bom dia! Esses pombos já me conhecem. Trago milho toda manhã.','No meu tempo a praça era só terra. Hoje tem até quadra. Só o pombo é o mesmo.'],
  kaique:['E aí! Tô treinando um flip novo no skate. Ainda não sai, mas sai.','Gravo vídeo de skate pra internet. Já são 40 mil seguidores, acredita?','De noite, com as luzinhas, dá até pra tirar foto boa.'],
  freq1:['Esse bar tem o melhor clima da cidade. Não conta pra ninguém.'],freq2:['A jukebox só tem música boa. O Rô escolhe a dedo.']};
 // 2.15 · conversa de verdade: a pessoa puxa um assunto e você escolhe como responder. Cada uma gosta de um jeito.
 const CENAS={
  duda:[['Perdi o jogo de ontem no último ponto. Tô remoendo até agora.',[['Bola pra frente. Literalmente.',2,'Haha! Tá, essa foi boa. Já melhorei.'],['Quer rever as jogadas comigo?',1,'Você leva a sério, hein? Depois me cobra.'],['Pelo menos foi só um jogo.',0,'Só um jogo? Ai. Essa doeu mais que a derrota.']]],
   ['Se eu fosse abrir uma empresa, ia vender bola que não perde na areia.',[['Bota um guizo dentro.',2,'Bola com guizo! Já imaginei o barulho. Sócios?'],['Ia ter que testar muito protótipo.',1,'Testar é comigo mesmo. Todo sábado.'],['Isso não dá dinheiro.',0,'Credo, que balde de água fria.']]],
   ['Meu joelho estala tanto que dá pra fazer música.',[['Já tem nome pra banda?',2,'Os Joelhos de Areia. Primeiro show é hoje.'],['Vai num médico, hein?',1,'Vou, vou. Minha mãe fala igual.'],['É a idade.',0,'Tenho 27! Vou te cortar na próxima bola.']]],
   ['Você já pensou em largar tudo e viver de praia?',[['Todo dia às oito da manhã.',2,'E às nove já esqueceu, né? Conheço o tipo.'],['Já, mas eu gosto do que faço.',1,'Bonito isso. Eu também gosto, só queria ganhar.'],['Não tenho tempo pra isso.',0,'Tá vendo? É exatamente disso que eu tô falando.']]]],
  teo:[['Entreguei uma pizza no décimo quinto. Sem elevador.',[['E a pizza chegou quente?',2,'A pizza sim. Eu cheguei fervendo.'],['Você devia cobrar por andar.',1,'Se cobrasse, já tinha comprado uma moto.'],['Faz parte do trabalho.',0,'É. Faz parte. Você fala igual ao aplicativo.']]],
   ['Aposto que você não sabe dar tacada com efeito.',[['Sei dar tacada na parede.',2,'Essa eu já vi! O Rô ainda tem a marca.'],['Me ensina?',1,'Taco baixo, pulso solto. O resto é mentira.'],['Sinuca é sorte.',0,'Sorte. Sorte! Você fala isso dentro do bar?']]],
   ['Achei um gato na mochila de entrega ontem.',[['Quanto deram de gorjeta pra ele?',2,'Mais do que pra mim! Um absurdo.'],['Você achou o dono?',1,'Achei. Era do cliente. Foi e voltou.'],['Você tem que fechar a mochila.',0,'Obrigado, professor.']]],
   ['Tô juntando dinheiro pra comprar uma bike elétrica.',[['Aí vão pedir entrega no vigésimo.',2,'Para! Não dá ideia pra eles.'],['Falta muito?',1,'Uns quatro meses. Se eu parar com a coxinha, três.'],['Compra parcelado e pronto.',0,'Já caí nessa uma vez. Nunca mais.']]]],
  ro:[['Hoje faz onze anos que abri esse bar.',[['Como foi o primeiro dia?',2,'Vendi três sucos. Dois eram da minha irmã. Ninguém nunca me pergunta isso.'],['Parabéns! Onze anos é muita coisa.',1,'Obrigado. É mesmo. Passa voando.'],['E quanto você fatura por mês?',0,'Opa. Aí já é conversa de sócio.']]],
   ['Teve cliente que chorou no balcão ontem. Fiquei sem saber o que fazer.',[['Às vezes é só ficar perto.',2,'Foi o que eu fiz. Acho que ajudou.'],['Você ofereceu alguma coisa?',1,'Um suco. Por conta da casa.'],['Complicado isso no meio do serviço.',0,'Gente não é complicação, não.']]],
   ['Pensei em botar telão. Mas aí ninguém conversa mais.',[['Deixa sem. O bar é a conversa.',2,'Era isso que eu queria ouvir.'],['Testa um dia por semana.',1,'Pode ser. Dia de jogo, talvez.'],['Telão vende mais.',0,'Vende. Mas aí é outro bar.']]],
   ['Meu filho quer estudar longe daqui.',[['E você, como tá com isso?',2,'Orgulhoso e com o coração apertado. Os dois.'],['Vai ser bom pra ele.',1,'Vai sim. Eu sei que vai.'],['Quem vai te ajudar no bar?',0,'Não é nisso que eu tô pensando, sabe?']]]],
  lia:[['Chegou uma cliente querendo trocar roupa usada. O que você faria?',[['Trocava e guardava o nome dela.',2,'Foi o que eu fiz. Ela voltou hoje e levou três peças.'],['Dava um desconto na próxima.',1,'É um meio termo. Pode ser.'],['Não trocava. Regra é regra.',0,'Regra não volta na loja pra comprar.']]],
   ['Se eu baixar o preço, vendo mais. Mas aí sobra o quê?',[['Quanto sobra por peça hoje?',2,'Isso! Essa é a conta. Todo mundo esquece dela.'],['Talvez baixar só num modelo.',1,'Tipo chamariz? Já pensei nisso.'],['Baixa tudo e vê no que dá.',0,'Vi um vizinho fazer isso. A loja dele era ali.']]],
   ['Encomendei cem camisetas amarelas. Venderam quatro.',[['Vende como uniforme pro vôlei da Duda.',2,'Olha! Cabeça de vendedor. Vou ligar pra ela.'],['Da próxima, pede menos pra testar.',1,'Aprendi. Doeu, mas aprendi.'],['Amarelo é feio mesmo.',0,'Eu estou de amarelo por baixo.']]],
   ['Descobri quem compra de mim: gente que não tem tempo.',[['Então a vitrine tem que decidir por elas.',2,'Look pronto na vitrine! Vou montar três.'],['Perguntou pra elas?',1,'Perguntei. Foi assim que descobri.'],['Todo mundo não tem tempo.',0,'Se é todo mundo, não é ninguém. Aprendi isso na feira.']]]],
  ze:[['Abri um aparelho novo hoje. Dentro era metade ar.',[['E a outra metade?',2,'Parafuso solto! Você entende do assunto.'],['Quem fabricou?',1,'Não falo mal de ninguém. Mas começa com S.'],['Ninguém abre pra ver.',0,'Eu abro. E conto pra todo mundo.']]],
   ['O que quebra primeiro num aparelho?',[['O que mexe: cabo, dobra e botão.',2,'Trinta anos de bancada e é isso aí mesmo.'],['A bateria?',1,'Às vezes. Mas cabo ganha de lavada.'],['A garantia.',1,'Haha! No dia seguinte que vence, né?']]],
   ['Veio um rapaz querendo que eu falsificasse uma marca.',[['Você botou ele pra correr?',2,'Botei. Meu nome tá na placa.'],['E quanto ele pagava?',0,'Não perguntei. E você também não devia.'],['Acontece muito isso?',1,'Mais do que você pensa. Fica de olho na sua.']]],
   ['Conserto custa trinta. Comprar novo custa quarenta. Cliente faz o quê?',[['Compra novo, se ninguém contar que dura menos.',2,'Exato. Meu trabalho é contar.'],['Conserta.',1,'Os que gostam de mim, sim.'],['Joga fora.',1,'Triste, mas é o que mais tem.']]]],
  bene:[['Uma menina me pediu pipoca fiado. Dei. Será que fiz mal?',[['Fez bem. Ela vai lembrar.',2,'Foi o que eu pensei. Eu lembro de quem fez isso por mim.'],['Se ela voltar, você cobra?',1,'Cobro nada. Era só um saquinho.'],['Assim o senhor quebra.',0,'Vinte anos dando pipoca. Ainda não quebrei.']]],
   ['Minha neta disse que pipoca doce é melhor que salgada.',[['A neta sempre tem razão.',2,'Tem mesmo! Mudei até a placa do carrinho.'],['Mistura as duas.',1,'Já tentei. Os pombos adoraram.'],['Salgada é melhor.',1,'Fala baixo. Ela aparece aqui.']]],
   ['Quando chove eu fico em casa e sinto falta do barulho.',[['O senhor gosta mesmo desse lugar.',2,'Gosto. A praça é minha sala.'],['Bota uma lona no carrinho.',1,'Tenho uma. Mas aí ninguém vem.'],['Aproveita e descansa.',1,'Descansar cansa, meu filho.']]]],
  carol:[['Tô há um mês tentando fazer pão. Hoje saiu uma pedra.',[['Pedra com manteiga fica bom.',1,'Haha, vou experimentar.'],['Não desiste. O próximo sai.',2,'Obrigada. Precisava ouvir isso.'],['Compra na padaria.',0,'Aí não tem graça nenhuma.']]],
   ['Mudei de cidade três vezes. Aqui foi o primeiro lugar que me deram bom dia.',[['Então fica.',2,'Tô ficando. Já tenho até planta.'],['Bom dia!',2,'Haha! Bom dia, vizinho.'],['Deve ser o clima.',1,'Pode ser. Mas acho que é a gente mesmo.']]],
   ['Meu trabalho é em casa. Tem dia que não falo com ninguém.',[['Quando for assim, desce pra praça.',2,'Combinado. Hoje já valeu.'],['Comigo é igual.',2,'Então a gente se entende.'],['Pelo menos ninguém atrapalha.',0,'É. Tem isso também.']]]],
  antonio:[['Esse pombo aqui eu chamo de Presidente.',[['Qual é a plataforma dele?',2,'Milho para todos! Ganhou por aclamação.'],['Por que Presidente?',1,'Chega tarde e come primeiro.'],['Pombo transmite doença.',0,'Fala baixo, que ele escuta.']]],
   ['No meu tempo a gente consertava rádio com clipe de papel.',[['Me conta como fazia.',2,'Senta aqui. Primeiro você abre a tampa de trás...'],['Hoje não dá mais, né?',1,'Hoje vem colado. Fizeram de propósito.'],['Hoje é muito melhor.',0,'Melhor pra quem vende, talvez.']]],
   ['Meu neto me deu um telefone. Não sei nem desligar.',[['Deixa que eu mostro. É esse botão.',2,'Ah! E eu tirando a bateria todo dia.'],['Quem fez isso não pensou no senhor.',2,'Pois é! Alguém devia pensar na gente.'],['É só ler o manual.',0,'Li. O manual é que não me leu.']]]],
  kaique:[['Postei um vídeo perfeito e deu duzentas visualizações. O do tombo deu um milhão.',[['Quais três segundos seguraram o povo?',2,'O grito antes do tombo! Cara, é isso. Vou começar pelo grito.'],['Cai mais vezes.',1,'Meu cotovelo não aguenta, mano.'],['Internet é sorte.',0,'Se fosse sorte eu não tava aqui às sete da manhã.']]],
   ['Uma marca quer me pagar pra falar bem de um negócio ruim.',[['Seu público vai saber.',2,'É. Demorei três anos pra juntar esse pessoal. Vou recusar.'],['Fala a verdade no vídeo.',1,'Aí eles não pagam, né? Mas gostei.'],['Dinheiro é dinheiro.',0,'Hm. Achei que você fosse diferente.']]],
   ['Tô pensando em gravar de noite, com luzinha.',[['Testa os dois e vê qual passa.',2,'Teste de verdade. Curti. Semana que vem te conto.'],['Vai ficar bonito.',1,'Vai, né? Já escolhi até a música.'],['De noite ninguém enxerga nada.',0,'Tem luz, pô. Eu acabei de falar.']]]]};
 // o bairro sabe o que está acontecendo com a empresa: uma dessas por fim de semana, quando faz sentido
 function assunto(){const g=api.get(),v=g.reviews||[],m=v.length>=5?v.reduce((a,b)=>a+b.stars,0)/v.length:0,P=g.prog?.rivals,camp=P&&g.productId&&(Progress.RIVALS[g.productId]||[]).find(r=>P.m?.[r.id]?.camp>0),out=P&&g.productId&&(Progress.RIVALS[g.productId]||[]).find(r=>P.m?.[r.id]?.out>0),N=g.name||'produto';
  const L=[];if(m&&m<2.8)L.push(['nota','teo','Vi gente reclamando do '+N+' na internet. Tá tudo bem aí?',[['Me conta o que você leu.',2,'O pessoal fala mais do que devia, mas uma coisa se repete. Dá uma lida com calma.'],['Já tô vendo isso. Valeu por avisar.',2,'É assim que se faz. Eu voltaria a comprar.'],['Deixa falarem.',0,'Hum. Eles vão falar mesmo, só que pros outros.']]]);
  if(m>=4.2)L.push(['nota','lia','Uma cliente minha veio com o '+N+'. Falou bem sem eu perguntar nada!',[['O que ela falou?',2,'Que foi indicação de uma amiga. Esse é o melhor cartaz que existe.'],['Fico feliz demais.',1,'Tem que ficar mesmo!'],['Eu já sabia.',0,'Cuidado com o salto, hein?']]]);
  if(camp)L.push(['camp','ze','Colaram cartaz da '+camp.name+' até no meu poste. Vai deixar?',[['Qual é o ponto fraco deles?',2,'Ah, agora sim! Me pergunta da concorrência que eu te conto direitinho.'],['Cartaz sai com chuva.',2,'Haha! E a previsão é boa.'],['Fazer o quê, né?',1,'Alguma coisa, ué. Você não abriu empresa pra isso?']]]);
  if(out)L.push(['out','ze','A '+out.name+' ficou sem estoque. Tem cliente perguntando o que levar.',[['Fala do '+N+'.',2,'Já falei! Só queria ver se você tava ligado.'],['Quanto tempo dura isso?',1,'Uma semana, se tanto. Corre.'],['Coitados.',1,'Coitados nada. Semana passada riram de você.']]]);
  if(g.cash<2500)L.push(['caixa','ro','Tá com cara de quem passou a noite fazendo conta.',[['Passei. Tá apertado.',2,'Senta aí. Hoje a coxinha é por minha conta. Todo negócio bom já passou por isso.'],['É só cansaço.',1,'Sei. Quando quiser falar, o balcão tá aqui.'],['Não quero falar disso.',1,'Tranquilo. Suco?']]]);
  if(g.office)L.push(['escr','carol','Você saiu do quarto! Vi a plaquinha do escritório novo.',[['Aparece lá pra um café.',2,'Vou mesmo! Levo o pão. Se sair.'],['Agora tem aluguel pra pagar.',1,'Bem-vindo à vida adulta.'],['Pois é, cresci.',0,'Ih, já tá se achando.']],true]);
  // 2.31 · o bairro repara no que você fez. O último item verdadeiro quer dizer: só uma vez na vida
  const F=life().flags||{},ro=life().outfit,am=(g.team?.staff||[]).length;
  if(chuva()>.3||R.min>18*60&&hsh(R.week*3+(R.day==='sat'?1:2),5,9)<=.36)L.push(['chuva','antonio','Que pé-d\'água, hein? O Presidente ficou embaixo do meu chapéu.',[['E o senhor, se molhou?',2,'Só do pescoço pra baixo. Ele ficou sequinho.'],['Chuva de verão passa rápido.',1,'Passa. Igual a tudo que é bom.'],['Odeio chuva.',0,'A planta gosta. Pergunta pra ela.']]]);
  if((F.caramelo||0)>=2)L.push(['cao','bene','O Caramelo agora some no meio da tarde. Dizem que ele arrumou emprego.',[['Arrumou. Ele é o gerente lá do escritório.',2,'Haha! E eu achando que era por causa da ração.'],['Ele dorme na minha sala.',1,'Então tá em boas mãos.'],['Eu devolvo, se fizer falta.',1,'Cachorro de praça escolhe onde fica. Ele escolheu.']],true]);
  if(ro==='florida'||ro==='social')L.push(['roupa','lia',ro==='social'?'Gravata! Vai casar ou vai pedir dinheiro no banco?':'A camisa florida ficou melhor em você do que no cabide.',[['Só queria ficar bem na foto.',2,'Ficou. Posso usar a foto na loja?'],['Foi você que me convenceu.',1,'Eu sou boa nisso.'],['Era a mais barata.',0,'Não era, não. Eu sei o preço de tudo aqui.']],true]);
  if(F.jantar)L.push(['jantar','ro','Fiquei sabendo que você cozinha em casa. Tá querendo me tirar cliente?',[['A sua coxinha ninguém tira.',2,'Boa resposta. Quase chorei. Quase.'],['Foi só um jantar.',1,'Começa assim. Depois vira restaurante.'],['Talvez.',1,'Olha! Concorrência honesta. Gostei.']],true]);
  if(g.prog?.vitorias>0)L.push(['aposta','kaique','Você fez o dono da concorrência admitir no Nexus que perdeu? Eu tirei print.',[['Me manda esse print.',2,'Mandei. Já virou figurinha.'],['Ele cumpriu a palavra. Isso conta.',2,'É. Respeito os dois agora.'],['Humilhei mesmo.',0,'Calma, campeão. Semana que vem tem mais.']],true]);
  if(am)L.push(['time','duda','Vi '+esc(g.team.staff[0].name.split(' ')[0])+' saindo do seu escritório rindo. Isso é raro, sabia?',[['A gente joga pebolim.',2,'Eu sabia que tinha esporte no meio!'],['O time é bom mesmo.',2,'Fala isso pra eles também, não só pra mim.'],['Espero que tenha trabalhado antes.',0,'Nossa. Chefe é tudo igual.']],true]);
  return L;}
 function cena(id){const F=life().flags||{},a=assunto().find(x=>x[1]===id&&(x[4]?!F['as_'+x[0]]:F['as_'+x[0]]!==R.week));if(a)return{f:a[2],r:a[3],flag:{['as_'+a[0]]:R.week}};const l=CENAS[id];if(!l)return null;const i=F['cena_'+id]||0;return{f:l[i%l.length][0],r:l[i%l.length][1],flag:{['cena_'+id]:i+1}};}
 function responde(n,o,c2){const k=friend(n.id),v=o[1];R.talked[n.id]=R.week+R.day;advance(15);save({friends:{[n.id]:k+v},flags:c2.flag});emote(n,v>1?'♥':v?'♪':'☁');if(v>1)Amb.heart();else if(v)Amb.pop();
  diary('💬',v>1?PEOPLE[n.id].name+' adorou a conversa.':v?'Conversou com '+PEOPLE[n.id].name+'.':PEOPLE[n.id].name+' não gostou muito da resposta.');say(n.id,o[2],null,{mood:v>1?'happy':v?null:'triste'});}
 function talk(n){const day=R.week+R.day,k=friend(n.id),lines=LINES[n.id]||['Oi!'],today=R.talked[n.id]===day;let text=lines[Math.min(k,lines.length-1)];
  if(n.id==='ze'&&R.productShelf)text+=' E olha: o '+R.productShelf+' tá aqui na vitrine. Os clientes perguntam por ele!';
  if(n.id==='carol'||n.id==='antonio'||n.id==='kaique'||n.id.startsWith('freq'))text=lines[Math.floor(Math.random()*lines.length)];
  const c2=!today&&k>0&&cena(n.id);if(c2){dialog(n.id,esc(c2.f),c2.r.map(o=>({t:o[0],fn:()=>responde(n,o,c2)})));return;}
  R.talked[n.id]=day;const main=['duda','teo','ro','lia','ze','bene','carol','antonio','kaique','freq1','freq2'].includes(n.id);
  if(!today&&main){advance(15);save({friends:{[n.id]:k+1}});emote(n,'♥');Amb.heart();diary('💬',k?'Conversou com '+PEOPLE[n.id].name+'.':'Conheceu '+PEOPLE[n.id].name+'.');}else{advance(5);emote(n,'♪');}
  say(n.id,text,null,{mood:!today&&main?'happy':null});}
 const PEDE={duda:'Preciso de um aparelho que aguente areia e tombo. Você faz algum assim?',ro:'Tudo que eu boto nesse balcão cai no chão. Você tem algo que aguente?',teo:'Uso um monte de coisa diferente na entrega. Tem algum seu que funcione com tudo?',antonio:'Queria um aparelho desses modernos, mas fácil. Eu ligo e pronto. Existe?',carol:'Trabalho em casa e não quero perder tempo configurando nada. Você tem algo simples?',ze:'Meus clientes tão sem dinheiro. Você faz alguma coisa em conta?',lia:'Quero uma coisa bonita pra deixar no balcão da loja. Bem acabada, sabe?',kaique:'Edito vídeo pesado e tudo trava. Você faz alguma coisa rápida?'},
  AMOU={durability:'Joguei no chão e ele voltou pra minha mão! Vou contar pra todo mundo.',versatility:'Funcionou em tudo! Já postei e tudo.',practicality:'Só isso? Já tá funcionando? Que maravilha!',economy:'Com esse preço eu vendo até dormindo. Fechado!',quality:'Olha esse acabamento! Vai ficar na frente do caixa.',performance:'Nem travou! Isso aqui voa. Vou postar agora.'},
  FALTA={durability:'É legal, mas parece que quebra no primeiro tombo.',versatility:'Bacana, só que não serve no que eu uso.',practicality:'Ih, tem botão demais pra mim.',economy:'É bom, mas meu cliente não paga isso.',quality:'Hum. De perto o acabamento não me convenceu.',performance:'Testei e ficou lento igual ao meu.'};
 const pedidoDe=id=>{const q=typeof Progress!=='undefined'&&Progress.pedido?.(api.get());return q&&q.who===id?q:null;};
 function mostrarPedido(n){const q=pedidoDe(n.id);if(!q)return;const L=Progress.vitrine(api.get());if(!L.length){say(n.id,'Quando tiver um pronto, traz pra eu ver!');return;}
  try{api.act({type:'life',prog:'mostrar',patch:{}});}catch(e){toast(e.message);return;}const T=api.get().prog.town;advance(10);
  if(T.ok){save({friends:{[n.id]:friend(n.id)+2}});emote(n,'♥');Amb.heart();diary('🎁','Resolvi o pedido de '+PEOPLE[n.id].name+' com o '+T.nome+'.');say(n.id,AMOU[q.axis],null,{mood:'happy'});}
  else{emote(n,'☁');say(n.id,FALTA[q.axis]+' Se fizer outro, me mostra!',null,{mood:'triste'});}}
 function progTown(who,what,cost,line){if(cost&&api.get().cash<cost){toast('Dinheiro insuficiente.');return;}try{api.act({type:'life',spend:cost,prog:what,patch:{}});if(cost)R.spentToday=(R.spentToday||0)+cost;hud();say(who,line||api.get().prog?.town?.line||'Nada de novo por aqui.');}catch(e){toast(e.message);}}
 // 2.23 · histórias entre os vizinhos: um capítulo por fim de semana. Cada conselho seu soma pontos, e o fim muda a cidade
 const HIST=[{id:'par',caps:[
   {q:'teo',t:'Posso te contar uma coisa? Eu acho a Duda incrível. Mas toda vez que vou falar com ela, eu falo de pneu.',o:[['Pergunta do vôlei. Ela adora.',2,'Vôlei. Certo. Eu não sei nada de vôlei. Vou perguntar mesmo assim.'],['Fala de pneu, mas com confiança.',1,'Pneu com confiança. Anotado.'],['Deixa isso pra lá.',0,'É. Talvez seja melhor.']]},
   {q:'duda',t:'O Juca me perguntou quanto vale um saque. TRÊS vezes. Ele tá bem?',o:[['Ele só queria puxar assunto.',2,'Ah. AH. Entendi. Que fofo.'],['Ensina ele a jogar.',2,'Boa! Ele vai sofrer. Mas vai aprender.'],['Ele é meio perdido mesmo.',0,'Coitado. Vou dar um desconto.']]},
   {q:'teo',t:'A Duda me chamou pra areia no próximo fim de semana. O que eu levo?',o:[['Água e duas coxinhas do Rô.',2,'Perfeito. Vou pedir pra ele não rir de mim.'],['Uma câmara de ar, pra boiar.',2,'Pneu! Você é um gênio. Ela vai rir.'],['Leva uma bola.',1,'Ela tem umas oito. Mas vai a nona.']]}]},
  {id:'vit',caps:[
   {q:'ze',t:'A Lia botou uma placa maior que a minha. Agora ninguém acha a minha loja.',o:[['Propõe uma placa só, pras duas.',2,'Uma placa pras duas... Vou levar a trena.'],['Elogia a placa dela.',1,'A placa é bonita mesmo. Isso que me irrita.'],['Faz uma maior ainda.',0,'Já tô com a escada na mão.']]},
   {q:'lia',t:'O Zé apareceu aqui com uma trena e cara de quem quer paz. Aceito?',o:[['Aceita. Uma loja puxa cliente pra outra.',2,'Faz sentido. E ele consertou minha tomada sem eu pedir.'],['Pede um rádio consertado em troca.',2,'Adorei. Loja com música vende mais.'],['Desconfia.',0,'Hum. Vou ficar de olho nessa trena.']]},
   {q:'ze',t:'Eu e a Lia montamos uma vitrine juntos. Manequim com fone! Quer botar um produto seu no meio?',o:[['Quero! Trago hoje.',2,'Já separei o melhor lugar. O manequim agradece.'],['Só se ele usar crachá da empresa.',2,'HAHA. Fechado. O nome dele vai ser Gerente.'],['Agora não.',0,'Tudo bem. O manequim espera.']]}]}];
 function capDe(id){const F=life().flags||{};for(const h of HIST){const n=F['h_'+h.id]||0,c=h.caps[n];if(!c||c.q!==id||F['hw_'+h.id]===R.week||friend(id)<(n?1:2))continue;if(h.id==='vit'&&n===2&&!api.get().productId)continue;return{h,n,c};}return null;}
 function contaHist(n){const q=capDe(n.id);if(!q)return false;const{h,n:i,c}=q,F=life().flags||{};dialog(n.id,esc(c.t),c.o.map(o=>({t:o[0],fn:()=>{const pts=(F['hp_'+h.id]||0)+o[1],fim=i===h.caps.length-1;save({flags:{['h_'+h.id]:i+1,['hw_'+h.id]:R.week,['hp_'+h.id]:pts},friends:{[n.id]:friend(n.id)+(o[1]===2?1:0)}});advance(10);emote(n,o[1]===2?'♥':o[1]?'♪':'☁');if(o[1]===2)Amb.heart();diary('📖',h.id==='par'?(fim?(pts>=4?'O Juca e a Duda vão se encontrar na praia.':'O Juca resolveu esperar mais um pouco.'):'Dei um conselho sobre o Juca e a Duda.'):(fim?(pts>=4&&o[1]?'O meu produto entrou na vitrine do Zé e da Lia.':'A vitrine ficou sem o meu produto.'):'Ajudei o Zé e a Lia a se entenderem.'));if(fim&&h.id==='vit'&&pts>=4&&o[1])try{api.act({type:'life',prog:'vitrine2',patch:{}});}catch(e){}say(n.id,o[2],null,{mood:o[1]===2?'happy':o[1]?undefined:'triste'});}})));return true;}
 const CASALF=['Hoje eu acertei um saque! Um!','Trouxe coxinha pra todo mundo.','Ela disse que eu tô melhorando. Mentira, mas gostei.','Valeu pelo conselho, viu?'];
 const casal=()=>{const F=life().flags||{};return F.h_par>=3&&F.hp_par>=4&&F.hw_par!==R.week;};
 const CUMPRE={duda:'Você veio! Eu apostei com o Kaique que vinha. Ganhei um sorvete.',teo:'Veio mesmo! Olha esse efeito que eu aprendi. Finge que não viu eu errar.',lia:'Chegou o júri! Essa jaqueta: sim ou claro que sim?',ze:'Tá aqui a caixa. Metade não funciona. A outra metade eu não testei.',ro:'Mesa do fundo, coxinha quente. Eu falei que guardava.'};
 function useNpc(n){if(n.hq||n.ev&&!feitaH(n.ev)){if(n.ru&&!n.ev){bal(n,'Obrigado, viu?');return;}useHist(n);return;}if(n.id==='cliente')return falaCliente(n);if(n.folga)return falaFolga(n);if(n.visita){bal(n,JANTA[n.visita].hist);return;}{const cv=Zap.doDia(api.get(),R.day==='sun'?6:5).find(c=>c.who===n.id);if(cv&&CUMPRE[n.id]){try{api.act({type:'life',prog:'z:ir:'+cv.k,patch:{}});}catch(e){}emote(n,'♥');Amb.heart();diary('📌','Cumpri o combinado com '+PEOPLE[n.id].name+'.');advance(20);dialog(n.id,CUMPRE[n.id],[{t:'Curtir o dia e voltar para casa',fn:()=>sleep(false)}],{mood:'happy'});return;}}if(n.casal){bal(n,CASALF[(R.fk=(R.fk||0)+1)%CASALF.length]);emote(n,'♥');return;}if(contaHist(n))return;const p=PEOPLE[n.id];if(n.neco){if(R.pesca&&R.pesca.fase!=='fim')pesca();else bal(n,FNECO[(R.fn=(R.fn||0)+1)%FNECO.length]);return;}if(n.mate){useJair(n);return;}if(n.fut){useFut(n);return;}if(n.samba){let i=Math.floor(Math.random()*FSAMBA.length);bal(n,FSAMBA[i]);emote(n,'♪');advance(5);if(!R.seen.samba){R.seen.samba=1;diary('🎶','Parei na roda de samba do coreto.');}return;}if(n.praia){falaRua(n);return;}if(p.dono){useDono(n);return;}if(n.fixo&&p.rua){bal(n,n.fixo);return;}if(p.rua){falaRua(n);advance(1);return;}if(p.silent){emote(n,'🏐');toast('Eles estão no meio de uma partida.');return;}
  n.face=R.p.x-R.p.y<n.x-n.y?-1:1;const opts=[{t:'💬 Conversar',fn:()=>talk(n)}],planHere=R.plan&&R.plan.who===n.id&&R.plan.place===R.scene.id;
  if(planHere){opts.unshift({t:'⭐ '+(R.plan.game==='volley'?'Jogar o vôlei combinado':R.plan.game==='pool'?'Jogar a sinuca combinada':'Curtir o programa combinado'),fn:()=>keepPlan(n)});}
  const ped=pedidoDe(n.id);if(ped)opts.unshift({t:'🎁 Mostrar um produto seu',fn:()=>mostrarPedido(n)});
  if(n.id==='duda'&&friend('duda')>=3&&api.get().prog&&api.get().productId)opts.push({t:'👟 Pedir pra turma usar no treino',fn:()=>progTown('duda','treino',0,'Fechado! Quem usa da concorrência vai largar rapidinho.')});
  if(n.id==='ro'&&friend('ro')>=3&&api.get().prog)opts.push({t:'📌 Colar um cartaz seu no bar',fn:()=>progTown('ro','cartaz',0,'Bota ali do lado da jukebox, que todo mundo olha.')});
  if(n.id==='duda')opts.push({t:'🏐 Jogar vôlei (≈45 min)',fn:()=>volley('Duda')});
  if(n.id==='teo')opts.push({t:'🎱 Jogar sinuca (≈40 min)',fn:()=>pool('Juca')});
  {const px=life().flags?.peixe;if(n.id==='ro'&&px)opts.unshift({t:'🐟 Dar '+(px==='robalo'?'o robalo':'a tainha')+' que você pescou',fn:()=>{save({flags:{peixe:null},friends:{ro:friend('ro')+(px==='robalo'?2:1)}});advance(20);emote(n,'♥');Amb.heart();diary('🐟','Levei peixe fresco para o Rô.');say('ro',px==='robalo'?'Robalo? No píer? Senta. Esse eu faço agora e a gente come junto.':'Tainha fresca! Hoje o prato do dia mudou. Separei um pra você.',null,{mood:'happy'});}});}
  if(n.id==='ro')opts.push({t:'🧃 Pedir um suco · R$ 12',fn:()=>order(12,'Maracujá com pouco açúcar. Se quiser mais, fala.','Tomou um suco de maracujá no bar.')},{t:'🥤 Pedir um refri · R$ 8',fn:()=>order(8,'Aqui está. Dizem que combina com sinuca.','Tomou um refri no bar.')},{t:'🍗 Pedir uma coxinha · R$ 7',fn:()=>order(7,'Saindo do óleo! Cuidado que tá quente.','Comeu a coxinha famosa do Rô.')});
  if(n.id==='lia')opts.push({t:'👕 Ver roupas',fn:clothes});
  if(n.id==='ze')opts.push({t:'🥤 Comprar refrigerante · R$ 7',fn:()=>{if(spend(7)){advance(5);toast('Refri gelado na mão.');}}});
  if(n.id==='bene')opts.push(friend('bene')>=4?{t:'🍿 Pegar uma pipoca · por conta dele',fn:()=>{advance(10);diary('🍿','Ganhei pipoca do Seu Bené.');say('bene','Pra você não tem preço. Leva com canela.',null,{mood:'happy'});}}:{t:'🍿 Comprar pipoca · R$ 6',fn:buyPopcorn});
  if(n.id==='ze'&&api.get().prog){if(friend('ze')>=1)opts.push({t:'🗞 Perguntar sobre a concorrência',fn:()=>progTown('ze','zeGossip',0,null)});opts.push({t:'🧩 Comprar uma peça para a bancada · R$ 1.500',fn:()=>progTown('ze','zeBuy',1500,'Chegou essa semana. Leva que é boa, eu mesmo testei.')});if(friend('ze')>=2&&!api.get().prog.town?.zeGift)opts.push({t:'🎁 Perguntar se sobrou alguma peça',fn:()=>progTown('ze','zeGift',0,'Sobrou essa aqui, ó. Separei pra você. Amigo é amigo.')});}
  if(n.id==='kaique'&&api.get().prog&&friend('kaique')>=2)opts.push({t:'📱 Pedir um vídeo sobre a sua marca',fn:()=>progTown('kaique','kaique',0,'Fechou! Gravo andando de skate com o seu produto. Meus 40 mil seguidores vão ver.')});
  const tal=TALENT_NPC.includes(n.id)?talentOpts(n):[];opts.push(...tal);opts.push({t:'Tchau'});const greet=ped?PEDE[n.id]:planHere?'Chegou! Bora?':friend(n.id)>=3?'Opa! Que bom te ver de novo.':'';menu(n.id,opts,esc(greet));}
 // talentos do bairro: com amizade 2 dá para ver o currículo, com 3 dá para convidar para a empresa
 const TALENT_NPC=['carol','antonio','kaique','freq1','freq2'];
 function talentOpts(n){const k=friend(n.id),g=api.get(),c=g.team?.talents?.[n.id],hired=(g.team?.staff||[]).some(p=>p.town===n.id)||(g.team?.agenda||[]).some(p=>p.town===n.id),o=[];if(hired)return o;
  if(k>=2)o.push({t:'📄 Perguntar sobre o trabalho',fn:()=>showResume(n)});
  if(k>=3)o.push({t:'🤝 Convidar para a empresa',fn:()=>invite(n)});return o;}
 function showResume(n){let next;try{next=api.act({type:'hrTownMeet',id:n.id});}catch(e){toast(e.message);return;}const c=next.team.talents[n.id];advance(10);if(!R.seen['cv-'+n.id]){R.seen['cv-'+n.id]=1;diary('📄','Descobri que '+c.name+' é '+c.job+'.');}
  dialog(n.id,'<b>'+esc(c.name)+'</b> · '+esc(c.job)+'<br>'+esc(c.title)+' · nível '+c.level+' · pretende '+money(c.salary)+'/semana<br><br><b>'+esc(c.pName)+'</b>: '+esc(c.pDesc)+'<br><b>'+esc(c.tName)+'</b>. '+esc(c.tDesc)+(friend(n.id)<3?'<br><br><i>Mais uma conversa e dá para fazer o convite.</i>':''),[{t:'Legal!'}]);}
 function invite(n){let next;try{next=api.act({type:'hrTownInvite',id:n.id});}catch(e){toast(e.message);return;}const r=next.team.lastTown;advance(20);diary('🤝','Convidei '+PEOPLE[n.id].name+' para a empresa.');emote(n,'♥');Amb.heart();
  say(n.id,r?.result==='hired'?'Fechado! Segunda-feira eu tô lá no escritório.':'Topo sim! Quando tiver uma mesa livre, me chama. Fico na sua agenda.',null,{mood:'happy'});}
 function order(v,line,log){if(spend(v)){advance(20);diary('🍽',log);say('ro',line);}}
 function buyPopcorn(){menu('bene',[{t:'Comprar por '+money(6),fn:()=>{if(spend(6)){advance(10);diary('🍿','Comi pipoca na praça.');say('bene','Doce, com canela. Cuidado que os pombos vêm em cima!');}}},{t:'Agora não'}],'Pipoca quentinha! Vai uma?');}
 // provador: você se vê com a peça antes de decidir. Três novidades por semana
 const comO=(outfit,flags)=>{const G=api.get(),L=life();return look({...G,life:{...L,outfit:outfit||L.outfit,flags:{...(L.flags||{}),...(flags||{})}}});};
 function clothes(){const L=life(),own=L.owned||[],todas=[...Object.keys(OUTFITS).filter(i=>i!=='basic'),...Object.keys(ACES)],f=todas.filter(i=>!own.includes(i));if(!f.length)return say('lia','Você já tem a loja inteira no armário! Semana que vem eu invento alguma coisa.',null,{mood:'happy'});
  const l=[0,1,2].map(i=>f[(R.week*2+i)%f.length]).filter((x,i,q)=>q.indexOf(x)===i);menu('lia',[...l.map(id=>{const o=OUTFITS[id]||ACES[id];return{t:o.name+' · '+money(o.price),fn:()=>prova(id,o)};}),{t:'Só olhando'}],'Olha o que chegou essa semana:');}
 function prova(id,o){const ac=!!ACES[id];dialog('','<b>'+esc(o.name)+'</b> por '+money(o.price)+'. Vai levar?',[{t:'Levar e já sair usando',fn:()=>{if(spend(o.price,{owned:[...(life().owned||['basic']),id],...(ac?{flags:{acess:id}}:{outfit:id})})){advance(15);diary('🛍','Comprei '+o.name+'.');say('lia','Ficou ótimo em você! Volta sempre.',null,{mood:'happy'});}}},{t:'Agora não',fn:()=>setTimeout(clothes,0)}],{k:{...(ac?comO(null,{acess:id}):comO(id)),corpo:!ac},name:'Provador',col:'#F49A70',mood:'happy'});}
 function wardrobe(){const L=life(),F=L.flags||{},own=L.owned||['basic'],ro=own.filter(i=>OUTFITS[i]),ac=['',...own.filter(i=>ACES[i])],prox=(l,x)=>l[(l.indexOf(x)+1)%l.length],at=ac.includes(F.acess)?F.acess:'',H0=api.get().life?.hist,co=F.corte||(H0?.g==='f'?'long':'spike'),troca=H0?.g&&!H0.par&&!Object.values(H0.v).some(v=>v.int),de=p=>()=>{save(p);setTimeout(wardrobe,0);};
  dialog('','Você se olha no espelho.',[{t:'Roupa: '+(OUTFITS[L.outfit]||OUTFITS.basic).name+(ro.length>1?' ▸':''),disabled:ro.length<2,fn:de({outfit:prox(ro,L.outfit)})},{t:'Acessório: '+(ACES[at]?.name||'nenhum')+(ac.length>1?' ▸':''),disabled:ac.length<2,fn:de({flags:{acess:prox(ac,at)}})},{t:'Cabelo: '+CORTES.find(c=>c[0]===co)[1]+' ▸',fn:de({flags:{corte:prox(CORTES.map(c=>c[0]),co)}})},...(troca?[{t:'Eu sou: '+(H0.g==='f'?'ela':'ele')+' ▸',fn:()=>{hAct('g:'+(H0.g==='f'?'m':'f'));setTimeout(wardrobe,0);}}]:[]),{t:'Pronto',fn:()=>advance(5)}],{k:{...comO(),corpo:true},name:'Guarda-roupa'});}
 // 2.28 · chamar alguém para jantar: a pessoa dá uma pista do que quer comer
 const PRATOS=[['massa','Macarrão com molho'],['pizza','Pizza caseira'],['peixe','Peixe no forno']],JANTA={
  duda:{gosta:'massa',pista:'Amanhã tem jogo cedo. Preciso de muita energia!',sim:'Era isso! Se eu ganhar amanhã, metade é sua.',hist:'Eu quase parei de jogar uma vez. Foi a turma da praia que me buscou em casa.'},
  teo:{gosta:'pizza',pista:'Se der pra comer com a mão, eu já gostei.',sim:'Com a mão e sem prato. Você me entende.',hist:'Eu sei o nome de todos os cachorros da rua 4. Dos donos, só de dois.'},
  lia:{gosta:'peixe',pista:'Passei o dia pensando no mar.',sim:'Tá com gosto de férias! Quem te ensinou?',hist:'Minha avó costurava com o rádio ligado. Até hoje eu escolho tecido ouvindo música.'},
  ze:{gosta:'pizza',pista:'Gosto de coisa redonda. Tipo disco.',sim:'Redonda e crocante. Nota dez, sem conserto.',hist:'O primeiro rádio que eu abri era do meu pai. Demorei três anos pra fechar.'},
  ro:{gosta:'peixe',pista:'Fritei coxinha o dia inteiro. Hoje eu quero forno.',sim:'Forno, limão, silêncio. Que noite boa.',hist:'O bar quase fechou no primeiro inverno. Um freguês pagou a luz e nunca me contou quem foi.'}};
 function mesaJantar(){const F=life().flags||{},hoje=R.week*2+(R.day==='sat'?0:1);if(F.jantar===hoje)return say('','A louça ainda está na pia. Outro dia eu chamo alguém.',null,{name:'Mesa de jantar'});if(R.min<17*60)return say('','Cabe bastante gente aqui. Depois das 17h dá para chamar alguém para jantar.',null,{name:'Mesa de jantar'});
  const l=Object.keys(JANTA).filter(i=>friend(i)>=1).sort((a,b)=>hsh(a.length+a.charCodeAt(0),R.week,hoje)-hsh(b.length+b.charCodeAt(0),R.week,hoje)).slice(0,3);if(!l.length)return say('','Quatro cadeiras e nenhum convidado. Faça um amigo no bairro e chame para jantar.',null,{name:'Mesa de jantar'});
  menu('',l.map(id=>({t:PEOPLE[id].name,fn:()=>recebe(id,hoje)})).concat({t:'Hoje não'}),'Quem você chama para jantar?',{name:'Mesa de jantar'});}
 function recebe(id,hoje){const J=JANTA[id],S=R.scene;PEOPLE.visita={...PEOPLE[id],at:()=>true};S.npcs=S.npcs.filter(n=>n.id!=='visita');const n={...npc('visita',5.5,4.72,{sit:true}),visita:id};S.npcs.push(n);R.p.x=5.5;R.p.y=6.9;R.p.path=[];advance(25);Amb.pop();
  dialog(id,esc(J.pista),PRATOS.map(([k,nome])=>({t:nome+' · R$ 35'+(life().flags?.lv_cozinha&&k===J.gosta?' · tem cara de ser este':''),fn:()=>{const ok=k===J.gosta;if(!spend(35,{flags:{jantar:hoje},friends:{[id]:friend(id)+(ok?2:1)}}))return;S.janta=true;advance(70);emote(n,ok?'♥':'♪');if(ok)Amb.heart();diary('🍽',(ok?'Acertou o prato e jantou':'Jantou')+' com '+PEOPLE[id].name+' em casa.');say(id,ok?J.sim:'Tá gostoso! Não era o que eu imaginava, mas repeti.',()=>say(id,J.hist,null,{mood:'happy'}),{mood:ok?'happy':undefined});}})));}
 // 2.53 · patinetes de aluguel: ficam pela calçada, sobe em qualquer um e larga onde quiser
 const PATIS=[[17,23],[8,23],[27,20],[36,30],[45,22],[53,24],[63,25],[68,33],[24,38],[48,38]],PATV=7.8;
 const noPat=()=>R?.pt?.on!=null;
 function patiHot(i){const q=R.pt.l[i],h=R.pt.h[i];if(!h)return;if(R.pt.on===i){h.x=h.y=-99;h.stand=[-99,-99];return;}h.x=q.x-.3;h.y=q.y-.3;h.stand=[Math.floor(q.x),Math.floor(q.y)];}
 function patinetes(S){const T=R.pt??={on:null,l:null,h:[],v:0};if(!T.l){const usado=new Set(S.hots.map(h=>h.stand+''));T.l=[];for(const[x,y]of PATIS){const b=S.calc.filter(q=>!usado.has(q+'')).sort((a,b)=>Math.hypot(a[0]-x,a[1]-y)-Math.hypot(b[0]-x,b[1]-y))[0];if(!b)continue;usado.add(b+'');T.l.push({x:b[0]+.5,y:b[1]+.5,g:.5+(x*7%5)*.12});}}
  S.hots=S.hots.filter(h=>!h.pat);T.h=T.l.map((q,i)=>S.hot({id:'pat'+i,pat:1,x:0,y:0,w:.6,d:.6,h:1,label:'Patinete · R$ 5',stand:[0,0],use:()=>sobePat(i)}));T.l.forEach((_,i)=>patiHot(i));}
 function sobePat(i){if(!spend(5))return;const T=R.pt,q=T.l[i];T.on=i;T.v=4.2;R.p.path.length=0;R.p.x=q.x;R.p.y=q.y;T.ux=q.x;T.uy=q.y;patiHot(i);Amb.sino();if(!R.seen.pat){R.seen.pat=1;toast('ESPAÇO desce do patinete.');}}
 function largaPat(){const T=R.pt,i=T.on,q=T.l[i];T.on=null;q.x=T.ux;q.y=T.uy;q.g=GIROP[R.p._dir]??.5;patiHot(i);Amb.pop();}
 const GIROP={up:.25,down:Math.PI-.25,left:Math.PI/2+.2,right:-Math.PI/2-.2};
 function passo(p,S,dt){const T=R.pt;if(!noPat()||S.id!=='street')return 4.2;if(p.y>40.8){largaPat();return 4.2;}T.ux=p.x;T.uy=p.y;return T.v=p.walk?Math.min(PATV,T.v+dt*6):4.2;}
 // 2.50 · equipe de folga
 const FOLGA={livro:[[19.2,21.4],['Achei a primeira edição desse aqui!','Não conta pra ninguém que eu já comprei três.'],'Eu leio um por semana. Escondido, no ônibus.','📖'],
  praia:[[48.5,45.4],['Você também saiu da toca!','Hoje eu não sei nem que dia é.'],'Se eu pudesse, trabalhava com o pé na areia.','🏖'],
  pesca:[[29.5,47.4],['Shhh. Os peixes.','Três horas e nada. Tô adorando.'],'Meu avô me trazia aqui. Eu venho pelo barulho da água.','🎣'],
  cao:[[24.4,22.6],['Ele me reconheceu! Olha o rabo!','Trouxe petisco escondido.'],'Lá em casa são quatro. Cachorros, não pessoas.','🐕'],
  samba:[[32.2,25.3],['Hoje eu toco! Fica aí.','Você sabe bater palma no tempo?'],'Eu toco surdo desde os doze. No escritório ninguém sabia.','🥁']};
 function equipeNaRua(S){if(typeof Progress==='undefined'||typeof PilotWorld==='undefined')return;const g=api.get();if(!g.prog)return;Progress.deFolga(g).forEach((q,i)=>{const F=FOLGA[q.gosto],p=g.team.staff.find(x=>x.id===q.id),id='eq_'+i;PEOPLE[id]={name:q.name.split(' ')[0]+' · sua equipe',k:{...PilotWorld.fichaEq(p),seed:200+i},col:'#48B875',at:m=>m>=10*60&&m<19*60&&!(chuva()>.15)};S.npcs.push({...npc(id,F[0][0],F[0][1],{sit:q.gosto==='praia'}),folga:q});});}
 function falaFolga(n){const q=n.folga,F=FOLGA[q.gosto],nome=q.name.split(' ')[0];if(q.feito){bal(n,F[1][1]);return;}
  const faz=(c,txt,m,min)=>{try{api.act({type:'life',prog:'folga:'+q.id+':'+c,patch:{}});}catch(e){toast(e.message);return;}q.feito=1;advance(min);emote(n,c==='t'?'☁':'♥');if(c!=='t'){Amb.heart();diary(F[3],q.sabe?'Passei um tempo com '+nome+' na folga.':'Descobri que '+nome+' '+{livro:'lê tudo que acha',praia:'vive na praia',pesca:'pesca no píer',cao:'é louco por cachorro',samba:'toca no samba'}[q.gosto]+'.');}say(n.id,txt,null,{mood:m});};
  menu(n.id,[{t:q.sabe?'Ficar um pouco junto':'Você vem sempre aqui?',fn:()=>faz('c',q.sabe?'Bom te ver fora daquela mesa. Segunda eu chego com outro ânimo.':F[2],'happy',30)},{t:'Aproveitar para falar do trabalho',fn:()=>faz('t','Ah. Tá. Pode falar. É que hoje eu tava de folga...','triste',15)},{t:'Só dar um oi',fn:()=>{emote(n,'♪');bal(n,'Até segunda!');}}],F[1][0]);}
 // 2.49 · dardos no bar: cinco dardos, a mão balança e o recorde fica na lousa
 const DARDO=[[7,50],[16,25],[38,15],[62,10],[84,5]];
 function dardos(){const F=life().flags||{},rec=F.dardos||110,dono=F.dardos?'você':'Juca';
  let cx=document.getElementById('tw-dardo');cx?.remove();const box=document.createElement('div');box.id='tw-dardo';box.innerHTML='<canvas width="220" height="212"></canvas><p></p>';root.appendChild(box);const k=box.firstChild,g=k.getContext('2d'),p=box.lastChild;
  const D=R.dardo={n:0,tot:0,m:[110,110],p:[],t:Math.random()*9,voa:null,fim:0,ult:null};const txt=()=>{p.innerHTML='<b>'+D.tot+'</b><i>'+'<u></u>'.repeat(5-D.n)+'</i><span>Recorde '+rec+' · '+(F.dardos?'você':'Juca')+'</span>';};txt();
  const mira=()=>{const q=D.t,a=17+D.n*2.4;return[D.m[0]+Math.sin(q*2.3)*a+Math.sin(q*5.1)*a*.35,D.m[1]+Math.cos(q*1.7)*a+Math.cos(q*4.3)*a*.35];};
  const joga=()=>{if(D.voa||D.fim)return;D.voa={a:mira(),t:0};D.n++;Amb.pop();txt();};
  const fecha=()=>{removeEventListener('keydown',tecla,true);box.remove();if(R)R.dardo=null;};
  const tecla=e=>{const s=6;if(e.code==='Space'||e.code==='Enter')joga();else if(e.code==='Escape'){fecha();}else if(e.code==='ArrowLeft')D.m[0]-=s;else if(e.code==='ArrowRight')D.m[0]+=s;else if(e.code==='ArrowUp')D.m[1]-=s;else if(e.code==='ArrowDown')D.m[1]+=s;else return;e.preventDefault();e.stopPropagation();};
  addEventListener('keydown',tecla,true);k.onpointermove=e=>{const b=k.getBoundingClientRect();D.m=[(e.clientX-b.left)/b.width*220,(e.clientY-b.top)/b.height*212];};box.onpointerdown=e=>{e.preventDefault();joga();};
  const acaba=()=>{D.fim=1;const tot=D.tot,bateu=tot>rec;setTimeout(()=>{if(!R){box.remove();return;}fecha();advance(10);if(bateu){const novo=!F.dardos;save({flags:{dardos:tot},...(novo?{friends:{ro:friend('ro')+1,teo:friend('teo')+1}}:{})});Amb.heart();diary('🎯','Recorde nos dardos do bar: '+tot+' pontos.');say('ro',novo?'Tirou o recorde do Juca! Ele vai fingir que não se importa. Vou escrever seu nome na lousa.':'Bateu você mesmo. Já gastei meio giz com esse nome.',null,{mood:'happy'});}else say('ro',tot>=rec-15?tot+' pontos. O recorde é '+rec+'. Quase, hein?':tot+' pontos. O recorde é '+rec+(dono==='Juca'?', do Juca.':', seu mesmo.')+' A parede agradece os que acertaram o alvo.',null);},1100);};
  const pinta=dt=>{if(!box.isConnected||!R||R.dardo!==D){box.remove();removeEventListener('keydown',tecla,true);return;}D.t+=dt;g.clearRect(0,0,220,212);const O=(r,q)=>{g.fillStyle=q;for(let y=-r;y<=r;y++){const w=Math.floor(Math.sqrt(r*r-y*y));g.fillRect(110-w,110+y,w*2,1);}};
   O(100,'#1f1712');O(97,'#2b3145');for(const[r,A,B]of[[84,'#e2503f','#2b8c80'],[78,'#1f2646','#fff3d6'],[62,'#2b8c80','#e2503f'],[56,'#fff3d6','#1f2646'],[38,'#1f2646','#fff3d6']]){for(let y=-r;y<=r;y+=2)for(let x=-r;x<=r;x+=2){if(x*x+y*y>r*r)continue;const s=Math.floor((Math.atan2(y,x)/Math.PI/2+1.025)*20)%2;g.fillStyle=s?A:B;g.fillRect(110+x,110+y,2,2);}}
   O(16,'#2b8c80');O(7,'#e2503f');
   const dardo=(x,y,e)=>{const s=1+e*2.2;g.save();g.translate(Math.round(x),Math.round(y));g.scale(s,s);g.fillStyle='#0005';g.fillRect(2,3,14,3);g.fillStyle='#d5d9d8';g.fillRect(0,0,6,2);g.fillStyle='#f4ab2d';g.fillRect(5,-1,8,4);g.fillStyle='#e2503f';g.fillRect(13,-4,7,4);g.fillStyle='#fff3d6';g.fillRect(13,2,7,4);g.restore();};
   for(const q of D.p)dardo(q[0],q[1],0);if(D.voa){D.voa.t+=dt*4.5;const e=Math.min(1,D.voa.t);dardo(D.voa.a[0]+(1-e)*50,D.voa.a[1]+(1-e)*90,1-e);if(e>=1){const a=D.voa.a,d=Math.hypot(a[0]-110,a[1]-110),v=DARDO.find(q=>d<=q[0])?.[1]||0;D.tot+=v;D.p.push(a);D.ult={v,a,t:0};D.voa=null;txt();Amb.pop();if(v>=25)Amb.heart();if(D.n>=5)acaba();}}
   else if(!D.fim){const[x,y]=mira().map(Math.round);g.fillStyle='#1f2646';g.fillRect(x-9,y-2,18,4);g.fillRect(x-2,y-9,4,18);g.fillStyle='#ffd86b';g.fillRect(x-8,y-1,16,2);g.fillRect(x-1,y-8,2,16);}
   if(D.ult&&(D.ult.t+=dt)<1.1){g.font='16px Fliperama,Oficina,monospace';g.textAlign='center';const s=D.ult.v?'+'+D.ult.v:'fora';g.fillStyle='#1f2646';for(const[i,j]of[[-2,0],[2,0],[0,-2],[0,2]])g.fillText(s,D.ult.a[0]+i,D.ult.a[1]-14-D.ult.t*14+j);g.fillStyle='#fff3d6';g.fillText(s,D.ult.a[0],D.ult.a[1]-14-D.ult.t*14);}
  };
  D.pinta=pinta;let a=performance.now();const laco=n=>{const dt=Math.min(.05,(n-a)/1000);a=n;pinta(dt);if(box.isConnected)requestAnimationFrame(laco);};requestAnimationFrame(laco);D.joga=joga;}
 // 2.47 · fogos: cada copa ganha (100, 500, 2.000 vendas) o bairro comemora numa noite
 function fogos(dt){if(R.fogos){R.fogos.t+=dt;const n=Math.floor(R.fogos.t/.75);if(n!==R.fogos.n&&R.fogos.t<24){R.fogos.n=n;Amb.fogo?.();if(n%4===1){const l=R.scene.npcs.filter(q=>present(q)&&Math.hypot(q.x-R.p.x,q.y-R.p.y)<9);const q=l[n%Math.max(1,l.length)];if(q)bal(q,['Olha isso!','Que lindo!','Ficou caro, hein?','Mais um! Mais um!'][n%4]);}}if(R.fogos.t>27)R.fogos=null;return;}
  if(R.scene.id!=='street'||R.min<19.5*60||busy()||chuva()>.15||R.p.y>40)return;const g=api.get(),k=g.prog?Progress.lembrancas(g).copas:0,F=life().flags||{};if(k<=(F.fogos||0))return;save({flags:{fogos:k}});R.fogos={t:0,n:-1,k};const q=[100,500,2000][k-1].toLocaleString('pt-BR');toast('O bairro soltou fogos pelas suas '+q+' vendas!');diary('🎆','Teve fogos na praça pelas '+q+' vendas da '+(g.company||'empresa')+'.');}
 // 2.43 · disputa de cavaletes: vire os cinco para a sua marca antes que o rapaz desvire
 const CAV=[[22,17],[23,22],[28,24],[36,25],[37,19]],CSTAND=[[22,18],[23,23],[28,25],[36,26],[37,20]];
 function cavaletes(S){const g=api.get(),r=g.prog&&Progress.cavaleteNaRua(g);S.cav=null;if(!r||R.min>=19*60)return;const C=S.cav={r,nome:r.name,cor:r.color,meu:(g.company||g.name||'Eu'),pts:CAV,eu:CAV.map(()=>0),i:2,esp:0,pausa:0,comecou:false,fim:false};
  CAV.forEach(([x,y],i)=>{S.solid(x,y,1,1);S.hot({id:'cav'+i,x,y,w:1,d:1,h:.9,label:'Placa',stand:CSTAND[i],use:()=>viraPlaca(i)});});
  PEOPLE.placa={name:'',rua:true,k:{shirt:r.color,hair:'#2B1D16',skin:'#BB805A',pants:'#2B3145',style:'cap',cap:r.color,seed:66},at:m=>m<19*60};S.npcs.push({...npc('placa',28.5,25.5),rua:true,parado:true,placa:true,fixo:'Essas placas são da '+r.name+'. Não mexe, hein?'});}
 const moco=()=>R.scene.npcs.find(n=>n.placa);
 function viraPlaca(i){const C=R.scene.cav,n=moco();if(!C||!n||!present(n))return;if(C.fim){toast('Ficou bonita, né?');return;}if(C.eu[i]){toast('Essa já é sua.');return;}C.eu[i]=1;Amb.pop();if(!C.comecou){C.comecou=true;bal(n,'Ué. Quem virou aquela placa?');toast('Vire as cinco. Ele vai desvirar!');C.pausa=1.2;}
  else if(Math.hypot(n.x-R.p.x,n.y-R.p.y)<4){bal(n,['Ei! Eu vi isso!','Larga a placa!','Tá de brincadeira?'][i%3]);C.alvo=i;C.pausa=Math.max(C.pausa,.5);}
  if(C.eu.every(Boolean)){C.fim=true;n.walking=false;try{api.act({type:'life',prog:'cavalete',patch:{}});}catch(e){return;}Amb.heart();advance(20);diary('🪧','Troquei todas as placas da '+C.nome+' na praça.');bal(n,'Ah, não. Meu chefe vai me matar.');setTimeout(()=>{if(R&&!busy())say('','A praça inteira com a minha marca. Quatro clientes da '+C.nome+' trocaram de lado.',null,{name:'Você virou as cinco',col:'#48B875'});},1500);}}
 function rondaPlaca(S,dt){const C=S.cav,n=C&&moco();if(!n||!present(n)||C.fim)return;if(!C.comecou){n.walking=false;return;}if((C.pausa-=dt)>0){n.walking=false;return;}
  if(C.alvo!=null&&!C.eu[C.alvo])C.alvo=null;if(!n.path.length){const i=C.alvo??C.i;if(Math.hypot(n.x-CSTAND[i][0]-.5,n.y-CSTAND[i][1]-.5)<.35){if(C.eu[i]){C.eu[i]=0;Amb.pop();bal(n,['Pronto. Do jeito certo.','De novo?!','Eu acabei de arrumar essa!'][Math.floor(Math.random()*3)]);C.pausa=1.5;}else C.pausa=.35;if(C.alvo===i)C.alvo=null;else C.i=(C.i+1)%5;return;}n.path=route(S,n,CSTAND[i])||[];if(!n.path.length){C.i=(C.i+1)%5;return;}}
  const q=n.path[0],dx=q.x-n.x,dy=q.y-n.y,d=Math.hypot(dx,dy),st=(C.alvo!=null?2.5:1.75)*dt;n.walking=true;if(d<=st){n.x=q.x;n.y=q.y;n.path.shift();}else{n.x+=dx/d*st;n.y+=dy/d*st;}}
 // 2.42 · sebo da praça: um livro por fim de semana
 const LIVROS={pesca:['Peixe não tem pressa','Agora você sente a fisgada antes. Dá mais tempo de puxar.'],escuta:['Ouvir é de graça','Dá para resolver duas avaliações ruins por semana, em vez de uma.'],chefe:['Chefe também é gente','Suas conversas com a equipe animam mais.'],foto:['Luz de fim de tarde','Suas fotos no Nexus rendem mais seguidores.'],cozinha:['Panela velha','Você descobre o prato preferido de quem vem jantar.']};
 function sebo(){const nm={name:'Dona Lurdes · sebo',col:'#2B8C80'},F=life().flags||{},ab=F.lvAberto,falta=Object.keys(LIVROS).filter(k=>!F['lv_'+k]&&k!==ab);
  const ler=k=>{save({flags:{lvAberto:null,['lv_'+k]:1}});advance(90);Amb.heart();diary('📖','Li "'+LIVROS[k][0]+'" no banco da praça.');say('',LIVROS[k][1],null,{name:LIVROS[k][0],col:'#2B8C80'});};
  if(ab)return menu('',[{t:'Ler no banco da praça · 1h30',fn:()=>ler(ab)},{t:'Depois'}],'Já leu "'+esc(LIVROS[ab][0])+'"? Livro parado junta poeira.',nm);
  if(!falta.length)return say('','Você leu a banca inteira. Agora senta aí e me conta o que achou.',null,nm);
  if(F.lvW===R.week)return say('','Um por semana. Livro não é coxinha.',null,nm);
  const a=falta[R.week%falta.length],b=falta.length>1?falta[(R.week+1)%falta.length]:null;
  menu('',[a,b].filter(Boolean).map(k=>({t:LIVROS[k][0]+' · R$ 45',fn:()=>{if(!spend(45,{flags:{lvAberto:k,lvW:R.week}}))return;Amb.pop();menu('',[{t:'Ler no banco da praça · 1h30',fn:()=>ler(k)},{t:'Depois'}],'Esse já passou por três donos. Todos devolveram melhores.',nm);}})).concat({t:'Só olhando'}),'Pode folhear. Só não dobra a página.',nm);}
 function seboNaRua(S){PEOPLE.lurdes={name:'',rua:true,k:{shirt:'#2B8C80',hair:'#D5D9D8',skin:'#BB805A',pants:'#4B3020',style:'bun',oculos:true,seed:190},at:m=>m>=8*60&&m<19*60};S.npcs.push({...npc('lurdes',21.5,19.8),rua:true,parado:true,fixo:'Livro usado já vem com opinião.'});S.hot({id:'sebo',x:20,y:20,w:3,d:1,h:1,label:'Sebo',stand:[21,21],use:sebo});}
 // 2.26 · objetos para o escritório: duas novidades por semana
 const DECO={globo:['Globo terrestre',160],violao:['Violão',320],vitrola:['Vitrola',450],aquario:['Aquário',700],arcade:['Fliperama',1300]};
 function decoLoja(){const L=life(),F=L.flags||{},f=Object.keys(DECO).filter(id=>!F['deco_'+id]);if(!f.length)return say('','Você levou tudo! O seu escritório é a nossa melhor propaganda.',null,{name:'Casa & Cia'});
  const a=f[R.week%f.length],b=f.length>1?f[(R.week+1)%f.length]:null;menu('',[a,b].filter(Boolean).map(id=>({t:DECO[id][0]+' · '+money(DECO[id][1]),fn:()=>{if(!spend(DECO[id][1],{flags:{['deco_'+id]:1}}))return;try{api.act({type:'life',prog:'deco',patch:{}});}catch(e){}advance(15);Amb.heart();diary('🛋','Comprei para o escritório: '+DECO[id][0]+'.');say('','Entregamos na segunda, bem cedo. A equipe vai gostar.',null,{name:'Casa & Cia'});}})).concat({t:'Só olhando'}),'Chegou essa semana, para o escritório:',{name:'Casa & Cia'});}
 function homeShop(){const L=life();if(L.flags?.homeCozy&&api.get().office)return decoLoja();if(L.flags?.homeCozy){say('','Sua sala já está com o kit aconchegante. Volte quando chegarem novidades!',null,{name:'Casa & Cia'});return;}
  dialog('','<b>Kit sala aconchegante</b>: tapete novo, poltrona, almofada, planta e varal de luzinhas, entregue e montado hoje. '+money(450)+'.',[{t:'Comprar o kit',fn:()=>{if(spend(450,{flags:{homeCozy:true}})){advance(15);diary('🏡','Comprei o kit sala aconchegante.');say('','Já mandamos pra sua casa. Vai lá ver!',null,{name:'Casa & Cia'});}}},{t:'Agora não'}],{name:'Casa & Cia',col:'#48B875'});}
 const TV=['Passa um documentário sobre polvos. Você aprende que eles têm três corações.','Reprise de novela. Você já sabe o final e assiste mesmo assim.','Um programa de culinária. Dá fome.','Jogo de vôlei na TV. A Duda ia gostar.','Um desenho animado antigo. Você ri sozinho na sala.'];
 function watchTV(){R.tvOn=true;advance(60);diary('📺','Vi TV na sala.');save();say('',TV[Math.floor(Math.random()*TV.length)],()=>{R.tvOn=false;},{name:'TV'});}
 function waterPlant(){const L=life(),pl=L.plant||{water:0,last:''},key=R.week+R.day;if(pl.last===key){say('','A terra ainda está úmida. Amanhã eu rego.',null,{name:'Planta'});return;}
  const water=(pl.water||0)+1,stage=Math.floor(water/2),grew=stage>Math.floor((pl.water||0)/2);save({plant:{water,last:key}});advance(5);diary('🪴',grew?'Regou a planta. Ela cresceu!':'Regou a planta.');
  R.scene=BUILD.home(api.get(),life());povoa(R.scene);R.scene.cat=R.cat||R.scene.cat;say('',grew?'Reguei a planta. Tem folha nova!':'Reguei a planta. As folhas levantaram um pouco.',null,{name:'Planta'});}
 // estudar os resultados da empresa: uma vez por fim de semana, sem dado
 function studyWeekend(){let next;try{next=api.act({type:'weekendStudy'});}catch(e){say('',e.message);return;}advance(60);
  const rec=next.learning?.attempts?.[next.learningWindow?.id],card=rec?.cards?.[0];diary('📚','Estudei os resultados da empresa.');
  say('Estudo',card?'Você revisa as vendas e as avaliações com calma. Descoberta: '+card.title+' '+card.symbol+'. '+(card.text||''):'Você revisa os números com calma.',null,{name:'Estudo de fim de semana',col:'#8969DB'});}
 function petCat(){const c2=R.scene.cat;c2.state='happy';c2.t=0;Amb.purr();advance(5);R.petted=(R.petted||0)+1;if(R.petted===1)diary('🐈','Fiz carinho no Biscoito.');R.particles.push(...[0,1,2].map(i=>({kind:'heart',x:c2.x,y:c2.y,z:.6,vz:.6+i*.15,life:1.6,dx:(i-1)*.15})));toast(['Biscoito ronrona alto.','Biscoito se espreguiça e pede mais.','Biscoito te olha com os olhos meio fechados.'][R.petted%3]);}
 function bedroomDoor(){if(R.day==='sat')menu('',[{t:'😴 Dormir (vai para domingo)',fn:()=>sleep(false)},{t:'Ainda não'}],'Hora de descansar?',{name:'Porta do quarto'});
  else menu('',[{t:'😴 Dormir (encerra o fim de semana)',fn:()=>sleep(false)},{t:'Ainda não'}],'Amanhã a semana recomeça.',{name:'Porta do quarto'});}

 /* ---------- celular: contatos, convites e loja online ---------- */
 function contacts(){const F=life().friends||{};return [{id:'mom',name:'Mãe',col:'#D6534F'},...['duda','teo','lia','ze','ro'].filter(id=>(F[id]||0)>=1).map(id=>({id,name:PEOPLE[id].name,col:PEOPLE[id].col}))];}
 function openPhone(tab='contatos'){R.phone=true;R.phoneBadge=false;hud();const el=document.getElementById('tw-phone-ui'),g=api.get(),F=life().friends||{};el.hidden=false;
  let body='';
  if(tab==='contatos')body=contacts().map(cn=>'<button class="ph-row" data-c="'+cn.id+'"><canvas class="ph-av" width="96" height="96" data-rosto="'+cn.id+'"></canvas><span><b>'+esc(cn.name)+'</b><small>'+(cn.id==='mom'?'Família':'♥'.repeat(Math.min(5,F[cn.id]||0)))+'</small></span><em>'+(cn.id==='mom'?'Ligar':'Convidar')+'</em></button>').join('')+(contacts().length===1?'<p class="ph-empty">Converse com as pessoas do bairro para salvar o número delas.</p>':'')+(R.plan?'<div class="ph-plan">📅 Combinado: <b>'+esc(PEOPLE[R.plan.who].name)+'</b> · '+esc(R.plan.label)+' às '+hhmm(R.plan.at)+'</div>':'');
  else{const ws=g.weekly?.weekendSales,units=ws&&ws.week===R.week?ws.units:0,rev=ws&&ws.week===R.week?ws.revenue:0;
   body='<div class="ph-shop"><small>LOJA ONLINE · '+esc(g.name||'sua empresa')+'</small><b>'+units+' venda'+(units===1?'':'s')+'</b><span>neste fim de semana · '+money(rev)+'</span>'+(g.phase==='selling'?'<p class="ph-est"><b>'+(g.stock||0)+'</b> no estoque. A loja segue aberta enquanto você passeia.</p>':'<p>Nada à venda agora. Coloque um produto na loja para voltar a vender.</p>')+'</div>';}
  el.innerHTML='<div class="ph"><div class="ph-top"><span>'+hhmm(R.min)+'</span><span>📶 🔋</span></div><div class="ph-tabs"><button data-tab="contatos" class="'+(tab==='contatos'?'on':'')+'">Contatos</button><button data-tab="loja" class="'+(tab==='loja'?'on':'')+'">Loja</button><button data-tab="foto">Câmera</button></div><div class="ph-body">'+body+'</div><button class="ph-close">Guardar o celular</button></div>';
  el.querySelectorAll('[data-rosto]').forEach(k=>{const i=k.dataset.rosto;try{portrait(k,i==='mom'?{shirt:'#D6534F',hair:'#7E5536',skin:'#DFA77E',style:'bun',seed:300}:PEOPLE[i].k,'happy');}catch(e){}});
  el.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>b.dataset.tab==='foto'?tiraFoto():openPhone(b.dataset.tab));el.querySelector('.ph-close').onclick=closePhone;
  el.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const id=b.dataset.c;closePhone();if(id==='mom')callMom();else invite(id);});}
 function motivoFoto(){const S=R.scene,p=R.p,D=(x,y)=>Math.hypot(x-p.x,y-p.y),rua=S.id==='street';if(rua&&R.pesca)return'pesca';if(rua&&S.cao&&D(S.cao.x,S.cao.y)<2.6)return'cao';if(S.npcs.some(n=>present(n)&&!PEOPLE[n.id]?.rua&&friend(n.id)>=2&&D(n.x,n.y)<2.8))return'amigo';if(rua&&chuva()>.3)return'chuva';if(rua&&p.y>39&&R.min>=16.8*60&&R.min<=18.7*60)return'sol';if(rua&&R.day==='sat'&&R.min>=18*60&&D(34.6,24.3)<7)return'samba';if(rua&&D(68.5,5.5)<8&&R.min<18.5*60)return'bola';if(rua&&p.y>39)return'praia';if(S.id==='bar')return'bar';return'nada';}
 function tiraFoto(){const g=api.get();closePhone();draw3D();if(g.prog?.fotoW===Progress.semana(g)){say('','Já postei uma foto neste fim de semana. Agora vou aproveitar.',null,{name:'Câmera'});return;}
  const pt=LowPoly.cidadeTela(R.p.x,R.p.y,.9),W=cv.width,H=cv.height,w=Math.min(W,H*.62*1.6),h=w/1.6,x=Math.max(0,Math.min(W-w,pt[0]*W-w/2)),y=Math.max(0,Math.min(H-h,pt[1]*H-h/2)),k=document.createElement('canvas');k.width=264;k.height=165;const c2=k.getContext('2d');c2.imageSmoothingEnabled=true;c2.drawImage(cv,x,y,w,h,0,0,264,165);const src=k.toDataURL('image/webp',.72),m=motivoFoto();Amb.pop();
  dialog('','<img class="tw-foto" alt="" src="'+src+'">',[{t:'Postar no Nexus',fn:()=>{try{api.act({type:'life',prog:'foto:'+m+':'+src,patch:{}});}catch(e){toast(e.message);return;}advance(5);const f=api.get().prog.town?.foto?.fol||0;diary('📷','Postei uma foto no Nexus.');say('',f>30?'Essa pegou bem. +'+f+' seguidores.':f?'Postada. +'+f+' seguidores.':'Postada. Ninguém entendeu o que era para olhar.',null,{name:'Nexus'});}},{t:'Apagar'}],{name:'Câmera'});}
 function closePhone(){R.phone=false;document.getElementById('tw-phone-ui').hidden=true;hud();}
 const INVITES={duda:[{game:'volley',place:'street',label:'vôlei na praia',until:18*60},{game:'hang',place:'bar',label:'um suco no bar',from:18*60}],teo:[{game:'pool',place:'bar',label:'sinuca no bar',from:14*60},{game:'hang',place:'street',label:'pipoca na praça',from:14*60,until:21*60}],
  lia:[{game:'hang',place:'street',label:'pipoca na praça',until:20*60}],ze:[{game:'hang',place:'bar',label:'um café no bar',until:20*60}],ro:[{game:'hang',place:'bar',label:'uma prosa no balcão'}]};
 function invite(id){if(R.plan){say('','Já combinei '+R.plan.label+' com '+PEOPLE[R.plan.who].name+' às '+hhmm(R.plan.at)+'.',null,{name:'Celular'});return;}
  const slots=[];for(const o of INVITES[id]||[])for(const at of [Math.ceil((R.min+60)/30)*30,Math.ceil((R.min+120)/30)*30])if(at<=22*60&&(!o.from||at>=o.from)&&(!o.until||at<=o.until))slots.push({...o,at});
  if(!slots.length){say(id,'Hoje já não dá mais, foi mal! Me chama amanhã?',null,{mood:'triste'});advance(5);return;}
  menu(id,[...slots.slice(0,4).map(s=>({t:'📅 '+s.label[0].toUpperCase()+s.label.slice(1)+' às '+hhmm(s.at),fn:()=>{R.plan={who:id,...s};save();advance(5);Amb.pop();say(id,'Fechado! Te encontro '+(s.place==='bar'?'no bar':s.game==='volley'?'na praia':'na praça')+' às '+hhmm(s.at)+'.',null,{mood:'happy'});}})),{t:'Deixa pra outra hora'}],'Oi! O que você tá pensando?');}
 function keepPlan(n){const pl=R.plan;R.plan=null;const k=friend(n.id);save({friends:{[n.id]:k+2}});diary('⭐','Cumpri o combinado: '+pl.label+' com '+PEOPLE[n.id].name+'.');emote(n,'♥');Amb.heart();
  if(pl.game==='volley')volley(PEOPLE[n.id].name);else if(pl.game==='pool')pool(PEOPLE[n.id].name);else{advance(45);say(n.id,{duda:'Nossa, nem vi a hora passar. Valeu por ter vindo, viu? Semana que vem tem de novo?',teo:'Pipoca e praça. Programa de rico, só que barato. Valeu, parceiro!',lia:'Obrigada pelo convite! Faz tempo que eu não parava pra ver o movimento.',ze:'O café tava fraco, mas o papo foi bom. Na próxima eu pago.',ro:'Do lado de cá do balcão a conversa é outra, né? Volta sempre.'}[n.id]||'Valeu!',null,{mood:'happy'});}}
 function checkPlan(){if(!R.plan)return;if(R.min>R.plan.at+75){const pl=R.plan;R.plan=null;const k=friend(pl.who);save({friends:{[pl.who]:Math.max(0,k-1)},flags:{['stood_'+pl.who]:true}});diary('😕','Faltei ao combinado com '+PEOPLE[pl.who].name+'.');
   R.phoneBadge=true;hud();toast('📱 '+PEOPLE[pl.who].name+': "Te esperei... tudo bem, fica pra próxima."');}
  else if(!R.plan.warned&&R.min>=R.plan.at-30){R.plan.warned=true;toast('📅 Daqui a pouco: '+R.plan.label+' com '+PEOPLE[R.plan.who].name+' às '+hhmm(R.plan.at)+'.');}}
 function callMom(){const L=life(),F=L.flags||{};advance(10);
  if(F.momMissed){dialog('','Oi, meu bem. Domingo passado eu fiz lasanha e fiquei te esperando... Tudo bem, eu sei que a empresa toma tempo. Só me avisa da próxima vez, tá?',[{t:'Desculpa, mãe. Vou avisar.',fn:()=>save({flags:{momMissed:false,momHurt:(F.momHurt||0)+1}})}],{name:'Mãe',col:'#D6534F',k:MOM,mood:'triste'});return;}
  if(R.day==='sat'&&!F.momLunch&&!Zap.doDia(api.get(),6).length){dialog('','Oi, meu bem! Tá comendo direito? Amanhã vou fazer aquele almoço de domingo. Vem?',[{t:'Vou sim!',fn:()=>{save({flags:{momLunch:'yes'}});diary('📞','Combinei o almoço de domingo com a minha mãe.');toast('Almoço com a mãe marcado para domingo.');}},{t:'Esse domingo não vai dar.',fn:()=>{save({flags:{momLunch:'no'}});say('','Tudo bem, a gente remarca. Não esquece de descansar.',null,{name:'Mãe',col:'#D6534F',k:MOM});}},{t:'Ainda não sei.'}],{name:'Mãe',col:'#D6534F',k:MOM});return;}
  const lines=F.momLunch==='yes'?['Te espero amanhã, hein! Vou fazer lasanha.']:['Oi, meu bem! Só liguei pra ouvir sua voz. Se cuida.','Vi uma reportagem sobre empresas novas e lembrei de você. Tô orgulhosa, sabia?','Sua tia mandou beijo. Disse que viu seu produto na internet!'];
  dialog('',lines[Math.floor(Math.random()*lines.length)],[{t:'Beijo, mãe.',fn:()=>diary('📞','Liguei para a minha mãe.')}],{name:'Mãe',col:'#D6534F',k:MOM});}
 const MOM={shirt:'#E36C3E',hair:'#7E5536',skin:'#DFA77E',style:'bun',seed:20};

 /* ---------- dormir e diário ---------- */
 function sleep(workSunday){showDiary(()=>{if(R.day==='sat'&&!workSunday&&!Zap.usado(api.get(),6)){Passa.cartao({t:'Domingo',s:Ba.escreve(R.week,6),e:Ba.estacao(R.week)},acorda);return;}finish(workSunday?'work':'rest');});}
 function acorda(){if(!R)return;const workSunday=false;(()=>{if(workSunday){finish('work');return;}
   if(R.day==='sat'&&Zap.usado(api.get(),6)){finish('rest');return;}
   if(R.day==='sat'){R.day='sun';R.min=START;R.talked={};R.dayLog=[];R.daySales={units:0,cash:0};R.spentToday=0;R.lateWarned=false;go('home',{x:1,y:1});const L=life();
    if(L.flags?.momLunch==='yes'){R.min=15*60;save({flags:{momLunch:'done',momTalks:(L.flags.momTalks||0)+1}});diary('🍝','Almocei com a minha mãe.');
     dialog('','Domingo de lasanha. Depois do café, minha mãe tomou coragem para falar de um assunto que vinha adiando. A conversa foi longa e boa. No fim ela segurou a minha mão e disse que tem orgulho de mim, mas que sente a minha falta. (Voltei para casa às 15h.)',[{t:'Ok'}],{name:'Almoço com a mãe',col:'#D6534F',k:MOM,mood:'happy'});}
    else{const L6=Zap.doDia(api.get(),6);if(L6.length)menu('',[...L6.map(k=>({t:k.nome[0].toUpperCase()+k.nome.slice(1),fn:()=>{const e=Zap.cenaDe(k);try{api.act({type:'life',prog:'z:ir:'+k.k,patch:{}});}catch(x){toast(x.message);return;}dialog('',(e?.t||['Foi um bom domingo.']).join(' '),[{t:'Voltar para casa',fn:()=>finish('rest')}],{name:Zap.H.contatos[k.who].nome});}})),{t:'Ficar no bairro'}],'Hoje é domingo. Tem gente te esperando.');else toast('☀️ Bom dia! Domingo começou.');}}
   else finish('rest');})();R.fade=0;}
 function showDiary(next){R.diaryOpen=true;const el=document.getElementById('tw-diary'),log=R.dayLog,ds=R.daySales;el.hidden=false;
  const lines=log.length?log.map(l=>'<li><span>'+l.icon+'</span>'+esc(l.text)+'</li>').join(''):'<li><span>🌿</span>Não fiz quase nada hoje. Foi bom.</li>';
  const close=R.day==='sat'?['Que sábado bom.','Amanhã tem mais.','O pessoal do bairro já te chama pelo nome.'][log.length%3]:['Fim de semana cheio.','Segunda-feira, pode vir.','Recarregado para a semana.'][log.length%3];
  el.innerHTML='<div class="dy"><small>DIÁRIO</small><h3>'+(R.day==='sat'?'Sábado':'Domingo')+'</h3><ul>'+lines+'</ul>'+(ds.units?'<p class="dy-sales">📦 Enquanto isso, a loja online vendeu <b>'+ds.units+'</b> unidade'+(ds.units>1?'s':'')+' (+'+money(ds.cash)+').</p>':'')+(R.spentToday?'<p class="dy-spent">💸 Gastos do dia: '+money(R.spentToday)+'</p>':'')+'<p class="dy-end">'+close+'</p><button>Dormir 😴</button></div>';
  el.querySelector('button').onclick=()=>{el.hidden=true;R.diaryOpen=false;next();};}
 function finish(choice){const s0=api.get(),p=Hs.segunda(s0);if(p)try{hAct('pe:'+p.id);}catch(e){}Passa.cartao({t:'Segunda-feira',s:'Semana '+(R.week+1),p:p?.t,e:Ba.estacao(R.week+1)},()=>R&&finish0(choice));}
 function finish0(choice){const L=life(),flags={};if(L.flags?.momLunch==='yes'){flags.momLunch=null;flags.momMissed=true;}
  try{api.act({type:'life',patch:{flags},endWeekend:choice});}catch(e){toast(e.message);return;}close();}
 function poolTable(){const opts=[{t:'🎱 Jogar contra um frequentador',fn:()=>pool('Frequentador')},{t:'Agora não'}];const teo=R.scene.npcs.find(n=>n.id==='teo');if(teo&&present(teo))opts.unshift({t:'🎱 Jogar contra o Juca',fn:()=>pool('Juca')});menu('',opts,'A mesa está livre. O giz está no canto.',{name:'Mesa de sinuca'});}
 function clawStart(){const items=clawItems();if(!items.length){dialog('','A máquina está vazia: você já pegou tudo. Os prêmios novos chegam no próximo fim de semana.',[{t:'Ok'}],{name:'Garrinha',col:'#ff6b9a'});return;}
  claw();}

 /* ---------- clique no mundo ---------- */
 function near(x,y){return [[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]].map(([dx,dy])=>[Math.floor(x)+dx,Math.floor(y)+dy]).filter(([a,b])=>R.scene.free(a,b)).sort((a,b)=>Math.hypot(a[0]+.5-R.p.x,a[1]+.5-R.p.y)-Math.hypot(b[0]+.5-R.p.x,b[1]+.5-R.p.y))[0];}
 function onClick(e){if(busy())return;Amb.start();const h=pick(e);
  if(h?.npc){const n=h.npc;n.path=[];if(Math.hypot(n.x-R.p.x,n.y-R.p.y)<1.8){useNpc(n);return;}const cell=near(n.x,n.y);if(cell)walkTo(cell,()=>useNpc(n));return;}
  if(h?.cao){const d=h.cao;if(Math.hypot(d.x-R.p.x,d.y-R.p.y)<1.8){petCao();return;}const cell=near(d.x,d.y);if(cell)walkTo(cell,petCao);return;}
  if(h?.cat){const ct=h.cat;if(Math.hypot(ct.x-R.p.x,ct.y-R.p.y)<1.6){petCat();return;}const cell=near(ct.x,ct.y);if(cell)walkTo(cell,petCat);return;}
  if(h?.hot){const st=h.hot.stand;if(Math.hypot(st[0]+.5-R.p.x,st[1]+.5-R.p.y)<.6){h.hot.use();return;}walkTo(st,()=>h.hot.use());return;}
  const r3=T3()&&cv.getBoundingClientRect(),ch3=r3&&LowPoly.cidadeChao((e.clientX-r3.left)/r3.width,(e.clientY-r3.top)/r3.height);if(r3&&!ch3)return;const [mx,my]=r3?[0,0]:screenOf(e),[x,y]=r3?ch3:inv(mx,my),cx=Math.floor(x),cy=Math.floor(y);if(R.scene.free(cx,cy)){walkTo([cx,cy]);R.particles.push({kind:'ring',x:cx+.5,y:cy+.5,z:0,life:.6});}}

 /* ---------- laço do mundo ---------- */
 // andar com as setas ou WASD; ESPAÇO, ENTER ou E usa o que estiver do lado
 const PORTAS=new Set(['home','bar','gallery','padaria','sorvete','front','exit','bedroom']),AND={},TEC={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'u',ArrowDown:'d',KeyA:'l',KeyD:'r',KeyW:'u',KeyS:'d'},perto3=()=>!!R.perto3&&R.scene.id==='street'&&!!T3();
 function aoLado(){let m=null,d=1.7;for(const n of R.scene.npcs)if(present(n)){const e=Math.hypot(n.x-R.p.x,n.y-R.p.y)*(n.ev&&!feitaH(n.ev)?.5:1);if(e<d){d=e;m={npc:n};}}const ct=R.scene.cat;if(ct&&Math.hypot(ct.x-R.p.x,ct.y-R.p.y)<Math.min(d,1.3))m={cat:ct},d=1;const co=R.scene.cao;if(co&&!(co.amigo>0)&&Math.hypot(co.x-R.p.x,co.y-R.p.y)<Math.min(d,1.4))m={cao:co},d=1;for(const h of R.scene.hots){const e=Math.hypot(h.stand[0]+.5-R.p.x,h.stand[1]+.5-R.p.y);if(e<Math.min(d,1.2)){d=e;m={hot:h};}}return m;}
 addEventListener('keydown',e=>{if(!R||R.mini||e.ctrlKey||e.metaKey||/INPUT|TEXTAREA/.test(document.activeElement?.tagName||''))return;const k=TEC[e.code];
  if(R.dialog){const el=document.getElementById('tw-dialog'),bs=[...el.querySelectorAll('.tw-opts button:not([disabled])')],i=bs.findIndex(b=>b.classList.contains('sel')),usa=['Space','Enter','KeyE'].includes(e.code);if(!k&&!usa)return;e.preventDefault();e.stopPropagation();if(usa){if(e.repeat)return;if(R.pronto&&!R.pronto())R.pula();else(bs[i]||bs[0])?.click();}else if(bs.length>1){const n=(i+(k==='r'||k==='d'?1:-1)+bs.length)%bs.length;bs.forEach((b,j)=>b.classList.toggle('sel',j===n));}return;}
  if(k){e.preventDefault();e.stopPropagation();if(e.repeat)return;if(document.activeElement?.tagName==='BUTTON'&&!busy())document.activeElement.blur();AND[k]=true;return;}
  if(busy()||e.repeat)return;if(e.code==='KeyC'&&globalThis.CIDADE3P&&R.scene.id==='street'){R.perto3=!R.perto3;R.yaw={up:0,down:Math.PI,left:Math.PI/2,right:-Math.PI/2}[R.p._dir||'down'];return;}
  if(['Space','Enter','KeyE'].includes(e.code)){e.preventDefault();e.stopPropagation();const h=aoLado();if(!h){if(noPat())largaPat();return;}for(const q in AND)AND[q]=false;if(noPat())largaPat();if(h.npc)useNpc(h.npc);else if(h.cat)petCat();else if(h.cao)petCao();else h.hot.use();}},true);
 addEventListener('keyup',e=>{const k=TEC[e.code];if(k)AND[k]=false;},true);addEventListener('blur',()=>{for(const q in AND)AND[q]=false;});
 function passeia(S,n,dt){if(n.mate&&present(n)&&!n.path.length&&(n.wait-=dt)<=0){n.volta=((n.volta??0)+1)%4;const a=[[33,43],[60,43],[48,45],[20,43]][n.volta];n.path=route(S,n,a)||[];n.wait=2;if(!n.path.length)return;}if(n.fut||n.danca)return;if(n.placa)return;if(n.parado){n.walking=false;return;}if(!present(n)){n.path=[];return;}
  if(n.path.length){const q=n.path[0],dx=q.x-n.x,dy=q.y-n.y,d=Math.hypot(dx,dy),st=n.vel*dt;if(Math.abs(dx-dy)>.01)n.face=dx-dy>0?1:-1;if(Math.hypot(R.p.x-n.x,R.p.y-n.y)<.55&&(R.p.x-n.x)*dx+(R.p.y-n.y)*dy>0){n.walking=false;if((n.preso=(n.preso||0)+dt)>1){n.path=[];n.preso=0;}return;}if(d<=st){n.x=q.x;n.y=q.y;n.path.shift();}else{n.x+=dx/d*st;n.y+=dy/d*st;}n.walking=true;return;}
  n.walking=false;n.wait-=dt;if(n.wait>0||R.rotaT>0)return;R.rotaT=.12;n.wait=.6+Math.random()*5*(Math.random()<.35?1:.2);
  for(let i=0;i<4;i++){const q=S.calc[Math.floor(Math.random()*S.calc.length)],d=Math.hypot(q[0]-n.x,q[1]-n.y);if(d<6||d>22)continue;const r=route(S,n,q);if(r&&r.length<44)n.path=r;break;}}
 function cachorro(S,dt){const d=S.cao,p=R.p,D=Math.hypot(d.x-p.x,d.y-p.y),segue=d.amigo>0;if(segue)d.amigo-=dt;d.t+=dt;
  let q=null;if(segue){if(D>1.5){if((d.rt=(d.rt||0)-dt)<=0){d.rt=.5;d.path=route(S,d,[Math.floor(p.x),Math.floor(p.y)])||[];d.path.pop();}q=d.path[0];}else d.path=[];}else if(d.path.length)q=d.path[0];else if((d.wait-=dt)<=0){d.wait=2+Math.random()*5;const x=Math.floor(d.x+(Math.random()-.5)*14),y=Math.floor(d.y+(Math.random()-.5)*8);if(S.free(x,y)&&!S.pista.has(x+','+y))d.path=(route(S,{x:d.x,y:d.y,rua:true},[x,y])||[]).slice(0,16);}
  if(q){const dx=q.x-d.x,dy=q.y-d.y,n=Math.hypot(dx,dy),st=(segue?3.6:1.7)*dt;if(n<=st){d.x=q.x;d.y=q.y;d.path.shift();}else{d.x+=dx/n*st;d.y+=dy/n*st;}if(n>.02){const a=Math.atan2(-dx,-dy);d.a+=Math.atan2(Math.sin(a-d.a),Math.cos(a-d.a))*Math.min(1,dt*10);}d.v=1;}else d.v=0;}
 function petCao(){const d=S0().cao;d.amigo=60;Amb.latido();R.particles.push(...[0,1,2].map(i=>({kind:'heart',x:d.x,y:d.y,z:.6,vz:.6+i*.15,life:1.6,dx:(i-1)*.15})));advance(2);if(!R.seen.cao){R.seen.cao=1;const n=(life().flags?.caramelo||0)+1;save({flags:{caramelo:n}});diary('🐕',n===2?'O Caramelo aprendeu o caminho do meu escritório.':'Fiz carinho no Caramelo, o cachorro da praça.');}}
 const S0=()=>R.scene;
 // de vez em quando alguém perto de você comenta alguma coisa
 function burburinho(S,dt){R.rotaT=(R.rotaT||0)-dt;R.ruaT=(R.ruaT??5)-dt;if(R.ruaT>0||busy())return;R.ruaT=6+Math.random()*6;const l=S.npcs.filter(n=>n.rua&&present(n)&&!(n.falaT>0)&&Math.hypot(n.x-R.p.x,n.y-R.p.y)<7);if(l.length)falaRua(l[Math.floor(Math.random()*l.length)]);}
 function update(dt){const S=R.scene;histPasso(S,dt);if(!R||R.scene!==S)return;if(S.calc)burburinho(S,dt);if(S.cao)cachorro(S,dt);R.light=light(R.min);
  if(!busy()){const before=R.min;R.min+=dt/0.6;storeTick(R.min-before);checkPlan();
   if(R.min>=LIMIT){R.min=LIMIT;if(S.id!=='home'){go('home',{x:8,y:1});diary('🌙','Voltei tarde para casa.');say('','Ficou tarde. Voltei para casa. (Para dormir, use a porta do quarto.)');}else if(!R.lateWarned){R.lateWarned=true;toast('🌙 Já é tarde. Vá dormir pela porta do quarto.');}}}
  if(R.coffee>0)R.coffee-=dt*8;
  if(noPat()&&(busy()||S.id!=='street'))largaPat();const p=R.p,kx=(AND.r?1:0)-(AND.l?1:0),ky=(AND.d?1:0)-(AND.u?1:0),livre=!busy();R.yaw??=Math.PI;if(livre&&(kx||ky)){p.path.length=0;R.pending=null;let vx=kx,vy=ky;
   if(perto3()){R.yaw-=kx*2.4*dt;const f=ky<0?1:ky>0?-.6:0;vx=-Math.sin(R.yaw)*f;vy=-Math.cos(R.yaw)*f;}else{const n=Math.hypot(kx,ky);vx/=n;vy/=n;}
   const s=passo(p,S,dt)*dt,x=p.x+vx*s,y=p.y+vy*s;if(vx&&S.free(Math.floor(x+Math.sign(vx)*.25),Math.floor(p.y)))p.x=x;if(vy&&S.free(Math.floor(p.x),Math.floor(y+Math.sign(vy)*.25)))p.y=y;p.walk=!!(vx||vy);if(p.walk&&!noPat()&&(R.stepT=(R.stepT||0)+dt)>.3){R.stepT=0;Amb.step();}R.hover=R.aqui=aoLado();
   // encostou na porta empurrando para dentro dela: entra
   const fx=p.x+Math.sign(vx)*.6*(Math.abs(vx)>.3),fy=p.y+Math.sign(vy)*.6*(Math.abs(vy)>.3),pt=S.hots.find(h=>PORTAS.has(h.id)&&!(h.id==='home'&&S.id!=='street')&&fx>h.x-.5&&fx<h.x+h.w+.3&&fy>h.y-.5&&fy<h.y+h.d&&Math.hypot(h.stand[0]+.5-p.x,h.stand[1]+.5-p.y)<1.1);if(pt){for(const q in AND)AND[q]=false;p.walk=false;pt.use();return;}}
  else if(p.path.length){R.aqui=null;const t=p.path[0],dx=t.x-p.x,dy=t.y-p.y,d=Math.hypot(dx,dy),step=passo(p,S,dt)*dt;if(Math.abs(dx-dy)>.01)p.face=(dx-dy)>0?1:-1;
   R.stepT=(R.stepT||0)+dt;if(R.stepT>.3){R.stepT=0;Amb.step();}
   if(d<=step){p.x=t.x;p.y=t.y;p.path.shift();if(!p.path.length&&R.pending){const f=R.pending;R.pending=null;f();}}else{p.x+=dx/d*step;p.y+=dy/d*step;}p.walk=true;if(perto3()&&d>.05){let g=Math.atan2(-dx,-dy)-R.yaw;g=Math.atan2(Math.sin(g),Math.cos(g));R.yaw+=g*Math.min(1,dt*5);}}else p.walk=false;
  if(S.fut){joga(S,dt);toca(S,dt);rondaPlaca(S,dt);fogos(dt);}pescaria(dt);
  for(const n of S.npcs){n.t+=dt;if(n.emoteT>0)n.emoteT-=dt;if(n.falaT>0)n.falaT-=dt;if(n.hq)continue;if(n.rua){passeia(S,n,dt);continue;}if(!n.wander||!present(n))continue;if(n.path.length){const t=n.path[0],dx=t.x-n.x,dy=t.y-n.y,d=Math.hypot(dx,dy),step=1.5*dt;if(Math.abs(dx-dy)>.01)n.face=(dx-dy)>0?1:-1;if(d<=step){n.x=t.x;n.y=t.y;n.path.shift();}else{n.x+=dx/d*step;n.y+=dy/d*step;}n.walking=true;}
   else{n.walking=false;n.wait-=dt;if(n.wait<=0){n.wait=2+Math.random()*4;const tx=Math.floor(n.hx+(Math.random()-.5)*10),ty=Math.floor(n.hy+(Math.random()-.5)*8);const r=S.free(tx,ty)&&route(S,n,[tx,ty]);if(r&&r.length<14)n.path=r;}}}
  // gato: dorme, acorda, passeia e volta para a caminha
  const ct=S.cat;if(ct){ct.t+=dt;if(ct.state==='happy'&&ct.t>2.5){ct.state='sit';ct.t=0;}
   if(ct.state==='sleep'&&ct.t>14+Math.random()*8){ct.state='walk';ct.t=0;const opts=[[2.5,2.5],[4.5,2.8],[6.5,5.5],[7.5,4.5],[3,6.5]];const o=opts[Math.floor(Math.random()*opts.length)];ct.tx=o[0];ct.ty=o[1];}
   if(ct.state==='walk'){const dx=ct.tx-ct.x,dy=ct.ty-ct.y,d=Math.hypot(dx,dy);if(Math.abs(dx-dy)>.01)ct.face=(dx-dy)>0?1:-1;if(d<.05){ct.state=Math.abs(ct.x-7.5)<.1&&Math.abs(ct.y-4.5)<.1?'sleep':'sit';ct.t=0;}else{ct.x+=dx/d*Math.min(d,1.1*dt);ct.y+=dy/d*Math.min(d,1.1*dt);}}
   if(ct.state==='sit'&&ct.t>9){ct.state='walk';ct.tx=7.5;ct.ty=4.5;ct.t=0;}}
  // pombos que levantam voo quando você chega perto
  if(S.pigeons)for(const pg of S.pigeons){if(pg.fly>0){pg.fly-=dt;pg.x+=pg.vx*dt;pg.y+=pg.vy*dt;pg.z=(pg.z||0)+dt*2.2;if(pg.fly<=0){pg.x=pg.hx;pg.y=pg.hy;pg.z=0;pg.back=6+Math.random()*6;}}
   else if(pg.back>0)pg.back-=dt;else{pg.peck+=dt;if(Math.hypot(pg.x-p.x,pg.y-p.y)<1.6){pg.fly=2.2;const a=Math.random()*Math.PI*2;pg.vx=Math.cos(a)*3;pg.vy=Math.sin(a)*3;Amb.pop();}}}
  if(S.cars)for(const car of S.cars){const na=(x,y)=>Math.abs(y-car.y-.1)<.75&&(x-car.x)*car.dir>.2&&(x-car.x)*car.dir<2.3,pare=na(p.x,p.y)||S.npcs.some(n=>n.x&&present(n)&&na(n.x,n.y))||S.cars.some(o=>o!==car&&o.dir===car.dir&&Math.abs(o.y-car.y)<.5&&(o.x-car.x)*car.dir>0&&(o.x-car.x)*car.dir<3);car.v=(car.v??2.6)+((pare?0:car.vm||2.6)-(car.v??2.6))*Math.min(1,dt*(pare?9:2));if(pare&&na(p.x,p.y)&&!((car.buz||0)>R.t)){car.buz=R.t+5;Amb.buzina();}car.x+=car.dir*dt*car.v;if(car.x>S.w+4)car.x=-4-Math.random()*20;if(car.x<-4-20)car.x=S.w+4+Math.random()*20;}
  // partículas: folhas, notas, corações, vapor e anéis de clique
  if(!S.indoor&&Math.random()<dt*.9&&R.light.night<.6){const tr=S.items.length;R.particles.push({kind:'leaf',x:(S.leaf?S.leaf[0]:8)+Math.random()*(S.leaf?S.leaf[2]:12),y:(S.leaf?S.leaf[1]:8)+Math.random()*(S.leaf?S.leaf[3]:10),z:2.2,vz:-.35,life:6,dx:.25,rot:Math.random()*6,col:['#A5E6B5','#F4AB2D','#48B875'][Math.floor(Math.random()*3)]});}
  if(S.id==='bar'&&Math.random()<dt*1.4)R.particles.push({kind:'note',x:10.5,y:1,z:1.8,vz:.5,life:2,dx:(Math.random()-.5)*.3});
  for(const q of R.particles){q.life-=dt;q.z+=(q.vz||0)*dt;q.x+=(q.dx||0)*dt;if(q.kind==='leaf')q.rot+=dt*2;}R.particles=R.particles.filter(q=>q.life>0&&q.z>-.1);
  Amb.tick(dt,R.light.night);R.fade=Math.max(0,R.fade-dt*3);R.hudT=(R.hudT||0)+dt;if(R.hudT>.5){R.hudT=0;hud();}}

 /* ---------- gente em pixel art (16×24, 4 direções, 3 quadros de passo) ---------- */
 function paintChar(x2,k,dir,f){const P2=(x,y,w,h,col)=>F(x+1,y+1,w,h,col,x2);
  const skin=k.skin||'#E8B991',skD=dk(skin,.2),hair=k.hair||'#4B3020',hairL=lit(hair,.25),shirt=k.shirt||'#8A6AA5',shD=dk(shirt,.2),pants=k.pants||'#252D49',shoes=k.shoes||'#252D49',st=k.style||'short',eye='#4B3020',blush=mix(skin,'#EE8B5F',.4);
  if(dir!=='left'){const L2=f===1?1:0,R3=f===2?1:0,up=dir==='up';
   P2(5,17,7,2,pants);P2(5,18,3,4-L2,pants);P2(9,18,3,4-R3,pants);P2(5,22-L2,3,2,shoes);P2(9,22-R3,3,2,shoes);P2(5,23-L2,3,1,dk(shoes,.3));P2(9,23-R3,3,1,dk(shoes,.3));
   const a=f===1?1:f===2?-1:0;
   P2(2,11+(a>0?1:0),2,5,up?shD:shirt);P2(2,16+(a>0?1:0),2,2,skin);P2(13,11+(a<0?1:0),2,5,shD);P2(13,16+(a<0?1:0),2,2,skin);
   P2(4,11,9,7,shirt);P2(11,11,2,7,shD);P2(4,17,9,1,shD);
   if(k.trim&&!up)P2(8,11,1,7,k.trim);
   if(k.hood){if(up)P2(5,9,7,3,dk(shirt,.12));else{P2(4,10,2,2,dk(shirt,.12));P2(11,10,2,2,dk(shirt,.12));}}
   if(k.apron&&!up){P2(5,13,7,5,k.apron);P2(5,13,7,1,lit(k.apron,.2));P2(6,11,1,2,k.apron);P2(10,11,1,2,k.apron);}
   if(!up)P2(7,10,3,1,skD);
   P2(5,2,7,1,skin);P2(4,3,9,7,skin);P2(5,10,7,1,skD);if(st!=='long'){P2(3,6,1,2,skin);P2(13,6,1,2,skin);}
   if(!up){P2(6,6,1,2,eye);P2(10,6,1,2,eye);P2(5,8,1,1,blush);P2(11,8,1,1,blush);P2(8,9,1,1,dk(skin,.45));}
   if(st==='short'){P2(5,1,7,1,hair);P2(4,2,9,up?7:3,hair);P2(3,3,1,up?4:3,hair);P2(13,3,1,up?4:3,hair);if(!up){P2(4,5,2,1,hair);P2(10,5,2,1,hair);}P2(6,2,3,1,hairL);}
   else if(st==='bun'){P2(7,-1,3,1,hair);P2(6,0,5,1,hair);P2(5,1,7,1,hair);P2(4,2,9,up?7:3,hair);P2(3,3,1,3,hair);P2(13,3,1,3,hair);if(!up)P2(4,5,1,1,hair);P2(7,0,2,1,hairL);if(up)P2(6,3,5,3,dk(hair,.15));}
   else if(st==='cap'){const cap=k.cap||'#E36C3E';P2(3,4,1,3,hair);P2(13,4,1,3,hair);if(up)P2(4,5,9,4,hair);P2(5,1,7,1,cap);P2(4,2,9,3,cap);P2(6,2,3,1,lit(cap,.3));if(!up)P2(4,5,9,1,dk(cap,.3));else P2(6,5,5,1,dk(cap,.3));}
   else if(st==='curly'){P2(5,0,2,1,hair);P2(8,0,2,1,hair);P2(11,1,1,1,hair);P2(4,1,9,1,hair);P2(3,2,11,up?7:3,hair);if(!up){P2(3,5,1,3,hair);P2(13,5,1,3,hair);P2(4,5,1,1,hair);P2(12,5,1,1,hair);}P2(5,1,1,1,hairL);P2(9,2,1,1,hairL);P2(6,3,1,1,hairL);}
   else if(st==='long'){P2(5,1,7,1,hair);P2(4,2,9,up?9:3,hair);P2(3,3,2,10,hair);P2(12,3,2,10,hair);if(!up)P2(5,5,2,1,hair);P2(6,2,3,1,hairL);}
   else{P2(3,5,1,3,hair);P2(13,5,1,3,hair);P2(6,3,3,1,lit(skin,.35));if(up)P2(4,6,9,2,hair);}
   return;}
  if(f===0){P2(6,17,5,5,pants);P2(5,22,6,2,shoes);}
  else{const fw=f===1;P2(6,17,5,2,pants);P2(fw?4:8,18,3,4,pants);P2(fw?8:5,18,3,3,dk(pants,.15));P2(fw?3:8,22,4,2,shoes);P2(fw?8:4,21,4,2,dk(shoes,.2));}
  P2(5,11,7,7,shirt);P2(10,11,2,7,shD);P2(5,17,7,1,shD);if(k.apron)P2(5,13,2,5,k.apron);if(k.hood)P2(9,9,3,3,dk(shirt,.12));
  const sw=f===1?-1:f===2?1:0;P2(7+sw,12,2,5,shD);P2(7+sw,17,2,2,skin);
  P2(5,2,7,1,skin);P2(4,3,8,7,skin);P2(5,10,6,1,skD);P2(3,7,1,1,skin);P2(5,6,1,2,eye);P2(5,8,1,1,blush);P2(4,9,1,1,dk(skin,.45));if(st!=='long')P2(9,6,1,2,skD);
  if(st==='short'){P2(5,1,7,1,hair);P2(4,2,8,3,hair);P2(9,2,3,7,hair);P2(12,3,1,4,hair);P2(4,5,1,1,hair);P2(6,2,3,1,hairL);}
  else if(st==='bun'){P2(10,-1,3,2,hair);P2(5,1,7,1,hair);P2(4,2,8,3,hair);P2(9,2,3,7,hair);P2(12,3,1,3,hair);P2(10,-1,1,1,hairL);}
  else if(st==='cap'){const cap=k.cap||'#E36C3E';P2(9,4,3,5,hair);P2(5,1,7,1,cap);P2(4,2,8,3,cap);P2(1,4,5,1,dk(cap,.3));P2(6,2,2,1,lit(cap,.3));}
  else if(st==='curly'){P2(5,0,2,1,hair);P2(8,0,3,1,hair);P2(4,1,9,1,hair);P2(3,2,10,3,hair);P2(9,5,4,4,hair);P2(4,5,1,1,hair);P2(6,2,1,1,hairL);P2(10,3,1,1,hairL);}
  else if(st==='long'){P2(5,1,7,1,hair);P2(4,2,8,3,hair);P2(9,2,4,11,hair);P2(4,5,1,1,hair);P2(6,2,3,1,hairL);}
  else{P2(10,5,2,3,hair);P2(6,3,2,1,lit(skin,.35));}}
 function charSprite(k,dir,f){const key='ch'+[k.shirt,k.trim,k.hood,k.hair,k.skin,k.pants,k.style,k.cap,k.apron].join('|')+dir+f;if(MEMO[key])return MEMO[key];
  if(dir==='right'){const src=charSprite(k,'left',f),[c2,x2]=mkc(src.width,src.height);x2.translate(src.width,0);x2.scale(-1,1);x2.drawImage(src,0,0);return (MEMO[key]=c2);}
  const [c2,x2]=mkc(18,26);paintChar(x2,k,dir,f);outl(c2,null);return (MEMO[key]=c2);}
 function drawPerson(k,x,y,dir,f,sit){const [sx,sy]=P(x,y);O(sx,sy-1,6,2,'rgba(32,22,44,.3)');g.drawImage(charSprite(k,dir,f),Math.round(sx)-9,Math.round(sy)-25+(sit?3:0));}
 // direção a partir do último movimento; parado, olha para você quando está perto
 function facing(e,x,y,idle){const dx=x-(e._lx??x),dy=y-(e._ly??y);e._lx=x;e._ly=y;
  if(Math.abs(dx)+Math.abs(dy)>.0005)e._dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');
  else if(idle){const px=R.p.x-x,py=R.p.y-y;if(Math.hypot(px,py)<1.9)e._dir=Math.abs(px)>Math.abs(py)?(px>0?'right':'left'):(py>0?'down':'up');}
  return e._dir||'down';}

 /* ---------- gato, pombos e carros ---------- */
 function catSprite(state,f){const key='cat'+state+f;if(MEMO[key])return MEMO[key];const [c2,x2]=mkc(20,18),Og='#F4AB2D',D='#B58A61',Wt='#FFF5DF',R2=(a,b,w,h,col)=>F(a,b,w,h,col,x2);
  if(state==='sleep'){O(11,12-f,7,3+f,Og,x2);R2(3,13,14,2,Og);R2(4,14,10,1,lit(Og,.2));for(const x of [9,12,15])R2(x,9-f,1,3,D);O(5,11,3,3,Og,x2);R2(3,7,1,2,Og);R2(4,8,1,1,Og);R2(6,7,1,2,Og);R2(5,8,1,1,Og);R2(3,11,2,1,'#4B3020');R2(4,13,3,1,Wt);}
  else{O(10,12,5,4,Og,x2);O(8,12,2,3,Wt,x2);R2(13,8-f,2,5,Og);R2(14,6-f,2,3,Og);O(8,6,4,4,Og,x2);R2(4,1,2,3,Og);R2(10,1,2,3,Og);R2(5,2,1,1,'#EEB2B9');R2(10,2,1,1,'#EEB2B9');
   R2(6,5,1,2,'#4B3020');R2(10,5,1,2,'#4B3020');R2(8,7,1,1,'#E36C3E');R2(6,15,2,2,Wt);R2(9,15,2,2,Wt);for(const x of [11,13])R2(x,10,1,3,D);}
  outl(c2,null);return (MEMO[key]=c2);}
 function drawCat(ct){const [sx,sy]=P(ct.x,ct.y),sleep=ct.state==='sleep',f=sleep?Math.floor(R.t*1.1)%2:(ct.state==='walk'?Math.floor(R.t*6)%2:Math.floor(R.t*2)%2),img=catSprite(sleep?'sleep':'awake',f);
  O(sx,sy,8,2,'rgba(32,22,44,.25)');const flip=ct.state==='walk'&&ct.tx<ct.x;g.save();g.translate(Math.round(sx),Math.round(sy)-16);if(flip){g.scale(-1,1);}g.drawImage(img,-10,0);g.restore();
  if(sleep){R.labels.push({emoji:'💤',x:sx+6,y:sy-20-((R.t*8)%10),size:10,a:.75});}}
 function drawPigeon(pg){if(pg.back>0&&!pg.fly)return;const [sx0,sy0]=P(pg.x,pg.y,pg.z||0),sx=Math.round(sx0),sy=Math.round(sy0),peck=pg.fly>0?0:(Math.floor(pg.peck*3)%4===0?1:0);
  if(!pg.fly)F(sx-3,Math.round(P(pg.x,pg.y)[1]),6,1,'rgba(30,20,40,.3)');
  F(sx-3,sy-4,6,3,'#929C9D');F(sx-2,sy-5,4,1,'#B4BBBB');F(sx+2,sy-4,2,1,'#828C8E');F(sx-4,sy-6+peck,2,2,'#717C7F');F(sx-5,sy-5+peck,1,1,'#F4AB2D');F(sx-3,sy-3+peck,1,1,'#88A51B');
  if(pg.fly>0){const w=Math.floor(R.t*16)%2;F(sx-2,sy-7-w*2,5,2,'#B4BBBB');}else{F(sx-1,sy-1,1,1,'#e08a5a');F(sx+1,sy-1,1,1,'#e08a5a');}}
 function drawCar(car){const [sx0,sy0]=P(car.x,car.y),sx=Math.round(sx0),sy=Math.round(sy0)+4,c2=car.col,d=car.dir;
  F(sx-15,sy-1,30,3,'rgba(30,20,40,.3)');for(const wx of [-10,7]){F(sx+wx,sy-4,5,5,'#151B30');F(sx+wx+1,sy-3,3,3,'#717C7F');}
  F(sx-15,sy-12,30,9,c2);F(sx-15,sy-12,30,1,lit(c2,.3));F(sx-15,sy-5,30,2,dk(c2,.25));
  F(sx-8,sy-19,17,7,dk(c2,.08));F(sx-7,sy-21,15,3,lit(c2,.2));F(sx-6,sy-17,6,4,'#F3E3BD');F(sx+1,sy-17,6,4,'#F3E3BD');F(sx-6,sy-17,2,1,'#FFF5DF');
  const fx=d>0?sx+13:sx-15,bx=d>0?sx-15:sx+13;F(fx,sy-10,2,3,R.light.night>.4?'#FFF5DF':'#FFF5DF');F(bx,sy-10,2,3,'#D6534F');}

 /* ---------- quadro ---------- */
 function screenOf(e){const r=cv.getBoundingClientRect(),k=R.view;return [(e.clientX-r.left)/k.s-k.ox,(e.clientY-r.top)/k.s-k.oy];}
 function pick(e){if(busy())return null;if(T3())return pick3(e);const [mx,my]=screenOf(e);
  for(const n of R.scene.npcs){if(!present(n))continue;const [sx,sy]=P(n.x,n.y);if(Math.abs(mx-sx)<9&&my>sy-27&&my<sy+3)return {npc:n};}
  const cat=R.scene.cat;if(cat){const [sx,sy]=P(cat.x,cat.y);if(Math.abs(mx-sx)<11&&my>sy-16&&my<sy+3)return {cat};}
  let best=null;for(const h of R.scene.hots){let x0=h.x*TT,x1=(h.x+h.w)*TT;if(x1-x0<12){x0-=6;x1+=6;}const y0=h.y*TT-h.h*ZH-2,y1=(h.y+h.d)*TT+2;
   if(mx>=x0-2&&mx<=x1+2&&my>=y0&&my<=y1){const d=h.y+h.d;if(!best||d>best.d)best={hot:h,d};}}
  return best;}
 /* 1.80 · sombras do sol na rua: cada obstáculo (prédio, árvore, banco, carro, poste) é varrido na direção do sol
    (0° nasce na esquerda, -90° no alto, -180° se põe na direita), com comprimento pela altura dele e pela altura do sol.
    Tudo vai num buffer opaco e entra no chão de uma vez, então sombras que se cruzam não escurecem em dobro. */
 let SHB=null;
 function sunShadows(S,cx,cy,lw,lh){const sun=window.LightingSystem&&LightingSystem.Sun?LightingSystem.Sun.at(R.min/60,6,19.2):null;
  for(const s of S.shades||[]){if(s[0]+s[2]<cx||s[0]-s[2]>cx+lw||s[1]+s[3]<cy||s[1]-s[3]>cy+lh)continue;O(s[0]-cx,s[1]-cy,Math.round(s[2]*.8),s[3],'rgba(21,27,48,'+(s[4]*.55)+')');}
  if(!sun)return;
  if(!SHB||SHB[0].width!==lw||SHB[0].height!==lh)SHB=mkc(lw,lh);const [k,x]=SHB;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,lw,lh);x.fillStyle='#000';
  const vx=sun.dx*sun.len*TT,vy=sun.dy*sun.len*TT,poly=pts=>{const h=LightingSystem.Sun.hull(pts);x.beginPath();h.forEach((p,i)=>i?x.lineTo(p[0]-cx,p[1]-cy):x.moveTo(p[0]-cx,p[1]-cy));x.closePath();x.fill();};
  for(const o of S.occ||[]){const ht=Math.min(o.ht,12),sx=vx*ht,sy=vy*ht,bb=o.r?[o.cx-o.r-(o.can||0),o.cy-o.r-(o.can||0),o.cx+o.r+(o.can||0),o.cy+o.r+(o.can||0)]:[o.x,o.y,o.x+o.w,o.y+o.d];
   if(Math.max(bb[2],bb[2]+sx)<cx||Math.min(bb[0],bb[0]+sx)>cx+lw||Math.max(bb[3],bb[3]+sy)<cy||Math.min(bb[1],bb[1]+sy)>cy+lh)continue;
   if(o.can){const bx=o.cx,by=o.cy;poly([[bx-1.5,by],[bx+1.5,by],[bx+sx*.55-1.5,by+sy*.55],[bx+sx*.55+1.5,by+sy*.55]]);
    x.beginPath();x.ellipse(Math.round(bx+sx*.72-cx),Math.round(by+sy*.72-cy),o.can,Math.round(o.can*.75),0,0,Math.PI*2);x.fill();continue;}
   const base=o.r?Array.from({length:8},(_,i)=>[o.cx+Math.cos(i*Math.PI/4)*o.r,o.cy+Math.sin(i*Math.PI/4)*o.r]):[[o.x,o.y],[o.x+o.w,o.y],[o.x+o.w,o.y+o.d],[o.x,o.y+o.d]];
   poly(base.concat(base.map(([a,b])=>[a+sx,b+sy])));}
  for(const [px,py,ht] of S.poles||[]){const sx=vx*ht,sy=vy*ht;if(Math.max(px,px+sx)<cx||Math.min(px,px+sx)>cx+lw||Math.max(py,py+sy)<cy||py>cy+lh)continue;poly([[px-1,py],[px+1,py],[px+sx+1,py+sy],[px+sx-1,py+sy]]);x.fillRect(Math.round(px+sx-cx-2),Math.round(py+sy-cy-2),4,3);}
  g.save();g.globalAlpha=.24*sun.str;g.drawImage(k,0,0);g.restore();}
 // faixa de sol nas janelas internas (casa), no mesmo ângulo do sol; cache por ângulo e câmera
 let SUNB=null,SUNK='';
 function lightPass(S,L,lw,lh,cx,cy){
  // noite: interior com luz acesa escurece menos; bar é sempre quente
  const sun=S.indoor&&S.windows&&window.LightingSystem&&LightingSystem.Sun?LightingSystem.Sun.at(R.min/60,6,19.2):null;
  let n=S.warm?.25+L.night*.25:L.night*(S.indoor?.6:1),wm=S.warm?.6:(S.indoor?0:Math.min(1,L.tint[3]/.14)*(1-L.night));
  let mask=null;const on=[];for(const lp of S.lamps||[]){if(lp.win&&(!lp.k||L.night<.35))continue;if(!lp.indoor&&!lp.win&&L.night<.25)continue;const [x,y]=P(lp.x,lp.y,lp.win?0:Math.min(lp.z,.4)),r=Math.round(lp.r*(lp.win?1:.62));if(x-cx<-r||y-cy<-r||x-cx>lw+r||y-cy>lh+r)continue;on.push([Math.round(x-cx),Math.round(y-cy),r]);}
  if(on.length&&(n>0||S.indoor)){mask=new Uint8Array(lw*lh);for(const [x,y,r] of on)LUZ.ring(mask,lw,lh,x,y,r,Math.round(r*.7),false);}
  if(sun){n=Math.max(n,.25*Math.min(1,sun.str*2));const key=[S.id,Math.round(sun.deg),Math.round(sun.str*10),lw,lh,cx,cy].join('|');
   if(SUNK!==key){SUNK=key;SUNB=new Float32Array(lw*lh);for(const [a,b] of S.windows)LightingSystem.Sun.shaft(SUNB,lw,lh,{a:a*TT-cx,b:b*TT-cx,zb:12,zt:34,floorY:-cy},sun,{x0:-cx,x1:S.w*TT-cx,y0:-cy,y1:S.h*TT-cy});}
   const lv=2+Math.round(sun.warm);mask=mask||new Uint8Array(lw*lh);for(let p=0;p<SUNB.length;p++)if(SUNB[p]>.3&&(mask[p]&3)<lv)mask[p]=lv;}
  LUZ.pass(g,lw,lh,n,wm,mask);}
 /* 2.04 · quadro low poly: o desenho vem de lowpoly.js e os textos ficam nítidos por cima */
 const T3=()=>globalThis.LowPoly&&LowPoly.cidade;
 function balao(x,y,texto,a=1,pensa=0){c.save();c.globalAlpha=a;c.font='700 12px '+FONT;const L=[];let q='';for(const p of texto.split(' ')){const t=q?q+' '+p:p;if(q&&c.measureText(t).width>170){L.push(q);q=p;}else q=t;}L.push(q);const w=Math.round(Math.max(...L.map(l=>c.measureText(l).width)))+20,h=L.length*16+12,l=Math.round(x-w/2),t=Math.round(y-h-8),f=(X,Y,W,H,k)=>{c.fillStyle=k;c.fillRect(X,Y,W,H);};
  f(l+4,t+4,w,h,'rgba(21,27,48,.28)');const cb=pensa?'#dfe6f4':'#fffaf0';f(l+2,t,w-4,h,cb);f(l,t+2,w,h-4,cb);if(pensa){f(Math.round(x)-5,t+h+3,8,5,cb);f(Math.round(x)-1,t+h+11,4,3,cb);}else for(let i=0;i<4;i++)f(Math.round(x)-6+i*1.5,t+h+i*2,12-i*3,2,cb);c.fillStyle='#252d49';c.textAlign='center';c.textBaseline='middle';L.forEach((s,i)=>c.fillText(s,Math.round(x),t+15+i*16));c.restore();c.textAlign='left';c.textBaseline='alphabetic';}
 const EMO3={'♥':'encantado','♪':'feliz','☁':'triste'},emo3=n=>n.emoteT>0?EMO3[n.emote]:R.plan&&R.plan.who===n.id&&R.plan.place===R.scene.id&&R.min>R.plan.at+30?'triste':undefined;
 function draw3D(){const molha=R.scene.id==='street'?chuva():0;if(R.scene.id==='street')Amb.chuva(molha,Math.max(0,Math.min(1,(R.p.y-36)/8))*(.45+.55*Math.max(0,Math.sin(R.t*.85+R.p.x*.07))));const S=R.scene,L=lightRaw(R.min),dpr=window.devicePixelRatio||1,q=Math.min(1.5,dpr),W=cv.clientWidth,H=cv.clientHeight,w=Math.round(W*q),h=Math.round(H*q);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}const real=cv.getContext('2d');R.labels=[];
  const tl=(x,y,z)=>{const p=LowPoly.cidadeTela(x,y,z);return [p[0]*W,p[1]*H];},alto=S.indoor?2.15:1.65,gente=S.npcs.filter(present);
  let bola=null;if(S.id==='street'&&R.min<19*60){const b=(R.t*.9)%2,f=b<1?b:2-b;bola=[8.2+f*3.4,Math.sin(f*Math.PI)*1.9+1,43.6+f*.9];}if(S.fut&&R.p.y<26&&R.min>=9*60&&R.min<18.5*60&&molha<=.15)bola=[S.fut.x,S.fut.z,S.fut.y];
  LowPoly.cidade(real,w,h,{S,perto:perto3(),yaw:R.yaw??Math.PI,dt:R.dt||.016,mapa:S.id==='street'?cityData():null,pecas:S.pecas,icones:[CICONS,CIPAL],vida:life(),roupas:Object.values(OUTFITS),min:R.min,t:R.t,night:L.night,dusk:L.dusk,sky:L.sky,tvOn:!!R.tvOn,coffee:R.coffee,cars:S.cars,pigeons:S.pigeons,cat:S.cat,cao:S.cao,mundo:S.mundo,cav:S.cav,fogos:R.fogos?.t??null,pats:S.id==='street'?R.pt:null,chuva:molha,samba:S.id==='street'&&R.day==='sat'&&R.min>=18*60&&molha<=.15&&(abertoB('samba')||['junina','carnaval'].includes(festaB())),est:Ba.estacao(R.week),festa:S.festa||null,fechado:S.fechado||null,abriu:S.abriu||null,bola,pesca:S.id==='street'?{...(R.pesca||{}),on:!!R.pesca,neco:R.min>=7*60&&R.min<18.5*60}:null,
   p:{k:pal(),x:R.p.x,y:R.p.y,dir:facing(R.p,R.p.x,R.p.y,false),move:R.p.walk,pat:S.id==='street'&&noPat(),emo:gente.some(n=>n.emoteT>0&&n.emote==='♥')?'feliz':R.min>=22*60&&R.t%17<4?'cansado':undefined},npcs:gente.map(n=>({id:n.id,k:n.k,x:n.x,y:n.y,inst:n.inst,dir:n.sit?'down':n.danca?['down','left','down','right'][Math.floor(R.t*2+(n.k.seed||0))%4]:facing(n,n.x,n.y,true),move:!!n.walking,sit:!!n.sit,emo:emo3(n),fase:n.k.seed||0,escala:/^kid/.test(n.id)||n.crianca?.78:1,guarda:molha&&(n.mate||(n.k.seed||0)%4!==1)?GC[(n.k.seed||0)%6]:null}))});
  real.setTransform(q,0,0,q,0,0);const lb=(x,y,z,o)=>{const p=tl(x,y,z);R.labels.push({...o,x:p[0],y:p[1]+(o.dy||0)});};
  for(const n of gente){if(n.falaT>0)lb(n.x,n.y,alto,{balao:n.fala,a:Math.min(1,n.falaT*3),dy:-14});if(n.emoteT>0&&EMO3[n.emote]);else if(n.emoteT>0)lb(n.x,n.y,alto,{emoji:n.emote,size:18,a:Math.min(1,n.emoteT),dy:-10-(2.2-n.emoteT)*14});else if(R.plan&&R.plan.who===n.id&&R.plan.place===S.id)lb(n.x,n.y,alto,{emoji:'⭐',size:16,a:1,dy:-12+Math.sin(R.t*4)*4});else if(!(R.hover?.npc===n)&&!(n.falaT>0)&&(n.ev&&!feitaH(n.ev)||!n.hq&&(pedidoDe(n.id)||capDe(n.id))||n.cliente||Zap.doDia(api.get(),R.day==='sun'?6:5).some(c=>c.who===n.id)))lb(n.x,n.y,alto,{pede:1,dy:-10});if(R.hover?.npc===n&&n.name)lb(n.x,n.y,alto,{seta:1,dy:-8});}
  if(S.cat&&R.hover?.cat)lb(S.cat.x,S.cat.y,.9,{seta:1});if(S.cao&&R.hover?.cao)lb(S.cao.x,S.cao.y,.8,{seta:1});
  {const pn=api.get().life?.zap?.pino,h=pn&&S.hots.find(h=>h.id===pn);if(h)lb(h.x+h.w/2,h.y+h.d/2,h.h+.9,{pino:1,dy:Math.round(Math.sin(R.t*4)*3)});if(pn&&pn===S.id)try{api.act({type:'life',prog:'z:pino:',patch:{}});}catch(e){}}
  for(const b of bordas(lb,W,H,S))R.labels.push(b);if(R.corrida){const s=Math.max(0,Math.ceil(R.corrida.seg));lb(R.p.x,R.p.y,alto,{balao:Math.floor(s/60)+':'+String(s%60).padStart(2,'0'),a:1,dy:-14});}else if(R.pens&&!R.dialog)lb(R.p.x,R.p.y,alto,{balao:R.pens,a:Math.min(1,(R.pensF-R.t)*3),pensa:1,dy:-8});
  if(R.hover?.hot){const h2=R.hover.hot;lb(h2.x+h2.w/2,h2.y+h2.d/2,h2.h+.35,{seta:1});}
  for(const p of R.particles){const [x,y]=tl(p.x,p.y,p.z),a=Math.min(1,p.life);if(p.kind==='leaf'){real.save();real.globalAlpha=a;real.translate(x,y);real.rotate(p.rot);real.fillStyle=p.col;real.fillRect(-4,-2,8,4);real.restore();}else if(p.kind==='note')R.labels.push({emoji:'♪',x:x+Math.sin(p.life*5)*8,y,size:16,a});else if(p.kind==='heart')R.labels.push({emoji:'❤️',x,y:y-26,size:16,a});}
  if(R.p.path.length){const t=R.p.path[R.p.path.length-1],a=Math.floor(t.x),b=Math.floor(t.y),e=.12+Math.sin(R.t*8)*.04;real.fillStyle='rgba(255,240,170,.85)';for(const [i,j] of [[0,0],[1,0],[1,1],[0,1]]){const u=i?-1:1,v=j?-1:1,k=(p,r)=>tl(a+i+u*(e+p),b+j+v*(e+r),.03);real.beginPath();[k(0,0),k(.3,0),k(.3,.08),k(.08,.08),k(.08,.3),k(0,.3)].forEach(([X,Y],n)=>n?real.lineTo(X,Y):real.moveTo(X,Y));real.fill();}}
  if(R.fade>0){real.fillStyle='rgba(15,16,32,'+R.fade+')';real.fillRect(0,0,W,H);}
  const prev=c;c=real;for(const l of R.labels){if(l.x<-80||l.x>W+80||l.y<-30||l.y>H+30)continue;c.setTransform(q,0,0,q,l.x*q,l.y*q);if(l.longe!=null){c.save();c.translate(0,-15);c.rotate(l.longe);for(const[d,cor]of[[3,'#252d49'],[0,'#ffd866']]){c.fillStyle=cor;for(let n=0;n<4;n++)c.fillRect(22+n*3-d,-9+n*3-d,3+d*2,18-n*6+d*2);}c.restore();}if(l.seta){const k=Math.round(Math.sin(R.t*6)*3)-12;for(const [d,cor] of [[3,'#252d49'],[0,'#ffd866']]){c.fillStyle=cor;for(let n=0;n<4;n++)c.fillRect(-12+n*3-d,k-9+n*3-d,24-n*6+d*2,3+d*2);}}else if(l.pino){[[-11,-40,22,18],[-8,-22,16,6],[-5,-16,10,6],[-2,-10,4,8]].forEach(([x,y,w,h])=>{c.fillStyle='#252d49';c.fillRect(x-3,y-3,w+6,h+6);});[[-11,-40,22,18],[-8,-22,16,6],[-5,-16,10,6],[-2,-10,4,8]].forEach(([x,y,w,h])=>{c.fillStyle='#d63c36';c.fillRect(x,y,w,h);});c.fillStyle='#fff5df';c.fillRect(-5,-35,10,9);}else if(l.balao)balao(0,0,l.balao,l.a,l.pensa);else if(l.pede){const k=Math.round(Math.abs(Math.sin(R.t*3))*-4);for(const [d,cor] of [[3,'#252d49'],[0,'#ffd866']]){c.fillStyle=cor;c.fillRect(-3-d,k-22-d,6+d*2,13+d*2);c.fillRect(-3-d,k-6-d,6+d*2,6+d*2);}}else if(l.emoji)emoji(0,0,l.emoji,l.size,l.a);else label(0,0,l.text,l.o||{});}c.setTransform(1,0,0,1,0,0);c=prev;}
 function pick3(e){const r=cv.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top,S=R.scene,tl=(x,y,z)=>{const p=LowPoly.cidadeTela(x,y,z);return [p[0]*r.width,p[1]*r.height];};
  const perto=(x,y,h,w)=>{const a=tl(x,y,0),b=tl(x,y,h),u=Math.abs(tl(x+1,y,0)[0]-a[0]);return Math.abs(mx-a[0])<u*w&&my>b[1]-4&&my<a[1]+6;};
  for(const n of S.npcs)if(present(n)&&perto(n.x,n.y,S.indoor?1.95:1.5,.42))return {npc:n};
  if(S.cat&&perto(S.cat.x,S.cat.y,.7,.5))return {cat:S.cat};if(S.cao&&perto(S.cao.x,S.cao.y,.7,.6))return {cao:S.cao};
  let best=null;for(const h of S.hots){let x0=h.x,x1=h.x+h.w;if(x1-x0<.75){x0-=.4;x1+=.4;}const k=[];for(const x of [x0,x1])for(const y of [h.y,h.y+h.d])for(const z of [0,h.h])k.push(tl(x,y,z));const X=k.map(p=>p[0]),Y=k.map(p=>p[1]);if(mx>=Math.min(...X)&&mx<=Math.max(...X)&&my>=Math.min(...Y)-4&&my<=Math.max(...Y)+4){const d=h.y+h.d;if(!best||d>best.d)best={hot:h,d};}}
  return best;}
 function draw(){if(T3()){draw3D();return;}const S=R.scene,L=R.light||light(R.min),dpr=window.devicePixelRatio||1,W=cv.clientWidth,H=cv.clientHeight;if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);}
  const real=cv.getContext('2d'),want=S.indoor?[15,11.5]:[22,13],A=Math.max(2,Math.floor(Math.min(cv.width/(want[0]*TT),cv.height/(want[1]*TT)))),lw=Math.ceil(cv.width/A),lh=Math.ceil(cv.height/A);
  if(!LOW||LOW[0].width!==lw||LOW[0].height!==lh)LOW=mkc(lw,lh);g=LOW[1];R.labels=[];const m=modeOf(L);
  // câmera: segue você na rua; dentro de casa, enquadra o cômodo
  const [px,py]=P(R.p.x,R.p.y),mw=S.w*TT,mh=S.h*TT;let cx,cy;
  if(S.indoor){cx=Math.round((mw-lw)/2);cy=Math.round((mh-WALL-lh)/2);}
  else{cx=mw<=lw?Math.round((mw-lw)/2):Math.round(Math.max(-8,Math.min(mw-lw+8,px-lw/2)));cy=mh<=lh?Math.round((mh-lh)/2):Math.round(Math.max(-28,Math.min(mh-lh+8,py-14-lh/2)));}
  R.view={s:A/dpr,ox:-cx,oy:-cy};
  g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle=S.indoor?(S.warm?'#1a0f0b':'#17141f'):'#5b8f4f';g.fillRect(0,0,lw,lh);
  g.drawImage(groundLayer(S,m),-32-cx,-WALL-32-cy);if(S.sunShadows)sunShadows(S,cx,cy,lw,lh);
  g.translate(-cx,-cy);
  const items=S.items.slice(),k=pal(),pw=R.p.walk,fr=pw?[1,0,2,0][Math.floor(R.t*8)%4]:0;
  items.push({sy:R.p.y*TT+1,draw:()=>drawPerson(k,R.p.x,R.p.y,facing(R.p,R.p.x,R.p.y,false),fr)});
  for(const n of S.npcs){if(!present(n))continue;items.push({sy:n.y*TT,draw:()=>{const d=facing(n,n.x,n.y,true),f2=n.walking?[1,0,2,0][Math.floor(n.t*7)%4]:0;drawPerson(n.k,n.x,n.y,n.sit?'down':d,f2,!!n.sit);const [sx,sy]=P(n.x,n.y);
   if(n.emoteT>0)R.labels.push({emoji:n.emote,x:sx,y:sy-30-(2.2-n.emoteT)*6,size:15,a:Math.min(1,n.emoteT)});
   else if(R.plan&&R.plan.who===n.id&&R.plan.place===S.id)R.labels.push({emoji:'⭐',x:sx,y:sy-32+Math.sin(R.t*4)*2,size:14,a:1});
   if(R.hover?.npc===n&&n.name)R.labels.push({x:sx,y:sy-40,text:n.name,o:{border:PEOPLE[n.id].col||'#7b5cd6'}});}});}
  if(S.cat)items.push({sy:S.cat.y*TT,draw:()=>{drawCat(S.cat);if(R.hover?.cat){const [sx,sy]=P(S.cat.x,S.cat.y);R.labels.push({x:sx,y:sy-26,text:'Biscoito',o:{border:'#f2a93b'}});}}});
  if(S.pigeons)for(const pg of S.pigeons)items.push({sy:pg.y*TT,draw:()=>drawPigeon(pg)});
  if(S.cars)for(const car of S.cars)items.push({sy:car.y*TT+4,draw:()=>drawCar(car)});
  // bola de vôlei das crianças por cima da rede
  if(S.id==='street'&&R.min<19*60){const b=(R.t*.9)%2,f=b<1?b:2-b,bx=(8.2+f*3.4)*TT,gy=(43.4+f*.9)*TT,hz=Math.round(Math.sin(f*Math.PI)*26+12);items.push({sy:gy+1,draw:()=>{F(bx-2,gy,5,1,'rgba(30,20,40,.3)');F(bx-2,gy-hz-1,5,3,'#fffaf0');F(bx-1,gy-hz-2,3,5,'#fffaf0');F(bx,gy-hz-1,2,1,'#f2a93b');F(bx-1,gy-hz+1,2,1,'#3d8bf5');}});}
  if(S.sparks&&L.night<.5)for(const [x,y,ph] of S.sparks){if(x<cx-2||y<cy-2||x>cx+lw||y>cy+lh)continue;const v=Math.sin(R.t*2.2+ph);if(v>.8){F(x,y,v>.93?3:2,1,'#e8f6ff');}}
  const LSc=S.id==='street'&&window.LightingSystem?LightingSystem.capture(g):null;items.sort((a,b)=>a.sy-b.sy).forEach(i=>{if(LSc)LSc.sy=i.sy;i.draw();});if(LSc)LSc.end();
  // varal de luzinhas da praça
  if(S.id==='street'){const ropes=[[[39.2,20.1],[45.8,20.1]],[[39.2,22.9],[45.8,22.9]],[[39.2,20.1],[39.2,22.9]],[[45.8,20.1],[45.8,22.9]]];
   for(const [[a,b],[e,f]] of ropes)for(let i=0;i<=60;i++){const t=i/60,[sx,sy]=P(a+(e-a)*t,b+(f-b)*t,2.4-Math.sin(t*Math.PI*3)**2*.3);F(sx,sy,1,1,'#3a2f2a');if(i%6===3){const col=['#ffd66b','#ff8f6b','#9be38b','#7fd0ff'][(i/6|0)%4];{const bc=L.night>.3&&Math.sin(R.t*2.6-i)>-.6?lit(col,.3):col;F(sx-1,sy+1,2,2,bc);if(LSc)LSc.dots.push(sx-1,sy+1,bc);}}}}
  for(const q of R.particles){const [sx,sy]=P(q.x,q.y,q.z);const a=Math.min(1,q.life);
   if(q.kind==='leaf'){g.globalAlpha=a;F(sx+Math.round(Math.sin(q.rot)*3),sy,2,1,q.col);g.globalAlpha=1;}
   else if(q.kind==='note')R.labels.push({emoji:'♪',x:sx+Math.sin(q.life*5)*4,y:sy,size:13,a});
   else if(q.kind==='heart')R.labels.push({emoji:'❤️',x:sx,y:sy,size:12,a});
   else if(q.kind==='ring'){const r=Math.round(8*(1.4-q.life));g.globalAlpha=a;F(sx-r,sy,1,1,'#fff');F(sx+r,sy,1,1,'#fff');F(sx-1,sy-Math.round(r/2),3,1,'#fff');F(sx-1,sy+Math.round(r/2),3,1,'#fff');g.globalAlpha=1;}}
  if(R.p.path.length){const t=R.p.path[R.p.path.length-1],x0=Math.floor(t.x)*TT,y0=Math.floor(t.y)*TT,col=Math.floor(R.t*8)%2?'#fff6c0':'#f2a93b';for(const [a,b,sx2,sy2] of [[x0,y0,1,1],[x0+15,y0,-1,1],[x0,y0+15,1,-1],[x0+15,y0+15,-1,-1]]){F(Math.min(a,a+sx2*3),b,4,1,col);F(a,Math.min(b,b+sy2*3),1,4,col);}}
  if(R.hover?.hot){const h=R.hover.hot;R.labels.push({x:(h.x+h.w/2)*TT,y:h.y*TT-h.h*ZH-8,text:h.label,o:{border:'#7b5cd6'}});}
  for(const s of S.signs)R.labels.push({x:s.x,y:s.y,text:s.text,o:{bg:s.bg||'#fff7ea',size:11}});
  g.setTransform(1,0,0,1,0,0);if(LSc)LightingSystem.render(g,S,lightRaw(R.min),lw,lh,cx,cy,LSc);else lightPass(S,L,lw,lh,cx,cy);
  if(R.fade>0){g.fillStyle='rgba(15,16,32,'+R.fade+')';g.fillRect(0,0,lw,lh);}
  // amplia a arte sem suavizar e escreve os textos nítidos por cima
  real.setTransform(1,0,0,1,0,0);real.imageSmoothingEnabled=false;real.drawImage(LOW[0],0,0,lw*A,lh*A);
  const prev=c;c=real;for(const l of R.labels){const X=(l.x-cx)*A,Y=(l.y-cy)*A;c.setTransform(dpr,0,0,dpr,X,Y);if(l.emoji)emoji(0,0,l.emoji,l.size,l.a);else label(0,0,l.text,l.o||{});}c.setTransform(1,0,0,1,0,0);c=prev;
  if(LSc){const b=LightingSystem.badge();if(b){real.setTransform(dpr,0,0,dpr,0,0);real.font='700 13px '+FONT;const bw=real.measureText(b).width+20;real.fillStyle='rgba(21,27,48,.85)';real.fillRect(12,12,bw,26);real.fillStyle='#FFF5DF';real.textBaseline='middle';real.textAlign='left';real.fillText(b,22,25);real.setTransform(1,0,0,1,0,0);}}}
 function frame(now){if(!R)return;if(now-last<11){raf=requestAnimationFrame(frame);return;}const dt=last?Math.min(.05,(now-last)/1000):0;last=now;R.t+=dt;if(!R.mini){update(dt);R.dt=dt;draw();}raf=requestAnimationFrame(frame);}

 /* ---------- abrir e fechar ---------- */
 function open(a){api=a;ensureDom();const g=api.get(),L=g.life||{},o=L.outing,week=(g.weekly?.reports?.length)||0;
  R={week,day:'sat',min:START,talked:{},t:0,fade:1,hover:null,particles:[],seen:{},plan:null,log:[],dayLog:[],sales:{units:0,cash:0},daySales:{units:0,cash:0},song:0,coffee:0,
   productShelf:(g.sold||0)>=100&&g.name?g.name:(g.history||[]).find(h=>(h.sold||0)>=100)?.name||null};R.light=light(R.min);
  if(o&&o.week===week)R.day=o.day;if(R.day==='sat'&&Zap.usado(g,5))R.day='sun';try{hAct('dia:'+hDia());}catch(e){}
  if(o&&o.week===week){R.min=o.min;R.plan=o.plan||null;R.dayLog=o.dayLog||[];R.scene=BUILD[o.scene](g,L);const ok=R.scene.free(o.x,o.y),sp=ok?o:R.scene.spawn;R.p={x:sp.x+.5,y:sp.y+.5,path:[],face:1};}
  else{R.scene=BUILD.home(g,L);const sp=R.scene.spawn;R.p={x:sp.x+.5,y:sp.y+.5,path:[],face:1};if(L.flags&&['done','no'].includes(L.flags.momLunch))try{api.act({type:'life',patch:{flags:{momLunch:null}}});}catch(e){}}
  R.light=light(R.min);root.hidden=false;document.body.classList.add('town-open');save();povoa(R.scene);hud();last=0;cancelAnimationFrame(raf);raf=requestAnimationFrame(frame);Amb.start();Amb.scene(R.scene.id);
  if((!o||o.week!==week)&&(hist()?.cid?.n||1)<2)setTimeout(()=>R&&say('','Fechei o notebook. A porta da direita dá na rua. (Setinhas ou clique para andar. ESPAÇO para falar e mexer nas coisas.)',null,{k:pal(),pensa:1}),300);}
 function close(){cancelAnimationFrame(raf);Amb.stop();R=null;if(root)root.hidden=true;document.body.classList.remove('town-open');api.onClose&&api.onClose();}

 /* ---------- minigames: base comum ---------- */
 let M=null;
 const MQS={};
 function mq(x,k=3){const W2=Math.ceil(760/k),H2=Math.ceil(420/k),MQ=MQS[k]||(MQS[k]=mkc(W2,H2)),q=MQ[1];q.setTransform(1,0,0,1,0,0);q.globalAlpha=1;q.globalCompositeOperation='source-over';
  const f=(a,b,w,h,col)=>F(a/k,b/k,w/k,h/k,col,q),o=(a,b,r,col,ry)=>O(a/k,b/k,Math.max(1,r/k),Math.max(1,(ry??r)/k),col,q),
   ln=(a,b,c2,d,col,th=3)=>{const n=Math.max(1,Math.ceil(Math.hypot(c2-a,d-b)/2));for(let i=0;i<=n;i++)f(a+(c2-a)*i/n-th/2,b+(d-b)*i/n-th/2,th,th,col);},
   show=()=>{x.setTransform(1,0,0,1,0,0);x.imageSmoothingEnabled=false;x.clearRect(0,0,760,420);x.drawImage(MQ[0],0,0,W2*k,H2*k);};
  return {f,o,ln,show,q};}
 function prizePx(q,cx,cy,id,r){cx=Math.round(cx);cy=Math.round(cy);r=Math.max(2,Math.round(r));const p=PRIZES.find(z=>z.id===id)||PRIZES[0],R2=(a,b,w,h,col)=>F(a,b,w,h,col,q);
  if(id==='chaveiro'){R2(cx-r,cy-r,2*r,2*r,'#B58A61');R2(cx-r+1,cy-r+1,2*r-2,2*r-2,'#FFF5DF');R2(cx-1,cy-1,2,2,'#BE4D27');R2(cx-r+2,cy-r+2,1,1,'#BE4D27');R2(cx+r-3,cy+r-3,1,1,'#BE4D27');R2(cx-1,cy-r-2,2,2,'#929C9D');}
  else if(id==='gato'){O(cx,cy,r,r,dk(p.col,.3),q);O(cx,cy,r-1,r-1,p.col,q);R2(cx-r,cy-r-1,2,3,p.col);R2(cx+r-2,cy-r-1,2,3,p.col);R2(cx-2,cy-1,1,1,'#FFF5DF');R2(cx+1,cy-1,1,1,'#FFF5DF');R2(cx,cy+1,1,1,'#EEB2B9');}
  else if(id==='pato'){O(cx,cy+1,r,Math.max(1,r-1),p.col,q);O(cx+1,cy-r+1,Math.max(1,r-2),Math.max(1,r-2),p.col,q);R2(cx+r-1,cy-r+1,2,1,'#F4AB2D');R2(cx+1,cy-r,1,1,'#151B30');R2(cx-r,cy+r-1,2*r,1,dk(p.col,.3));}
  else if(id==='fone'){R2(cx-r,cy-r,2*r,2,'#2D3653');R2(cx-r,cy-r,2,r+1,'#2D3653');R2(cx+r-2,cy-r,2,r+1,'#2D3653');R2(cx-r-1,cy,3,r,p.col);R2(cx+r-2,cy,3,r,p.col);}
  else{R2(cx-r,cy-r+1,2*r,2*r-1,dk(p.col,.3));R2(cx-r+1,cy-r+2,2*r-2,2*r-3,p.col);R2(cx-r+2,cy-1,2,2,'#83C4D6');R2(cx+r-4,cy-1,2,2,'#83C4D6');R2(cx,cy-r-2,1,3,'#616C6F');R2(cx,cy-r-3,1,1,'#E36C3E');}}
 function prizeSidePx(q,cx,cy,id,r){cx=Math.round(cx);cy=Math.round(cy);r=Math.max(2,Math.round(r));const p=PRIZES.find(z=>z.id===id)||PRIZES[0],R2=(a,b,w,h,col)=>F(a,b,w,h,col,q),w=Math.max(2,Math.round(r*.6));
  if(id==='chaveiro'){R2(cx-w,cy-r,2*w,2*r,'#B58A61');R2(cx-w+1,cy-r+1,2*w-2,2*r-2,'#FFF5DF');R2(cx-1,cy-1,2,2,'#BE4D27');R2(cx-1,cy-r-3,2,3,'#929C9D');}
  else if(id==='gato'){O(cx+1,cy+1,r,Math.max(2,r-2),dk(p.col,.3),q);O(cx+1,cy+1,r-1,Math.max(1,r-3),p.col,q);const hr=Math.max(2,Math.round(r*.55));O(cx-r+hr,cy-r+hr,hr,hr,p.col,q);R2(cx-r+hr-1,cy-r-1,2,3,p.col);R2(cx-r+1,cy-r+hr-1,1,1,'#FFF5DF');R2(cx+r,cy-2,2,Math.max(2,r-1),p.col);}
  else if(id==='pato'){O(cx+1,cy+1,r,Math.max(1,r-1),p.col,q);const hr=Math.max(2,r-3);O(cx-r+hr,cy-r+2,hr,hr,p.col,q);R2(cx-r-1,cy-r+2,3,2,'#F4AB2D');R2(cx-r+hr-1,cy-r+1,1,1,'#151B30');R2(cx-r,cy+r-1,2*r,1,dk(p.col,.3));R2(cx+r-1,cy-1,2,2,dk(p.col,.15));}
  else if(id==='fone'){O(cx,cy+1,Math.max(2,r-1),Math.max(2,r-1),p.col,q);O(cx,cy+1,Math.max(1,r-3),Math.max(1,r-3),dk(p.col,.25),q);R2(cx-1,cy-r,2,3,'#2D3653');R2(cx-r+2,cy-r-1,2*r-4,2,'#2D3653');}
  else{R2(cx-w,cy-r+1,2*w,2*r-1,dk(p.col,.3));R2(cx-w+1,cy-r+2,2*w-2,2*r-3,p.col);R2(cx-w+1,cy-1,2,2,'#83C4D6');R2(cx,cy-r-2,1,3,'#616C6F');R2(cx,cy-r-3,1,1,'#E36C3E');R2(cx+w,cy-2,1,4,'#616C6F');}}
 function miniOpen(title,help){R.mini=true;const el=document.getElementById('tw-mini');el.hidden=false;document.getElementById('tw-mini-title').textContent=title;document.getElementById('tw-mini-help').textContent=help;document.getElementById('tw-mini-actions').innerHTML='';
  const mc=document.getElementById('tw-mini-cv');mc.style.cursor='';const ctx=mc.getContext('2d');ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,760,420);return {mc,ctx};}
 function miniPos(e){const mc=document.getElementById('tw-mini-cv'),r=mc.getBoundingClientRect();return [(e.clientX-r.left)/r.width*760,(e.clientY-r.top)/r.height*420];}
 function miniEnd(text,buttons){document.getElementById('tw-mini-help').textContent=text;document.getElementById('tw-mini-actions').innerHTML=buttons.map((b,i)=>'<button data-i="'+i+'">'+esc(b.t)+'</button>').join('');
  document.querySelectorAll('#tw-mini-actions button').forEach(btn=>btn.onclick=()=>{btn.blur();buttons[+btn.dataset.i].fn();});}
 function miniClose(){if(R.falaDono)setTimeout(()=>{const f=R?.falaDono;if(!f||R.mini)return;R.falaDono=null;const n=R.scene.npcs.find(q=>q.id===f[0]);if(n)emote(n,f[2]?'☁':'♥');say(f[0],esc(f[1]),null,{mood:f[2]?'triste':'happy'});},120);if(M){cancelAnimationFrame(M.raf);const mc=document.getElementById('tw-mini-cv');mc.onpointerdown=mc.onpointerup=mc.onpointermove=null;window.onkeydown=null;window.onkeyup=null;}M=null;document.getElementById('tw-mini').hidden=true;R.mini=false;hud();}
 function score(t){document.getElementById('tw-mini-score').textContent=t;}
 function results(game,opp,win){if(R.duelo===opp){R.duelo=null;fimSinuca(win);if(R.falaDono)return;}const who=opp==='Duda'?'duda':opp==='Juca'?'teo':null;diary(game==='pool'?'🎱':'🏐',(win?'Ganhei ':'Perdeu ')+(game==='pool'?'na sinuca':'no vôlei')+' contra '+opp+'.');if(who&&win)save({friends:{[who]:friend(who)+1}});else save();}

 /* ---------- sinuca mata-mata ----------
    Mesa em pé com 4 bolas azuis em cima e 4 vermelhas embaixo, encostadas nas tabelas, e a branca no centro.
    A cor de cada jogador sai da primeira bola que ele encaçapar. Encaçapou a sua, joga de novo.
    Falta (não acertar nada, bater primeiro na do adversário ou matar a branca): o adversário tira uma bola dele da mesa.
    Vence quem tirar as 4 bolas da própria cor primeiro. O efeito escolhido na branca muda o que ela faz depois da batida. */
 // Níveis da sinuca. Fácil = o adversário de antes. Médio e difícil escolhem tacadas mais retas, jogam de segurança quando
 // não há tacada boa e miram melhor, mas o erro de mira nunca é zero: no difícil um corte longo ainda falha com frequência.
 // Fácil: mira solta e escolhe mal. Médio: o adversário original (que já ganhava bastante). Difícil: escolhe bem, mira melhor, mas erra.
 // Tabela (sair da sinuca): erro normal com desvio 'bank'; quanto maior, mais vezes ele não acerta a bola dele.
 const POOL_LEVELS={facil:{name:'Fácil',err:()=>gauss()*.058,bank:.2,cut:1.3,cw:90,safe:false,loose:true,pick:220,soft:true,dumb:.08},
  medio:{name:'Médio',err:()=>gauss()*.03,bank:.085,cut:1.15,cw:180,safe:false,loose:true},
  dificil:{name:'Difícil',err:()=>gauss()*.0042,bank:.04,cut:1.05,cw:260,safe:true,sim:true}};
 let poolLevel='facil';
 function gauss(){let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);}
 function pool(opp){const {mc,ctx:x}=miniOpen('🎱 Sinuca mata-mata contra '+opp,'Mire com o mouse e segure para dar força. Encaçapou a sua cor, joga de novo. Errou: ele tira uma bola dele da mesa.');
  const T={x:300,y:36,w:170,h:340},BR=8,PR=13,cx=T.x+T.w/2,cy=T.y+T.h/2,SPIN={x:632,y:150,r:58};
  const pockets=[[T.x,T.y],[T.x+T.w,T.y],[T.x-2,cy],[T.x+T.w+2,cy],[T.x,T.y+T.h],[T.x+T.w,T.y+T.h]];
  const balls=[{x:cx,y:cy,vx:0,vy:0,k:'cue'}];
  for(const [px,py,k] of [[cx-9,T.y+BR+1,'blue'],[cx+9,T.y+BR+1,'blue'],[T.x+BR+1,T.y+T.h*.21,'blue'],[T.x+T.w-BR-1,T.y+T.h*.21,'blue'],[cx-9,T.y+T.h-BR-1,'red'],[cx+9,T.y+T.h-BR-1,'red'],[T.x+BR+1,T.y+T.h*.79,'red'],[T.x+T.w-BR-1,T.y+T.h*.79,'red']])balls.push({x:px,y:py,hx:px,hy:py,vx:0,vy:0,k});
  R.poolSeries??={};const series=R.poolSeries[opp]??={me:0,op:0};
  const st={turn:'coin',coin:{pick:null,result:null,t:0},coinShow:0,color:{me:null,op:null},aim:[cx,T.y+40],power:0,charging:false,spinDrag:false,spin:{x:0,y:0},shot:null,over:false,think:0,msg:'Cara ou coroa? Quem ganhar começa',flash:0,choose:null};M={raf:0,balls,st};const tok=M;
  const other=p=>p==='me'?'op':'me',left=c=>balls.filter(b=>!b.out&&b.k===c).length,name=p=>p==='me'?'Você':opp,COL={blue:'#3d6fd0',red:'#d8453f'};
  const tally=p=>st.color[p]?4-left(st.color[p]):0;
  const sc=()=>score('Você '+tally('me')+' × '+tally('op')+' '+opp);sc();
  function pickCoin(c){if(st.coin.pick)return;st.coin.pick=c;st.coin.result=Math.random()<.5?'cara':'coroa';st.coin.t=0;st.msg='Você pediu '+c+'. Girando a moeda...';Amb.pop();bar();}
  const bar=()=>{if(st.over)return;miniEnd(document.getElementById('tw-mini-help').textContent,[...(st.turn==='coin'&&!st.coin.pick?[{t:'🪙 Cara',fn:()=>pickCoin('cara')},{t:'🪙 Coroa',fn:()=>pickCoin('coroa')}]:[]),...Object.entries(POOL_LEVELS).map(([k,l])=>({t:(poolLevel===k?'● ':'○ ')+l.name,fn:()=>{poolLevel=k;bar();}})),{t:'🏳 Desistir',fn:()=>{if(st.over)return;st.gaveUp=true;end(false);}}]);};bar();
  function shoot(ang,pw,spin){const cue=balls[0],v=(.045+.955*Math.pow(Math.max(0,Math.min(1,pw)),1.35))*15;cue.vx=Math.cos(ang)*v;cue.vy=Math.sin(ang)*v;cue.spin={x:spin.x,y:spin.y,hit:false};const mine=st.color[st.turn];st.shot={by:st.turn,first:null,potted:[],pottedBalls:[],leftAtStart:mine?left(mine):null};Amb.step();}
  // 0.86: a física anda em passos pequenos (no máximo 2,5 px por passo), para as batidas saírem no ângulo certo mesmo com tacada forte
  function physics(){let moving=false,vm=0;
   for(const b of balls){if(b.out)continue;
    // efeito lateral: a branca faz curva enquanto rola
    if(b.spin&&b.spin.x){const sp=Math.hypot(b.vx,b.vy);if(sp>.3){const c=b.spin.x*.03*Math.min(1,sp/5),nx=-b.vy/sp,ny=b.vx/sp;b.vx+=nx*c;b.vy+=ny*c;}b.spin.x*=.992;}
    vm=Math.max(vm,Math.hypot(b.vx,b.vy));}
   const n=Math.max(1,Math.ceil(vm/2.5));
   for(let step=0;step<n;step++){
   for(const b of balls){if(b.out)continue;b.x+=b.vx/n;b.y+=b.vy/n;
    const side=b.spin?.x||0;
    if(b.x<T.x+BR){b.x=T.x+BR;b.vx=-b.vx*.85;b.vy+=side*1.4;}if(b.x>T.x+T.w-BR){b.x=T.x+T.w-BR;b.vx=-b.vx*.85;b.vy-=side*1.4;}
    if(b.y<T.y+BR){b.y=T.y+BR;b.vy=-b.vy*.85;b.vx-=side*1.4;}if(b.y>T.y+T.h-BR){b.y=T.y+T.h-BR;b.vy=-b.vy*.85;b.vx+=side*1.4;}
    if(side&&(b.x===T.x+BR||b.x===T.x+T.w-BR||b.y===T.y+BR||b.y===T.y+T.h-BR))b.spin.x*=.5;
    for(const p of pockets)if(pocketed(b,p)){b.out=true;b.vx=b.vy=0;if(st.shot){st.shot.potted.push(b.k);st.shot.pottedBalls.push(b);}Amb.pop();break;}}
   for(let i=0;i<balls.length;i++)for(let j=i+1;j<balls.length;j++){const a=balls[i],b=balls[j];if(a.out||b.out)continue;const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);
    if(d>0&&d<2*BR){const nx=dx/d,ny=dy/d,o=(2*BR-d)/2;a.x-=nx*o;a.y-=ny*o;b.x+=nx*o;b.y+=ny*o;const rel=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;
     if(rel>0){const cue=a.k==='cue'?a:b.k==='cue'?b:null,sp=cue?Math.hypot(cue.vx,cue.vy):0,dir=cue&&sp?[cue.vx/sp,cue.vy/sp]:null;
      a.vx-=rel*nx;a.vy-=rel*ny;b.vx+=rel*nx;b.vy+=rel*ny;if(rel>2)Amb.step();
      if(cue&&st.shot&&!st.shot.first)st.shot.first=(cue===a?b:a).k;
      // efeito alto/baixo: na primeira batida a branca segue (em cima), para (centro) ou volta (embaixo)
      if(cue&&dir&&cue.spin&&!cue.spin.hit){cue.spin.hit=true;const k=cue.spin.y*rel*.75;cue.vx+=dir[0]*k;cue.vy+=dir[1]*k;}}}}
   }
   for(const b of balls){if(b.out)continue;b.vx*=.987;b.vy*=.987;{const sp=Math.hypot(b.vx,b.vy);if(sp>0){const k=Math.max(0,sp-.011)/sp;b.vx*=k;b.vy*=k;}}if(Math.hypot(b.vx,b.vy)<.04){b.vx=b.vy=0;if(b.spin)b.spin.x=0;}else moving=true;}
   return moving;}
  // caçapa: bola rolando devagar perto da boca cai com mais facilidade (a boca 'cresce' até 6 px quando ela está quase parando);
  // a branca, rápida, passa raspando pela beirada
  // hitbox: o ponto da caçapa fica fora da área em que a bola rola, então o raio de captura é maior no canto (19) e no meio (16)
  const MOUTH=[19,19,16,16,19,19];
  function pocketed(b,p){const base=MOUTH[pockets.indexOf(p)]||PR,d=Math.hypot(b.x-p[0],b.y-p[1]),sp=Math.hypot(b.vx,b.vy),reach=base+6*Math.max(0,Math.min(1,(2.6-sp)/2.6));if(d>=reach)return false;return !(b.k==='cue'&&d>base*.6&&sp>3.5);}
  function respot(ball){ball.out=false;ball.vx=ball.vy=0;ball.x=ball.hx;ball.y=ball.hy;const free=()=>!balls.some(b=>b!==ball&&!b.out&&Math.hypot(b.x-ball.x,b.y-ball.y)<2*BR+1);
   for(let r=0;r<120&&!free();r+=4)for(let a=0;a<12&&!free();a++){ball.x=Math.max(T.x+BR,Math.min(T.x+T.w-BR,ball.hx+Math.cos(a/12*Math.PI*2)*r));ball.y=Math.max(T.y+BR,Math.min(T.y+T.h-BR,ball.hy+Math.sin(a/12*Math.PI*2)*r));}}
  function respotCue(){const cue=balls[0];cue.out=false;cue.x=cx;cue.y=cy;cue.vx=cue.vy=0;cue.spin=null;let n=0;while(balls.some(b=>b!==cue&&!b.out&&Math.hypot(b.x-cue.x,b.y-cue.y)<2*BR+1)&&n<40){cue.y+=(n%2?-1:1)*(2*BR+2)*(1+(n>>1));n++;}}
  function end(win){st.over=true;st.choose=null;if(win)series.me++;else series.op++;advance(40);results('pool',opp,win);const sui=/matou a branca na última/.test(st.msg);
   miniEnd(st.gaveUp?'Você desistiu. '+opp+' leva essa.':sui?(win?opp+' matou a branca na última bola e perdeu. Vitória sua!':'Você matou a branca na última bola e perdeu a partida.'):win?'Você matou as quatro! '+opp+' pede revanche.':opp+' matou as dele primeiro. Na próxima a mesa é sua.',[{t:'🔁 Revanche',fn:()=>{miniClose();pool(opp);}},{t:'Sair',fn:miniClose}]);}
  function checkWin(){for(const p of ['me','op'])if(st.color[p]&&!left(st.color[p])){end(p==='me');return true;}return false;}
  function removeOne(p,ball){const open=!st.color[p];if(open){st.color[p]=ball.k;st.color[other(p)]=ball.k==='blue'?'red':'blue';}ball.out=true;sc();st.flash=1;Amb.pop();st.choose=null;if(checkWin())return;
   const cor=ball.k==='blue'?'azul':'vermelha';st.msg=open?(p==='me'?'Você tirou uma '+cor+': sua cor é '+cor+'. Sua vez':opp+' tirou uma '+cor+' e ficou com essa cor. Vez de '+opp):p==='me'?'Você tirou uma bola sua. Sua vez':opp+' tirou uma bola dele. Vez de '+opp;if(st.turn==='op')st.think=55;}
  function aiRemove(){const pd=b=>Math.min(...pockets.map(p=>Math.hypot(p[0]-b.x,p[1]-b.y)));
   // mesa aberta: fica com a cor cujas bolas estão mais perto das caçapas
   let col=st.color.op;if(!col){const avg=c=>{const l=balls.filter(b=>!b.out&&b.k===c);return l.length?l.reduce((a,b)=>a+pd(b),0)/l.length:1e9;};col=avg('blue')<=avg('red')?'blue':'red';}
   const mine=balls.filter(b=>!b.out&&b.k===col);if(!mine.length)return;
   // tira a bola mais difícil de matar: a mais longe de qualquer caçapa
   const hard=mine.map(b=>({b,d:Math.min(...pockets.map(p=>Math.hypot(p[0]-b.x,p[1]-b.y)))})).sort((a,c)=>c.d-a.d)[0].b;removeOne('op',hard);}
  function settle(){const s=st.shot;st.shot=null;const me=s.by,them=other(me),colored=s.potted.filter(k=>k!=='cue');
   let foul=s.potted.includes('cue')?'matou a branca':!s.first?'não acertou nenhuma bola':st.color[me]&&s.first!==st.color[me]?'bateu primeiro na bola do adversário':null;
   if(!foul&&!st.color[me]&&colored.length){st.color[me]=colored[0];st.color[them]=colored[0]==='blue'?'red':'blue';}
   // suicídio: na última bola, matar a branca perde a partida na hora
   if(s.potted.includes('cue')&&st.color[me]&&(s.leftAtStart===1||!left(st.color[me]))){respotCue();for(const b of s.pottedBalls)if(b.k===st.color[me])respot(b);sc();st.msg=name(me)+' matou a branca na última bola.';end(me!=='me');return;}
   // falta: a bola da própria cor que caiu nesta tacada não vale e volta para a mesa
   let back=0;if(foul&&st.color[me])for(const b of s.pottedBalls)if(b.k===st.color[me]){respot(b);back++;}
   if(s.potted.includes('cue'))respotCue();sc();
   if(checkWin())return;
   const keep=!foul&&st.color[me]&&colored.includes(st.color[me]);
   st.turn=keep?me:them;st.flash=1;
   if(foul){st.msg=name(me)+' '+foul+'. '+(back?(back>1?'As bolas voltam para a mesa. ':'A bola volta para a mesa. '):'');if(!st.color[them]){if(them==='me'){st.choose='me';st.msg+='Mesa aberta: escolha qualquer bola para tirar. A cor dela vira a sua';}else{st.msg+=opp+' escolhe uma bola para tirar (e a cor dele)';st.think=40;st.choose='op';}}
    else if(left(st.color[them])){if(them==='me'){st.choose='me';st.msg+='Escolha uma bola sua para tirar da mesa';}else{st.msg+=opp+' escolhe uma bola dele para tirar';st.think=40;st.choose='op';}}else st.msg+=them==='me'?'Sua vez':'Vez de '+opp;}
   else st.msg=keep?(me==='me'?'Boa! Joga de novo':opp+' matou e joga de novo'):(st.turn==='me'?'Sua vez':'Vez de '+opp);
   if(st.turn==='op'&&!st.choose)st.think=55;}
  // simulação de uma tacada numa cópia da mesa (sem som); devolve o que caiu, a primeira bola tocada e quantas bolas suas ficam à vista da branca
  function trial(ang,pw,spin){const snap=balls.map(b=>({x:b.x,y:b.y,vx:b.vx,vy:b.vy,out:b.out,spin:b.spin?{...b.spin}:null})),shot=st.shot,pop=Amb.pop,stp=Amb.step;Amb.pop=Amb.step=()=>{};
   const cue=balls[0],v=(.045+.955*Math.pow(Math.max(0,Math.min(1,pw)),1.35))*15;cue.vx=Math.cos(ang)*v;cue.vy=Math.sin(ang)*v;cue.spin={x:spin.x,y:spin.y,hit:false};st.shot={by:'op',first:null,potted:[],pottedBalls:[]};
   for(let i=0;i<3000&&physics();i++);
   const mine=st.color.me,r={first:st.shot.first,potted:st.shot.potted.slice(),open:0};
   if(!cue.out)for(const b of balls)if(!b.out&&b!==cue&&(!mine||b.k===mine)){const h=aimHit(Math.atan2(b.y-cue.y,b.x-cue.x));if(h&&h.b===b)r.open++;}
   balls.forEach((b,i)=>Object.assign(b,snap[i]));st.shot=shot;Amb.pop=pop;Amb.step=stp;return r;}
  function aiSim(lv){const cue=balls[0],want=st.color.op,norm=a=>{a=Math.abs(a)%(Math.PI*2);return a>Math.PI?Math.PI*2-a:a;},own=k=>k!=='cue'&&(!want||k===want),pots=[];
   for(const b of balls)if(!b.out&&own(b.k))for(const p0 of pockets){const p=[Math.max(T.x+BR,Math.min(T.x+T.w-BR,p0[0])),Math.max(T.y+BR,Math.min(T.y+T.h-BR,p0[1]))],dx=p[0]-b.x,dy=p[1]-b.y,d=Math.hypot(dx,dy),gx=b.x-dx/d*2*BR,gy=b.y-dy/d*2*BR,ax=gx-cue.x,ay=gy-cue.y,ad=Math.hypot(ax,ay),cut=norm(Math.atan2(ay,ax)-Math.atan2(dy,dx));
    if(cut>lv.cut)continue;pots.push({s:d+ad+cut*lv.cw,ang:Math.atan2(ay,ax),pw:Math.min(1,(.4+(d+ad)/400)/Math.max(.55,Math.cos(cut))),cut});}
   pots.sort((a,b)=>a.s-b.s);let pot=null;
   for(const c of pots.slice(0,7)){const r=trial(c.ang,c.pw,{x:0,y:-.1});if(r.potted.includes('cue')||!r.first||!own(r.first))continue;if(r.potted.some(k=>own(k))){pot=c;break;}}
   // segurança que encurrala: encosta numa bola dele de um jeito que deixe as suas escondidas da branca
   const wantSafety=!pot||(pot.cut>.55&&Math.random()<.4);let safe=null;
   if(wantSafety){for(const t of balls){if(t.out||!own(t.k))continue;const base=Math.atan2(t.y-cue.y,t.x-cue.x);
     for(const off of [-.22,-.12,-.05,0,.05,.12,.22])for(const pw of [.22,.38]){const r=trial(base+off,pw,{x:0,y:0});if(r.potted.includes('cue')||!r.first||!own(r.first))continue;
      const sc3=r.open*100-(r.potted.some(k=>own(k))?60:0)+Math.random()*10;if(!safe||sc3<safe.s)safe={s:sc3,ang:base+off,pw,open:r.open};}}}
   if(safe&&(!pot||safe.open===0)){st.msg=safe.open===0?opp+' joga para te deixar sinucado...':opp+' joga de segurança';shoot(safe.ang+lv.err(opp),safe.pw,{x:0,y:0});return true;}
   if(pot){shoot(pot.ang+lv.err(opp),pot.pw,{x:0,y:-.1});return true;}
   return false;}
  function ai(){const cue=balls[0],want=st.color.op,lv=POOL_LEVELS[poolLevel];let best=null;if(lv.sim&&aiSim(lv))return;const norm=a=>{a=Math.abs(a)%(Math.PI*2);return a>Math.PI?Math.PI*2-a:a;};
   for(const b of balls)if(!b.out&&b.k!=='cue'&&(!want||b.k===want))for(const p0 of pockets){const p=[Math.max(T.x+BR,Math.min(T.x+T.w-BR,p0[0])),Math.max(T.y+BR,Math.min(T.y+T.h-BR,p0[1]))],dx=p[0]-b.x,dy=p[1]-b.y,d=Math.hypot(dx,dy),gx=b.x-dx/d*2*BR,gy=b.y-dy/d*2*BR,ax=gx-cue.x,ay=gy-cue.y,ad=Math.hypot(ax,ay),cut=norm(Math.atan2(ay,ax)-Math.atan2(dy,dx));
    if(cut>lv.cut)continue;const h=aimHit(Math.atan2(ay,ax));if(!h||h.b!==b||!clear(b.x,b.y,p[0],p[1],b))continue; // caminho livre até a bola e até a caçapa
    const sc2=d+ad+cut*lv.cw+(lv.pick?Math.random()*lv.pick:0);if(!best||sc2<best.s)best={s:sc2,ang:Math.atan2(ay,ax),dist:d+ad,cut};}
   const targets=balls.filter(b=>!b.out&&b.k!=='cue'&&(!want||b.k===want));
   // fácil: às vezes nem mira na caçapa, só bate numa bola dele
   if(lv.dumb&&Math.random()<lv.dumb&&targets.length){const t=targets[Math.floor(Math.random()*targets.length)];best={ang:Math.atan2(t.y-cue.y,t.x-cue.x),dist:Math.hypot(t.x-cue.x,t.y-cue.y)};}
   // sem tacada para encaçapar: pelo menos acertar uma bola dele direto
   if(!best)for(const t of targets){const a=Math.atan2(t.y-cue.y,t.x-cue.x),h=aimHit(a);if(h&&h.b===t){const d=Math.hypot(t.x-cue.x,t.y-cue.y);if(!best||d<best.dist)best={ang:a,dist:d,safety:lv.safe};}}
   // sinucado: tenta de tabela (espelha a bola na tabela e mira no reflexo); pode acertar, pode errar
   if(!best){let bank=null;const rails=[['x',T.x+BR],['x',T.x+T.w-BR],['y',T.y+BR],['y',T.y+T.h-BR]];
    for(const t of targets)for(const [ax2,L] of rails){const mx=ax2==='x'?2*L-t.x:t.x,my=ax2==='y'?2*L-t.y:t.y,k=ax2==='x'?(L-cue.x)/(mx-cue.x):(L-cue.y)/(my-cue.y);if(!(k>0&&k<1))continue;
     const rx=cue.x+(mx-cue.x)*k,ry=cue.y+(my-cue.y)*k;if(rx<T.x||rx>T.x+T.w||ry<T.y||ry>T.y+T.h||pockets.some(p=>Math.hypot(p[0]-rx,p[1]-ry)<PR+10))continue;
     if(!clear(cue.x,cue.y,rx,ry,null)||!clear(rx,ry,t.x,t.y,t))continue;const d=Math.hypot(mx-cue.x,my-cue.y);if(!bank||d<bank.dist)bank={ang:Math.atan2(my-cue.y,mx-cue.x),dist:d};}
    if(bank){st.msg=opp+' está sinucado e tenta de tabela...';shoot(bank.ang+gauss()*lv.bank,Math.min(1,.4+bank.dist/560),{x:0,y:0});return;}}
   if(!best){const t=targets[0]||balls.find(b=>!b.out&&b!==cue);best={ang:Math.atan2(t.y-cue.y,t.x-cue.x),dist:200};}
   if(best.safety){shoot(best.ang+lv.err(opp),Math.min(.6,.18+best.dist/900),{x:0,y:0});return;} // segurança: só encosta na bola dele
   shoot(best.ang+lv.err(opp),lv.soft?Math.max(.15,Math.min(.55,(.2+best.dist/650)*(1+gauss()*.18))):lv.loose?Math.min(1,.32+best.dist/520):Math.min(1,(.4+best.dist/400)/Math.max(.55,Math.cos(best.cut||0))),lv.loose?{x:0,y:(Math.random()-.4)*.5}:{x:0,y:-.1});}
  // nenhuma bola (além da ignorada e da branca) no caminho entre dois pontos
  function clear(ax,ay,bx,by,ignore){const dx=bx-ax,dy=by-ay,L2=dx*dx+dy*dy||1;for(const b of balls){if(b.out||b===ignore||b===balls[0])continue;const t=Math.max(0,Math.min(1,((b.x-ax)*dx+(b.y-ay)*dy)/L2));if(Math.hypot(ax+dx*t-b.x,ay+dy*t-b.y)<2*BR)return false;}return true;}
  const inSpin=(px,py)=>Math.hypot(px-SPIN.x,py-SPIN.y)<=SPIN.r+6;
  function setSpin(px,py){let sx=(px-SPIN.x)/SPIN.r,sy=(py-SPIN.y)/SPIN.r;const m=Math.hypot(sx,sy);if(m>.85){sx*=.85/m;sy*=.85/m;}st.spin={x:Math.round(sx*20)/20,y:Math.round(-sy*20)/20};}
  function aimHit(a){const cue=balls[0],dx=Math.cos(a),dy=Math.sin(a);let best=null;for(const b of balls){if(b===cue||b.out)continue;const fx=cue.x-b.x,fy=cue.y-b.y,B=fx*dx+fy*dy,C=fx*fx+fy*fy-4*BR*BR,D=B*B-C;if(D<0)continue;const t=-B-Math.sqrt(D);if(t>0&&(!best||t<best.t))best={t,b};}
   if(!best)return null;const gx=cue.x+dx*best.t,gy=cue.y+dy*best.t,nx=best.b.x-gx,ny=best.b.y-gy,nd=Math.hypot(nx,ny);return {gx,gy,b:best.b,ox:nx/nd,oy:ny/nd};}
  mc.onpointermove=e=>{const [px,py]=miniPos(e);if(st.spinDrag){setSpin(px,py);return;}st.aim=[px,py];mira();};
  // em cima da mesa o ponteiro some, para a linha da tacada aparecer; só volta na hora de escolher uma bola
  const mira=()=>{const [px]=st.aim||[0],c=st.choose==='me'?'var(--c-dedo,pointer)':px>T.x-24&&px<T.x+T.w+24?'none':'';if(mc._c!==c){mc._c=c;mc.style.cursor=c;}};mc._c=null;
  mc.onpointerdown=e=>{const [px,py]=miniPos(e);if(st.over||st.turn==='coin')return;
   if(inSpin(px,py)){st.spinDrag=true;setSpin(px,py);return;}
   if(st.choose==='me'){const pick=balls.filter(b=>!b.out&&b.k!=='cue'&&(!st.color.me||b.k===st.color.me)).sort((a,b)=>Math.hypot(a.x-px,a.y-py)-Math.hypot(b.x-px,b.y-py))[0];if(pick&&Math.hypot(pick.x-px,pick.y-py)<22)removeOne('me',pick);return;}
   st.aim=[px,py];if(st.turn==='me'&&!st.shot){st.charging=true;st.power=0;}};
  mc.onpointerup=()=>{if(st.spinDrag){st.spinDrag=false;return;}if(!st.charging)return;st.charging=false;const cue=balls[0];shoot(Math.atan2(st.aim[1]-cue.y,st.aim[0]-cue.x),st.power,st.spin);};
  function tick(){mira();if(st.turn==='coin'){if(st.coin.pick&&++st.coin.t===80){const win=st.coin.pick===st.coin.result;st.msg='Deu '+st.coin.result+'! '+(win?'Você começa · a mesa está aberta':opp+' começa · a mesa está aberta');st.flash=1;st.coinShow=90;st.turn=win?'me':'op';if(!win)st.think=60;Amb.pop();}return;}
   if(st.shot){const m=physics()||physics();if(!m)settle();}else if(st.turn==='op'&&!st.over){if(--st.think<=0){if(st.choose==='op')aiRemove();else ai();}}}
  M.tick=tick; // gancho de teste: avança a lógica sem desenhar
  function loop(){if(st.charging)st.power=Math.min(1,st.power+.018);if(st.flash>0)st.flash-=.02;
   tick();
   const d3=T3()&&LowPoly.sinuca;if(d3){const cue=balls[0],my=st.turn==='me'&&!st.shot&&!st.over&&!st.choose&&!cue.out,ang=Math.atan2(st.aim[1]-cue.y,st.aim[0]-cue.x),h=my?aimHit(ang):null;d3(x,{...T,pockets,balls,br:BR,spin:SPIN,st,t:R.t,minha:my,ang,hit:h,len:h?Math.hypot(h.gx-cue.x,h.gy-cue.y):300,escolhe:b=>st.choose==='me'&&b.k!=='cue'&&(!st.color.me||b.k===st.color.me)});
    ['me','op'].forEach((p,i)=>{const yy=78+i*72;if(st.color[p]){x.fillStyle=COL[st.color[p]];x.fillRect(42,yy-10,13,13);}x.fillStyle='#f2efe2';for(let k=0;k<tally(p);k++)x.fillRect(150+k*14,yy-16,3,20);x.fillStyle='#d9d4c2';for(let k=0;k<Math.min(9,series[p]);k++)x.fillRect(150+k*10,yy+22,2,12);});x.fillStyle='#7f9c8c';x.fillRect(40,110,204,2);}else{
   // desenho em pixel art (1 pixel de arte = 2 da mesa)
   const {f,o,ln,show}=mq(x,2),felt='#2f8651',t=R.t;
   f(0,0,760,420,'#3a2116');for(let y=0;y<420;y+=24){f(0,y,760,2,'#2c180f');for(let k=0;k<760;k+=96)f(k+((y/24)%2)*48,y,2,24,'#2c180f');}
   // quadro de giz com o placar riscado
   f(24,30,236,206,'#7a4a2a');f(30,36,224,194,'#2c4a3a');for(let i=0;i<40;i++)f(36+((i*97)%210),42+((i*61)%180),2,2,'#35574a');
   const chalk='#f2efe2';
   [['me',78],['op',150]].forEach(([p,yy])=>{if(st.color[p])o(48,yy-4,7,COL[st.color[p]]);for(let i=0;i<tally(p);i++){ln(150+i*14,yy-16,152+i*14,yy+6,chalk,3);}
    for(let i=0;i<Math.min(9,series[p]);i++){ln(150+i*10,yy+22,151+i*10,yy+34,'#d9d4c2',2);}});
   f(40,110,204,2,'#7f9c8c');f(30,226,224,4,'#5a3b26');f(70,222,18,4,'#f2efe2');f(96,223,10,3,'#e8b4c0');
   // mensagem
   if(st.msg){f(24,252,236,52,st.flash>0?'#5a3b26':'#2a1a10');f(24,252,236,2,'#7a4a2a');}
   // mesa em pé
   f(T.x-24,T.y-24,T.w+48,T.h+48,'#150b06');f(T.x-22,T.y-22,T.w+44,T.h+44,'#8a5530');f(T.x-22,T.y-22,T.w+44,4,'#a8703f');f(T.x-22,T.y+T.h+18,T.w+44,4,'#5c3520');
   for(const p of [.25,.5,.75]){f(T.x+T.w*p-2,T.y-16,4,4,'#f4e6b0');f(T.x+T.w*p-2,T.y+T.h+12,4,4,'#f4e6b0');}for(const p of [.125,.375,.625,.875]){f(T.x-16,T.y+T.h*p-2,4,4,'#f4e6b0');f(T.x+T.w+12,T.y+T.h*p-2,4,4,'#f4e6b0');}
   f(T.x-8,T.y-8,T.w+16,T.h+16,'#1d5632');f(T.x,T.y,T.w,T.h,felt);f(T.x+20,T.y+30,T.w-40,T.h-60,'#33905a');f(T.x+50,T.y+90,T.w-100,T.h-180,'#389a60');
   for(let i=0;i<50;i++)f(T.x+((i*131)%T.w),T.y+((i*71)%T.h),2,2,i%2?'#2a7a4a':'#3c9e64');f(T.x,T.y,T.w,4,'#25703f');f(T.x,T.y,4,T.h,'#25703f');
   f(T.x,cy-1,T.w,2,'#55b47a');
   for(const p of pockets){o(p[0],p[1],PR+5,'#c79a56');o(p[0],p[1],PR+2,'#5a3b1c');o(p[0],p[1],PR,'#0e0805');}
   const cue=balls[0],my=st.turn==='me'&&!st.shot&&!st.over&&!st.choose&&!cue.out;
   if(my){const a=Math.atan2(st.aim[1]-cue.y,st.aim[0]-cue.x),h=aimHit(a),len=h?Math.hypot(h.gx-cue.x,h.gy-cue.y):300;
    // mira curta: só 6 pontinhos; o círculo de contato aparece apenas se a bola estiver dentro desse alcance
    const REACH=14+10*5;for(let k=14,n=0;k<len&&n<6;k+=10,n++)f(cue.x+Math.cos(a)*k-1,cue.y+Math.sin(a)*k-1,2,2,'#e9fff0');
    if(h&&len<=REACH){for(let k=0;k<16;k++){const b=k/16*Math.PI*2;f(h.gx+Math.cos(b)*BR-1,h.gy+Math.sin(b)*BR-1,2,2,'#ffffff');}}
    const back=20+st.power*45,dx=-Math.cos(a),dy=-Math.sin(a);
    for(let k=0;k<170;k+=2){const px=cue.x+dx*(back+k),py=cue.y+dy*(back+k),col=k<3?'#3d8bd0':k<8?'#fbfbf5':k<95?'#e3c08a':k<98?'#e2c26a':'#4a2618';f(px+3,py+5,3,3,'rgba(0,0,0,.25)');f(px-1,py-1,k>98?4:3,k>98?4:3,col);}}
   for(const b of balls){if(b.out)continue;const col=b.k==='cue'?'#fbfbf5':COL[b.k];o(b.x+2,b.y+3,BR,'rgba(0,0,0,.4)');o(b.x,b.y,BR,dk(col,.45));o(b.x-1,b.y-1,BR-2,col);f(b.x-4,b.y-5,2,2,'#ffffff');
    if(st.choose==='me'&&b.k!=='cue'&&(!st.color.me||b.k===st.color.me)){const pulse=Math.floor(t*6)%2;for(let k=0;k<16;k++){const a=k/16*Math.PI*2;f(b.x+Math.cos(a)*(BR+4+pulse)-1,b.y+Math.sin(a)*(BR+4+pulse)-1,2,2,'#ffe46b');}}}
   // disco de efeito: onde o taco bate na branca
   o(SPIN.x,SPIN.y,SPIN.r+6,'#1a0e08');o(SPIN.x,SPIN.y,SPIN.r+3,'#5a3b26');o(SPIN.x,SPIN.y,SPIN.r,'#f6f2e8');o(SPIN.x-14,SPIN.y-16,SPIN.r*.55,'#fffdf8');
   f(SPIN.x-SPIN.r,SPIN.y-1,SPIN.r*2,2,'#d8d2c4');f(SPIN.x-1,SPIN.y-SPIN.r,2,SPIN.r*2,'#d8d2c4');
   const dxs=SPIN.x+st.spin.x*SPIN.r,dys=SPIN.y-st.spin.y*SPIN.r;o(dxs,dys,8,'#7a1f1a');o(dxs,dys,6,'#e2453f');f(dxs-3,dys-4,2,2,'#ffb0a0');
   if(st.charging){f(560,240,144,16,'#1a0e08');for(let k=0;k<Math.floor(140*st.power/6);k++)f(562+k*6,242,5,12,k<10?'#4fbf8a':k<17?'#f2a93b':'#e46d6d');}
   show();}
   // textos nítidos por cima
   x.fillStyle='#f2efe2';x.font='800 15px '+FONT;x.fillText('VOCÊ',62,80);x.fillText(opp.toUpperCase(),62,152);x.font='700 10px '+FONT;x.fillStyle='#b9c9bc';x.fillText('bolas',62,94);x.fillText('bolas',62,166);x.fillText('partidas',62,108);x.fillText('partidas',62,180);
   x.font='800 13px '+FONT;x.fillStyle=st.flash>0?'#ffe46b':'#fff';const words=st.msg.split(' ');let line='',ly=272;for(const w2 of words){if(x.measureText(line+w2).width>214){x.fillText(line,36,ly);line='';ly+=17;}line+=w2+' ';}x.fillText(line,36,ly);
   x.fillStyle='#f2efe2';x.font='800 12px '+FONT;x.textAlign='center';x.fillText('EFEITO NA BRANCA',SPIN.x,60);x.font='700 11px '+FONT;x.fillStyle='#e8dcc0';
   x.fillText('segue ▲',SPIN.x,SPIN.y-SPIN.r-12+4);if(!st.charging)x.fillText('volta ▼',SPIN.x,SPIN.y+SPIN.r+22);x.fillText('◀ curva',SPIN.x-SPIN.r-38,SPIN.y+4);x.fillText('curva ▶',SPIN.x+SPIN.r+38,SPIN.y+4);
   const sy2=st.spin.y,sx2=st.spin.x;x.fillStyle='#fff';x.font='800 12px '+FONT;if(!st.charging)x.fillText(Math.abs(sy2)<.15&&Math.abs(sx2)<.15?'centro: a branca para':sy2>=.15?'em cima: a branca segue':sy2<=-.15?'embaixo: a branca volta':'',SPIN.x,SPIN.y+SPIN.r+42);if(Math.abs(sx2)>=.15&&!st.charging)x.fillText(sx2>0?'com curva para a direita':'com curva para a esquerda',SPIN.x,SPIN.y+SPIN.r+58);
   if(st.charging){x.fillText('FORÇA',SPIN.x,236);}x.textAlign='left';
   if(st.coin.pick&&(st.turn==='coin'||st.coinShow>0)){if(st.coinShow>0)st.coinShow--;const t=st.coin.t,spin=st.turn==='coin',w=spin?Math.max(2,Math.abs(Math.cos(t*.32))*24):24,yy=cy-(spin?Math.sin(Math.min(1,t/80)*Math.PI)*70:0),face=spin?(Math.cos(t*.32)>0?'cara':'coroa'):st.coin.result;
    x.save();x.globalAlpha=st.turn==='coin'?1:Math.min(1,st.coinShow/30);if(!d3){x.fillStyle='#8a6a1c';x.beginPath();x.ellipse(cx,yy+3,w,24,0,0,Math.PI*2);x.fill();x.fillStyle=face==='cara'?'#f2c94c':'#e0b13a';x.beginPath();x.ellipse(cx,yy,w,24,0,0,Math.PI*2);x.fill();
    if(w>12){x.fillStyle='#8a6a1c';x.font='900 18px '+FONT;x.textAlign='center';x.fillText(face==='cara'?'☺':'♛',cx,yy+6);}}if(!spin){x.font='900 16px '+FONT;x.fillStyle='#fff';x.strokeStyle='#241d33';x.lineWidth=4;x.textAlign='center';const tt=st.coin.result.toUpperCase();x.strokeText(tt,cx,yy+46);x.fillText(tt,cx,yy+46);}x.restore();x.textAlign='left';}
   if(M===tok)M.raf=requestAnimationFrame(loop);}
  M.raf=requestAnimationFrame(loop);}

 /* ---------- vôlei em duplas (0.86) ----------
    Visto de lado, de mais longe. Você anda com as setas e o toque é automático, conforme onde você está em relação à bola:
    bem embaixo dela você levanta, um pouco atrás você devolve para o outro lado, à frente dela a bola vai para trás.
    Bola levantada pelo seu time pode ser cortada: segure o pulo perto dela e solte quando a linha vermelha apontar para a quadra deles.
    Ninguém toca duas vezes seguidas. Dois do mesmo time embaixo da bola: ela sai para qualquer lado. "Minha!" e "Sua!" combinam quem vai. */
 function volley(opp){const {mc,ctx:x}=miniOpen('🏐 Vôlei em duplas contra '+opp,'← → anda. ESPAÇO saca, e segurar e soltar ataca. SHIFT troca de jogador. ↑ grita "Minha!", ↓ grita "Sua!". Quem fizer 5 pontos vence.');
  const G=.26,FLOOR=360,NET=380,NETTOP=FLOOR-96,CL=30,CR=730,BTOP=FLOOR-92,BBOT=FLOOR-24,REACH=50,UNDER=21,SPK=11,JUMP=80;
  const opK=opp==='Duda'?PEOPLE.duda.k:{shirt:'#6c8fd1',trim:'#4a6bb0',hair:'#5a3b26',skin:'#edbd97',pants:'#2d2a4a',style:'short'};
  const mk=(id,team,name,k,home,front,back)=>({id,team,name,k,x:home,home,front,back,hit:0,jump:0,jmax:1,blockIn:-1,err:0,plan:null,walk:0,moving:false});
  const me=mk('me',0,'Você',pal(),120,290,120),mate=mk('mate',0,'Lia',{shirt:'#4fbf8a',trim:'#2f8a5e',hair:'#2a1a12',skin:'#c98e6a',pants:'#2d2a4a',style:'long'},290,290,120),
   op=mk('op',1,opp,opK,640,470,640),op2=mk('op2',1,'Caio',{shirt:'#f2a93b',trim:'#b8761f',hair:'#3b2a2a',skin:'#a86b4a',pants:'#3a3560',style:'curly'},470,470,640),P=[me,mate,op,op2];
  const ball={x:0,y:0,vx:0,vy:0,live:false,last:null,team:0,set:false,spin:0,spiked:0};
  const st={pts:[0,0],serve:0,wait:60,msg:'',msgT:0,aim:null,toss:null,wantSpike:false,over:false,pop:0,call:null,bubbles:[],charge:null,keys:{},acc:0,rally:0};
  M={raf:0,st,ball,P};const tok=M;const sc=()=>score('Você e Lia '+st.pts[0]+' × '+st.pts[1]+' '+opp+' e Caio');sc();const L=light(R.min);
  const rnd=(a,b)=>a+Math.random()*(b-a),dirOf=p=>p.team?-1:1,sideOf=xx=>xx<NET?0:1,byId=id=>P.find(p=>p.id===id);
  const own=t=>t?[NET+34,CR-24]:[CL+24,NET-34],theirs=t=>own(1-t);
  const msg=(t,d=120)=>{st.msg=t;st.msgT=d;},hop=(p,n,arms)=>{p.jump=n;p.jmax=n;p.arms=!!arms;};
  const shout=(p,t)=>{st.bubbles=st.bubbles.filter(b=>b.p!==p);st.bubbles.push({p,t,life:75});};
  const tTo=h=>ball.y>=h?0:(-ball.vy+Math.sqrt(ball.vy*ball.vy+2*G*(h-ball.y)))/G;
  const contactX=()=>ball.x+ball.vx*tTo(FLOOR-56),landX=()=>ball.x+ball.vx*tTo(FLOOR);
  function launch(fx,fy,tx,apex){const top=Math.min(apex,fy-10),vy=-Math.sqrt(2*G*(fy-top)),t=(-vy+Math.sqrt(vy*vy+2*G*(FLOOR-fy)))/G;ball.x=fx;ball.y=fy;ball.vx=(tx-fx)/t;ball.vy=vy;ball.live=true;ball.spiked=0;ball.netted=false;ball.serve=false;ball.forceNet=false;ball.shared=false;Amb.pop();}
  // bola nova no ar: a IA erra um pouco a posição; se vem para o seu lado, a Lia às vezes (1 em 5) diz de quem é
  function newBall(){for(const p of P){p.err=p.team?rnd(-15,15):rnd(-9,9);p.plan=null;}
   if(ball.team===0&&sideOf(landX())===1&&Math.random()<.55){const cx=contactX(),g=Math.abs(cx-op.x)<=Math.abs(cx-op2.x)?op:op2;shout(g,'Minha!');}
   if(ball.team===0){st.call=null;return;}
   if(sideOf(landX())===0){st.call=null;if(Math.random()<.2){const cx=contactX(),mine=Math.abs(cx-mate.x)<Math.abs(cx-me.x);shout(mate,mine?'Minha!':'Sua!');st.call={who:mine?'mate':'me',by:'mate'};}}}
  function touch(p,kind){const f=dirOf(p),fy=Math.min(ball.y,FLOOR-40);
   if(kind==='set'){const [a,b]=own(p.team);launch(ball.x,fy,Math.max(a,Math.min(b,ball.x+f*rnd(50,75))),FLOOR-270);}
   else if(kind==='pass'){const [a,b]=theirs(p.team);launch(ball.x,fy,rnd(a,b),FLOOR-220);}
   else if(kind==='back')launch(ball.x,fy,ball.x-f*rnd(90,260),FLOOR-205);
   else launch(ball.x,fy,rnd(CL-90,CR+90),FLOOR-rnd(150,280));
   ball.set=kind==='set';ball.last=p.id;ball.team=p.team;p.hit=1;st.rally++;newBall();
   if(p===me)msg(kind==='set'?'Levantou!':kind==='pass'?'Devolveu.':kind==='back'?'Foi para trás...':'',70);}
  const goingOut=()=>{const lx=landX();return lx<CL-4||lx>CR+4;}; // a IA deixa sair a bola que vai para fora
  const kindFor=p=>{const rel=(ball.x-p.x)*dirOf(p);return Math.abs(rel)<=UNDER?'set':rel>0?'pass':'back';};
  function contacts(){if(!(ball.vy>0&&ball.y>=BTOP&&ball.y<=BBOT))return;
   const near=P.filter(p=>Math.abs(ball.x-p.x)<=REACH&&p.jump<=0&&!(ball.spiked&&ball.noDig&&p!==me&&p.team!==ball.team)&&!(p!==me&&p.team!==ball.team&&goingOut())&&!(ball.serve&&p.team===ball.team));if(!near.length)return; // corte forte: a IA às vezes não consegue defender
   const side=sideOf(ball.x),fresh=near.filter(p=>p.id!==ball.last||ball.shared).sort((a,b)=>(b.team===side)-(a.team===side));
   if(!fresh.length){if(st.msg!=='Não pode tocar novamente')msg('Não pode tocar novamente',80);return;} // quem tocou por último não toca de novo: a bola passa direto
   const same=fresh.filter(p=>p.team===fresh[0].team);
   if(same.length>1){touch(same[Math.floor(Math.random()*2)],'wild');ball.shared=true; // dividida: os dois podem tocar de novo
    shout(same[0]===me?same[1]:same[0],'Opa!');msg('Os dois foram na mesma bola!',110);return;}
   touch(fresh[0],kindFor(fresh[0]));}
  // corte
  const spikeable=p=>ball.live&&ball.set&&ball.team===p.team&&ball.last!==p.id&&sideOf(ball.x)===p.team&&Math.abs(ball.x-p.x)<68&&ball.y>FLOOR-205&&ball.y<FLOOR-104;
  function sim(a,f,pts){let xx=ball.x,yy=ball.y,vx=Math.cos(a)*SPK*f,vy=Math.sin(a)*SPK;for(let i=0;i<300;i++){const px=xx;xx+=vx;yy+=vy;vy+=G;if(pts)pts.push([xx,yy]);if((px-NET)*(xx-NET)<=0&&yy>NETTOP)return {net:true};if(yy>=FLOOR)return {land:xx};}return {};}
  function spike(p,a){const f=dirOf(p);ball.vx=Math.cos(a)*SPK*f;ball.vy=Math.sin(a)*SPK;ball.last=p.id;ball.team=p.team;ball.set=false;ball.spiked=1;ball.noDig=Math.random()<.55;ball.netted=false;ball.shared=false;p.hit=1;hop(p,26);st.rally++;Amb.pop();newBall();const tNet=Math.abs((NET-ball.x)/(ball.vx||1e-3));for(const q of P)if(q.team!==p.team&&q!==me&&Math.abs(q.x-NET)<70&&Math.random()<.2)q.blockIn=Math.max(0,Math.round(tNet-13));}
  function aiSpike(p){const f=dirOf(p),good=[];for(let a=-.7;a<=.5;a+=.03){const r=sim(a,f);if(r.land!=null&&sideOf(r.land)!==p.team&&r.land>CL+10&&r.land<CR-10)good.push(a);}
   spike(p,(good.length?good[Math.floor(Math.random()*good.length)]:.05)+rnd(-.06,.06));}
  function release(){const c=st.charge;if(!c)return;st.charge=null;hop(me,18);if(ball.live&&Math.abs(ball.x-me.x)<76&&ball.y<FLOOR-48){spike(me,c.a);msg('Corte!',80);}else msg('Errou o tempo do corte.',100);}
  function point(team,why){if(!ball.live)return;ball.live=false;st.charge=null;st.pts[team]++;sc();st.serve=team;st.wait=110;st.pop=1;st.call=null;st.rally=0;msg((team===0?'Ponto de vocês! ':'Ponto deles. ')+why,999);
   if(st.pts[0]>=5||st.pts[1]>=5){st.over=true;const win=st.pts[0]>=5;advance(45);results('volley',opp,win);miniEnd(win?'Vitória! '+opp+' e Caio pedem revanche.':opp+' e Caio venceram. Foi por pouco!',[{t:'🔁 Revanche',fn:()=>{miniClose();volley(opp);}},{t:'Sair',fn:miniClose}]);}}
  // saque: você para a bolinha na barra (verde = saque forte, amarelo = normal, vermelho = erra); depois joga a bola para o alto e bate
  const zone=v=>v>=.85?'yellow':v>=.7?'blue':v>=.5?'yellow':'red',TOSS={vy:-6,g:.12},HAND=FLOOR-96,TOP=HAND-TOSS.vy*TOSS.vy/(2*TOSS.g);
  function serveStart(){if(st.serve===0){st.aim={t:0};msg('Seu saque: aperte ESPAÇO (ou PULO) para jogar a bola para cima',999);}else{const r=Math.random();st.toss={s:op,q:r<.25?'blue':r<.9?'yellow':'red',y:HAND,vy:-6.5,g:.26};msg('',1);}}
  const tossV=()=>st.toss?Math.max(0,Math.min(1,(HAND-st.toss.y)/(HAND-TOP))):0;
  function tossUp(){st.aim=null;st.toss={s:me,q:null,y:HAND,vy:TOSS.vy,g:TOSS.g};msg('Bata com a bolinha no azul!',999);}
  function serveHit(){const q=zone(tossV());st.toss.q=q;msg(q==='blue'?'Saque perfeito!':q==='yellow'?'Saque ok.':'Ih, errou o saque...',90);serve();}
  function serve(){const T2=st.toss,s=T2.s,f=dirOf(s),[a,b]=theirs(s.team),fx=s.x+f*14,fy=T2.y;st.toss=null;hop(s,18);s.hit=1;
   if(T2.q==='blue'){const deep=s.team?[CL+30,CL+150]:[CR-150,CR-30];launch(fx,fy,rnd(deep[0],deep[1]),FLOOR-190);ball.spiked=1;ball.noDig=Math.random()<.4;}
   else if(T2.q==='yellow')launch(fx,fy,s.team?rnd(CL+24,NET-80):rnd(NET+80,CR-24),FLOOR-245);
   else if(Math.random()<.5){launch(fx,fy,NET+f*rnd(20,60),FLOOR-200);ball.forceNet=true;} // na rede
   else launch(fx,fy,s.team?CL-rnd(40,120):CR+rnd(40,120),FLOOR-230); // fora
   ball.last=s.id;ball.team=s.team;ball.set=false;ball.serve=true;newBall();}
  // IA: a Lia e a dupla adversária
  function ai(p){if(p.jump>0){p.moving=false;return;}const f=dirOf(p);let tx=p.home;
   if(ball.live){const cx=contactX();
    if(sideOf(cx)===p.team){const lastMate=!!ball.last&&byId(ball.last).team===p.team;let goer;
     if(lastMate)goer=P.find(q=>q.team===p.team&&q.id!==ball.last);
     else if(p.team===0)goer=st.call?(st.call.who==='me'?me:mate):(Math.abs(cx-mate.x)<Math.abs(cx-me.x)+40?mate:me);
     else goer=Math.abs(cx-op.x)<=Math.abs(cx-op2.x)?op:op2;
     if(goer===p){const up=ball.set&&lastMate;if(up&&!p.plan)p.plan=Math.random()<.75?'spike':'pass';
      tx=cx-(up?(p.plan==='spike'?14:28):0)*f+p.err;
      if(up&&p.plan==='spike'&&spikeable(p)&&ball.vy>0&&ball.y>FLOOR-200){aiSpike(p);return;}}
     else{tx=Math.abs(cx-p.front)>Math.abs(cx-p.back)?p.front:p.back;if(Math.abs(tx-cx)<REACH+26)tx=cx+(tx>=cx?1:-1)*(REACH+26);}}}
   if(ball.live&&ball.set&&ball.team!==p.team&&sideOf(ball.x)!==p.team){const mates=P.filter(q=>q.team===p.team),front=p.team===0?(Math.abs(me.x-NET)<70?null:mate):mates.sort((a,b)=>Math.abs(a.home-NET)-Math.abs(b.home-NET))[0];if(front===p)tx=NET-dirOf(p)*30;} // vai para a rede bloquear
   const [lo,hi]=p.team?[NET+16,CR+40]:[CL-40,NET-16];tx=Math.max(lo,Math.min(hi,tx));const d=Math.max(-3.1,Math.min(3.1,tx-p.x));p.x+=d;p.moving=Math.abs(d)>.3;p.walk+=Math.abs(d);}
  const jhOf=p=>p===me&&st.charge?JUMP+6:p.jump>0?Math.sin(Math.PI*Math.min(1,p.jump/p.jmax))*JUMP:0;
  function block(){for(const p of P){if(p.team===ball.team||p.jump<=0||!p.arms||jhOf(p)<JUMP*.45||(p===me&&st.charge)||Math.abs(p.x-NET)>62||Math.abs(ball.x-NET)>28)continue;const top=FLOOR-80-jhOf(p)-56;
    if(ball.y>top&&ball.y<FLOOR-36){const back=ball.team===0?-1:1;ball.x=NET+back*16;ball.vx=back*Math.max(1.6,Math.abs(ball.vx)*.45);ball.vy=Math.abs(ball.vy)*.2+.5;ball.last=p.id;ball.team=p.team;ball.set=false;ball.spiked=0;p.hit=1;Amb.pop();newBall();msg(p===me?'Bloqueio!':p.name+' bloqueou!',90);return true;}}return false;}
  function airHit(){for(const p of P){if(p.jump<=0||(p===me&&st.charge)||sideOf(ball.x)!==p.team||(ball.last===p.id&&!ball.shared)||Math.abs(ball.x-p.x)>REACH)continue;const hand=FLOOR-80-jhOf(p)-24;
    if(ball.y>hand-30&&ball.y<hand+26){const f=dirOf(p),good=[];for(let a=-.5;a<=.6;a+=.04){const r=sim(a,f);if(r.land!=null&&sideOf(r.land)!==p.team&&r.land>CL+10&&r.land<CR-10)good.push(a);}
     spike(p,(good.length?good[Math.floor(good.length/2)]:.1)+rnd(-.12,.12));ball.spiked=0;msg(p===me?'Bateu no ar!':'',70);return true;}}return false;}
  function step(){if(!ball.live)return;const px=ball.x;ball.x+=ball.vx;ball.y+=ball.vy;ball.vy+=G;ball.spin+=ball.vx*.05;if(block()||airHit())return;
   if((px-NET)*(ball.x-NET)<=0&&(ball.y>NETTOP||ball.forceNet)){ball.vx=-ball.vx*.25;ball.x=px;ball.set=false;ball.netted=true;if(ball.serve){point(1-ball.team,'Saque na rede.');return;}}
   if(st.charge&&ball.y>FLOOR-56)release();
   if(ball.y>=FLOOR){ball.y=FLOOR;const lx=ball.x;if(lx<CL||lx>CR)point(1-ball.team,'Bola fora.');else{const s=sideOf(lx);point(1-s,s===0?'A bola caiu do lado de vocês.':'A bola caiu do lado deles.');}return;}
   contacts();}
  // controles: setas e espaço no teclado, ou os botões na areia
  const press=k=>{if(st.over)return;if(k==='l'||k==='r')st.keys[k]=true;else if(k==='t'){const h=me.home;me.home=mate.home;mate.home=h;shout(me,'Troca!');}else if(k==='u'){shout(me,'Minha!');st.call={who:'me',by:'me'};}else if(k==='d'){shout(me,'Sua!');st.call={who:'mate',by:'me'};}
   else if(k==='j'){st.keys.j=true;if(st.aim){tossUp();return;}if(st.toss&&st.toss.s===me){serveHit();return;}if(st.charge||me.jump>0||!ball.live)return;
    if(spikeable(me)){st.charge={a:-.04};hop(me,1);}
    else if(ball.set&&ball.team===0&&ball.last!==me.id&&sideOf(ball.x)===0)st.wantSpike=true; // segurou cedo: o corte começa quando a bola chegar
    else{if(me.cool>0)return;hop(me,32,Math.abs(me.x-NET)<46);me.cool=58;}}};
  const lift=k=>{st.keys[k]=false;if(k==='j'){st.wantSpike=false;release();}};
  const KEY={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'u',ArrowDown:'d',Space:'j',ShiftLeft:'t',ShiftRight:'t'};
  window.onkeydown=e=>{const k=KEY[e.code];if(!k)return;e.preventDefault();if(!e.repeat)press(k);};window.onkeyup=e=>{const k=KEY[e.code];if(k)lift(k);};
  const BTN=[{k:'l',x:14,y:372,w:46,h:38},{k:'r',x:66,y:372,w:46,h:38},{k:'t',x:126,y:372,w:110,h:38,t:'TROCA',s:'SHIFT'},{k:'j',x:630,y:372,w:116,h:38,t:'PULO'}];
  let held=null;mc.onpointerdown=e=>{const [px,py]=miniPos(e),b=BTN.find(b=>px>=b.x&&px<=b.x+b.w&&py>=b.y&&py<=b.y+b.h);if(b){held=b.k;press(b.k);}};mc.onpointerup=()=>{if(held)lift(held);held=null;};
  function update(){if(!st.over){
    if(ball.live){st.acc+=st.charge?.25:1;while(st.acc>=1&&ball.live){st.acc--;step();}st.acc=Math.min(st.acc,1); // segurando o corte, o tempo desacelera
     if(!st.charge&&me.jump<=0){const d=((st.keys.r?1:0)-(st.keys.l?1:0))*3.7;me.x=Math.max(CL-40,Math.min(NET-16,me.x+d));me.moving=d!==0;me.walk+=Math.abs(d);}else me.moving=false;
     if(st.wantSpike&&st.keys.j&&!st.charge&&ball.vy>0&&spikeable(me)){st.wantSpike=false;st.charge={a:-.04};hop(me,1);}
     if(st.charge)st.charge.a=Math.min(.95,st.charge.a+.009);
     for(const p of P)if(p!==me)ai(p);
     if(st.crowd>0)st.crowd--;else{const cx=contactX(),t=sideOf(cx);const pair=P.filter(q=>q.team===t);if(ball.vy>0&&Math.abs(pair[0].x-pair[1].x)<34&&Math.abs(pair[0].x-cx)<80){const near=Math.abs(pair[0].x-cx)<=Math.abs(pair[1].x-cx)?pair[0]:pair[1];shout(near,'Sai!');st.crowd=90;}}}
    else if(!st.over){for(const p of P){const srv=(st.serve===0&&p===me)||(st.serve===1&&p===op),tx=srv?(p.team?CR-4:CL+4):p.home,d=Math.max(-4,Math.min(4,tx-p.x));p.x+=d;p.moving=Math.abs(d)>.3;p.walk+=Math.abs(d);}if(st.wait>0){if(--st.wait<=0)serveStart();}
     else if(st.aim){if(++st.aim.t>360)tossUp();} // 6 s sem apertar: joga a bola sozinho
     else if(st.toss){const t=st.toss;t.y+=t.vy;t.vy+=t.g;
      if(t.s!==me){if(t.vy>=0)serve();}
      else if(t.vy>0&&t.y>=HAND){st.toss=null;ball.live=true;ball.team=0;point(1,'A bola voltou para a mão: errou o saque.');}}}
    for(const p of P){if(p.cool>0)p.cool--;if(p.blockIn>=0&&p.blockIn--===0)hop(p,30,true);p.hit=Math.max(0,p.hit-.05);if(p.jump>0&&!(p===me&&st.charge))p.jump--;}
    st.pop=Math.max(0,st.pop-.02);if(st.msgT>0&&--st.msgT<=0)st.msg='';for(const b of st.bubbles)b.life--;st.bubbles=st.bubbles.filter(b=>b.life>0);}}
  M.update=update; // gancho de teste: avança a lógica sem desenhar
  function loop(){update();
   const m=st.msg,d3=T3()&&LowPoly.volei;if(d3){const srv=st.serve?op:me,k=Math.max(0,Math.min(1,(R.min-600)/570)),tem=ball.live||st.wait>0||st.aim||st.toss,cai=ball.live?landX():null;d3(x,{floor:FLOOR,net:NET,top:NETTOP,cl:CL,cr:CR,P,alt:jhOf,sky:L.sky,night:L.night,dusk:L.dusk||0,t:R.t,sol:L.night<.7?[110+540*k,50+100*k*k,mix('#fff6c9','#ffb36b',k)]:[620,60],bola:!tem?null:ball.live?[ball.x,ball.y]:[srv.x+dirOf(srv)*14,st.toss?st.toss.y:FLOOR-96],spin:ball.spin,rastro:ball.live&&ball.spiked?[ball.vx,ball.vy]:null,cai:ball.live?[cai,sideOf(cai)]:null,saque:st.aim||(st.toss&&st.toss.s===me)?[me.x+34,FLOOR-178,tossV()]:null});
    if(st.charge){const pts=[[ball.x,ball.y]];sim(st.charge.a,1,pts);x.fillStyle='#e43b3b';for(const q of pts)x.fillRect(q[0]-2,q[1]-2,4,4);}x.font='800 15px '+FONT;if(m){const w=x.measureText(m).width;x.fillStyle='#252d49';x.fillRect(11,9,w+36,36);x.fillStyle='#fff7ea';x.fillRect(14,12,w+30,30);}}else{
   // desenho em pixel art, com a quadra vista de mais longe (1 pixel de arte = 4 da tela)
   const {f,o,ln,show,q}=mq(x,3),N=L.night;
   for(let i=0;i<15;i++)f(0,i*24,762,24,mix(L.sky[0],L.sky[1],i/14));
   if(N>.3)for(let i=0;i<40;i++)if(Math.sin(R.t*.8+i*1.7)>-.3)f(((i*.61803)%1)*760,((i*.754877)%1)*200,4,4,'#ffffff');
   if(N<.7){const k=Math.max(0,Math.min(1,(R.min-600)/570)),sx=110+540*k,sy=50+150*k*k;o(sx,sy,28,mix('#fff6c9','#ffb36b',k)+'55');o(sx,sy,20,mix('#fff6c9','#ffb36b',k));}
   else{o(620,60,18,'#fff6d8');o(614,56,4,'#ece0bd');}
   const cc=N>.5?'#9aa0c8':mix('#ffffff','#ffd9bd',L.dusk||0);for(let i=0;i<4;i++){const cx=(R.t*8+i*230)%900-60,cy=48+i*16;f(cx-40,cy-6,80,12,cc);f(cx-20,cy-14,40,8,cc);}
   [[-10,70,'#e9b7a0','#a8604c'],[92,56,'#b6d4c8','#6a8f84'],[190,86,'#f2d48f','#b89040'],[296,62,'#c9b6e4','#8a74ac'],[398,78,'#f0c4c4','#b07a7a'],[502,58,'#cfe0f0','#7f97ae'],[602,82,'#e9b7a0','#a8604c'],[700,64,'#b6d4c8','#6a8f84']].forEach(([hx,hh,col,roof],i)=>{const top=FLOOR-60-hh;
    f(hx,top,98,hh+60,col);f(hx+80,top,18,hh+60,dk(col,.12));f(hx-4,top-8,106,12,roof);
    for(let r=0;r<Math.floor(hh/32);r++)for(let qq=0;qq<3;qq++){const on=N>.4&&(i*3+r*5+qq*7)%4!==0;f(hx+10+qq*28,top+12+r*32,16,16,'#f3ead7');f(hx+14+qq*28,top+16+r*32,8,8,on?'#ffd77a':mix('#9fd0ea','#4a5583',N));}});
   for(let i=0;i<11;i++){const tx=i*80-10,ty=FLOOR-34+(i%3)*4;o(tx,ty+3,44,'#2c6a46');o(tx,ty,40,i%2?'#3f8f5a':'#4fa868');o(tx-12,ty-14,20,i%2?'#4fa868':'#5fbf74');}
   for(let i=1;i<30;i++){const t=i/30,yy=130+Math.sin(t*Math.PI*4)**2*-16+16;f(t*760-4,yy,8,8,['#ffd66b','#ff8f6b','#9be38b','#7fd0ff'][i%4]);}
   if(N>0)f(0,0,762,FLOOR,'rgba(20,25,70,'+(.35*N)+')');
   f(0,FLOOR,762,70,'#e3a874');f(0,FLOOR,762,8,'#c98552');for(let i=0;i<70;i++)f(((i*.61803)%1)*760,FLOOR+12+((i*.754877)%1)*50,4,4,i%3?'#f1c497':'#c98552');
   f(CL,FLOOR,CR-CL,4,'#fff');f(CL,FLOOR,4,12,'#fff');f(CR-4,FLOOR,4,12,'#fff');
   o(NET,FLOOR+6,30,'rgba(30,20,40,.25)',6);f(NET-4,NETTOP-16,8,FLOOR-NETTOP+16,'#8d93a3');f(NET-4,NETTOP-20,8,8,'#f2a93b');
   for(let y=NETTOP;y<=NETTOP+64;y+=8)f(NET-16,y,32,4,'#ffffffaa');for(let xx=NET-16;xx<=NET+16;xx+=8)f(xx,NETTOP,4,64,'#ffffff88');f(NET-18,NETTOP-4,36,8,'#ffffff');f(NET-18,NETTOP+64,36,4,'#e46d6d');
   if(ball.live){const lx=landX();o(lx,FLOOR+6,20,sideOf(lx)===0?'#e46d6dbb':'#ffffff99',5);o(ball.x,FLOOR+5,Math.max(5,11*(1-Math.min(.6,(FLOOR-ball.y)/400))),'rgba(0,0,0,.22)',4);}
   if(st.charge){const pts=[[ball.x,ball.y]];sim(st.charge.a,1,pts);for(let i=1;i<pts.length;i++)ln(pts[i-1][0],pts[i-1][1],pts[i][0],pts[i][1],'#e43b3b',4);}
   for(const p of P){const jh=jhOf(p);o(p.x,FLOOR+4,22,'rgba(30,20,40,.25)',6);
    const fr=p.hit>0||jh>0?1:p.moving?1+Math.floor(p.walk/14)%2:0;q.drawImage(charSprite(p.k,p.team?'left':'right',fr),Math.round(p.x/3)-9,Math.round((FLOOR-jh)/3)-26);
    if(jh>4&&p.arms){const sk=p.k.skin||'#edbd97',top2=FLOOR-jh-72;f(p.x-11,top2-24,5,26,'#2a2133');f(p.x+6,top2-24,5,26,'#2a2133');f(p.x-10,top2-23,3,24,sk);f(p.x+7,top2-23,3,24,sk);}}
   const srv=st.serve?op:me,bx=ball.live?ball.x:srv.x+dirOf(srv)*14,by=ball.live?ball.y:st.toss?st.toss.y:FLOOR-96;
   if(st.aim||(st.toss&&st.toss.s===me)){const X0=me.x+34,Y0=FLOOR-178,H=110,v=tossV();f(X0-4,Y0-4,20,H+8,'#241d33');f(X0,Y0+H*.5,12,H*.5,'#e46d6d');f(X0,Y0+H*.3,12,H*.2,'#ffd84a');f(X0,Y0+H*.15,12,H*.15,'#3d8bf5');f(X0,Y0,12,H*.15,'#ffd84a');o(X0+6,Y0+H*(1-v),9,'#241d33');o(X0+6,Y0+H*(1-v),7,'#fffdf5');}
   if(ball.live||st.wait>0||st.aim||st.toss){if(ball.spiked&&ball.live)for(let i=1;i<4;i++)o(bx-ball.vx*i*1.6,by-ball.vy*i*1.6,10-i*2,'#ffffff66');
    o(bx,by,12,'#3a2f4a');o(bx,by,10,'#fffdf5');const sp=Math.floor(ball.spin*2)%4;f(bx-8+((sp&1)*4),by-6,8,4,'#f2a93b');f(bx,by+(sp&2?0:2),8,4,'#3d8bf5');}
   x.font='800 15px '+FONT;if(m){const w=x.measureText(m).width;f(14,12,w+30,30,'#fff7ea');f(14,39,w+30,3,'#d9c4a3');}
   show();}x.textBaseline='alphabetic';x.fillStyle='#241d33';x.font='800 15px '+FONT;if(m)x.fillText(m,28,33);
   // balões de "Minha!" e "Sua!"
   x.font='900 14px '+FONT;x.textAlign='center';for(const b of st.bubbles){const w=x.measureText(b.t).width+16,bx2=b.p.x,by2=FLOOR-128;x.globalAlpha=Math.min(1,b.life/15);x.fillStyle='#241d33';x.fillRect(bx2-w/2-2,by2-20,w+4,26);x.fillStyle='#fffdf5';x.fillRect(bx2-w/2,by2-18,w,22);x.fillRect(bx2-3,by2+4,6,6);x.fillStyle='#241d33';x.fillText(b.t,bx2,by2-2);x.globalAlpha=1;}
   // botões na areia
   const ready=spikeable(me)&&!st.charge;for(const b of BTN){const on=!!st.keys[b.k]||(b.k==='j'&&st.charge),hot=b.k==='j'&&ready;x.fillStyle='#241d33';x.fillRect(b.x,b.y,b.w,b.h);x.fillStyle=on?'#c98552':hot?'#ffd84a':'#fff7ea';x.fillRect(b.x+3,b.y+3,b.w-6,b.h-6);x.fillStyle='#241d33';
    if(b.t){x.font='900 14px '+FONT;const tx=b.x+b.w/2+(b.a?8:0);x.fillText(b.t,tx,b.y+b.h/2+(b.s?1:5));if(b.s){x.font='800 9px '+FONT;x.fillText(b.s,tx,b.y+b.h-5);x.font='900 14px '+FONT;}
     if(b.a){const ax=b.x+16,ay=b.y+b.h/2,d=b.a==='u'?-1:1;x.beginPath();x.moveTo(ax,ay+d*8);x.lineTo(ax-8,ay-d*6);x.lineTo(ax+8,ay-d*6);x.closePath();x.fill();}}else{const cx=b.x+b.w/2,cy=b.y+b.h/2,d=b.k==='l'?-1:1;x.beginPath();x.moveTo(cx+d*9,cy);x.lineTo(cx-d*7,cy-9);x.lineTo(cx-d*7,cy+9);x.closePath();x.fill();}}
   x.textAlign='left';
   if(st.pop>0){x.save();x.globalAlpha=st.pop;x.font='900 '+(40+st.pop*20)+'px '+FONT;x.textAlign='center';x.fillStyle='#fff';x.strokeStyle='#241d33';x.lineWidth=4;const t=st.pts[0]+' × '+st.pts[1];x.strokeText(t,380,140);x.fillText(t,380,140);x.restore();}
   if(M===tok)M.raf=requestAnimationFrame(loop);}
  M.raf=requestAnimationFrame(loop);}

 /* ---------- garrinha (0.86) ----------
    Vista de frente e de lado. As setas movem a garra com um leve deslize (dá para passar do ponto), e ela balança quando anda,
    levando uns segundos para parar. PEGAR desce a garra; se ninguém apertar em 30 segundos, ela desce sozinha.
    Os prêmios ficam na máquina o fim de semana inteiro, onde caíram; só mudam no fim de semana seguinte. */
 const prizeOf=id=>PRIZES.find(p=>p.id===id)||PRIZES[0];
 function clawItems(){const c=(life().flags||{}).claw;if(c&&c.week===R.week&&Array.isArray(c.items))return c.items.map(it=>({...it,t:prizeOf(it.id),h:0}));
  const items=Array.from({length:9},(_,i)=>({id:PRIZES[Math.floor(Math.random()*PRIZES.length)].id,x:+(.27+i*.08+Math.random()*.03).toFixed(3),z:+(.1+Math.random()*.8).toFixed(3)}));
  save({flags:{claw:{week:R.week,items}}});return items.map(it=>({...it,t:prizeOf(it.id),h:0}));}
 function claw(){const {mc,ctx:x}=miniOpen('🕹 Garrinha','Mova a garra com as setas e espere ela parar de balançar. PEGAR (ou ESPAÇO) desce.');
  document.getElementById('tw-mini-help').textContent='';
  const items=clawItems();
  const FX0=40,FW=348,SX0=470,SW=150,RAIL=48,REST=44;
  // eixos com origem na saída: X = largura (0 a 1), Y = profundidade (0 a 1; no código, Z).
  // Frente: anda com X; Y só sobe o objeto até a linha auxiliar de piso e diminui o tamanho em até 20%.
  // Lado (olhando pela direita): anda com Y; X só sobe o objeto até a linha de piso, e quanto menor o X, menor o objeto (até 20%).
  const AUX=214,BOTTOM=294,gF=y=>BOTTOM-y*(BOTTOM-AUX),sF=y=>1-.35*y,gS=xx=>BOTTOM-(1-xx)*(BOTTOM-AUX),sS=xx=>.65+.35*xx;
  const st={phase:'move',open:1,closeT:0,slipUp:null,X:.06,Z:.08,vx:0,vz:0,ax:0,az:0,wx:0,wz:0,drop:0,keys:{},t0:performance.now(),fichas:0,left:0,got:null,slipAt:null,startX:0,over:false,won:null,msg:'SHIFT coloca uma ficha. Setas movem a garra, ESPAÇO pega.',lights:0};
  M={raf:0,items,st};const tok=M;score('');
  const J=[262,364],BT={l:[226,364],r:[298,364],u:[262,330],d:[262,398]},BS=28,GO=[352,364];
  const hitBtn=(px,py)=>{for(const [k,[bx,by]] of Object.entries(BT))if(Math.abs(px-bx)<=BS/2&&Math.abs(py-by)<=BS/2)return k;return Math.hypot(px-GO[0],py-GO[1])<=28?'go':null;};
  function ficha(){if(spend(5)){advance(5);st.fichas++;st.msg='Setas movem a garra, ESPAÇO pega.';Amb.pop();}}
  function grab(){if(st.phase!=='move')return;if(st.fichas<1){st.msg='Sem ficha. SHIFT coloca uma.';return;}st.fichas--;st.phase='down';st.keys={};st.msg='Descendo...';}
  mc.onpointerdown=e=>{const [px,py]=miniPos(e),b=hitBtn(px,py);if(px>=104&&px<=194&&py>=318&&py<=408)ficha();else if(b==='go')grab();else if(b)st.keys[b]=true;};mc.onpointerup=()=>{st.keys={};};
  const KEY={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'u',ArrowDown:'d'};
  window.onkeydown=e=>{if(KEY[e.code]){e.preventDefault();st.keys[KEY[e.code]]=true;}else if(e.code==='Space'||e.code==='Enter'){e.preventDefault();if(!e.repeat)grab();}else if(/^Shift/.test(e.code)){if(!e.repeat)ficha();}else if(e.code==='Escape')miniClose();};miniEnd(st.msg,[{t:'Colocar ficha · R$ 5',fn:ficha},{t:'Sair',fn:miniClose}]);window.onkeyup=e=>{if(KEY[e.code])st.keys[KEY[e.code]]=false;};
  // pêndulo: a garra atrasa quando o carrinho acelera e balança até parar
  function sway(dvx,dvz){st.wx+=-.02*st.ax-dvx*11;st.wz+=-.02*st.az-dvz*7;st.wx*=.985;st.wz*=.985;st.ax+=st.wx;st.az+=st.wz;}
  function carriage(ix,iz){const pvx=st.vx,pvz=st.vz;
   st.vx=ix?Math.max(-.0065,Math.min(.0065,st.vx+ix*.00045)):st.vx*.89;st.vz=iz?Math.max(-.01,Math.min(.01,st.vz+iz*.0008)):st.vz*.89;
   if(Math.abs(st.vx)<2e-5)st.vx=0;if(Math.abs(st.vz)<2e-5)st.vz=0;st.X+=st.vx;st.Z+=st.vz;
   if(st.X<0||st.X>1){st.X=Math.max(0,Math.min(1,st.X));st.vx=0;}if(st.Z<0||st.Z>1){st.Z=Math.max(0,Math.min(1,st.Z));st.vz=0;}sway(st.vx-pvx,st.vz-pvz);}
  const ropeF=()=>REST+st.drop*(gF(st.Z)-34-RAIL-REST),ropeS=()=>REST+st.drop*(gS(st.X)-34-RAIL-REST);
  const grabPt=()=>[st.X+Math.sin(st.ax)*ropeF()/FW,st.Z+Math.sin(st.az)*ropeS()/SW];
  const inChute=it=>it.x<.15&&it.z<.3;
  function update(){st.lights+=.08;
   if(st.phase==='move'){carriage((st.keys.r?1:0)-(st.keys.l?1:0),(st.keys.u?1:0)-(st.keys.d?1:0));}
   else if(st.phase==='down'){carriage(0,0);st.drop=Math.min(1,st.drop+.012);
    if(st.drop>=1){const [gx,gz]=grabPt();let best=null;for(const it of items){if(it.h>0)continue;const d=Math.hypot((it.x-gx)*520,(it.z-gz)*236);if(d<it.t.tol&&(!best||d<best.d))best={it,d};}
     // quando falha, a garra ainda levanta o prêmio: ele escorrega lá em cima ou no caminho
     st.slipUp=null;st.slipAt=null;
     if(best){st.got=best.it;const edge=best.d/best.it.t.tol,ok=.27-.08*edge,r=Math.random();
      if(r>=ok){if(Math.random()<.4)st.slipUp=.05+Math.random()*.3;else st.slipAt=.08+Math.random()*.87;}st.msg='Fechando...';}else st.msg='Fechando... nada.';st.phase='close';st.closeT=0;}}
   else if(st.phase==='close'){carriage(0,0);st.closeT++;st.open=Math.max(st.got?.35:0,1-st.closeT/26);if(st.closeT>=34){st.phase='up';if(st.got)st.msg='Subindo...';}}
   else if(st.phase==='up'){carriage(0,0);st.drop=Math.max(0,st.drop-.014);
    if(st.got&&st.slipUp!=null&&st.drop<st.slipUp){const [gx,gz]=grabPt(),it=st.got;it.x=Math.max(.02,Math.min(.98,gx));it.z=Math.max(.02,Math.min(.98,gz));it.h=Math.max(.05,1-st.drop)*.85;it.vh=0;st.got=null;st.msg='Escorregou da garra!';Amb.pop();}
    if(st.drop<=0){st.phase='back';st.startX=st.X;}}
   else if(st.phase==='back'){const pvx=st.vx,pvz=st.vz;st.vx=Math.max(-.006,Math.min(.006,(.06-st.X)*.06));st.vz=Math.max(-.009,Math.min(.009,(.06-st.Z)*.08));st.X+=st.vx;st.Z+=st.vz;sway(st.vx-pvx,st.vz-pvz);
    if(st.got&&st.slipAt!=null){const k=(st.X-.06)/Math.max(.001,st.startX-.06);if(k<st.slipAt){const [gx,gz]=grabPt(),it=st.got;it.x=Math.max(.02,Math.min(.98,gx));it.z=Math.max(.02,Math.min(.98,gz));it.h=.9;it.vh=0;st.got=null;st.msg='Ih, escapou!';Amb.pop();}}
    if(Math.abs(st.X-.06)<.004&&Math.abs(st.Z-.06)<.004){st.phase='done';st.open=1;if(st.got){const it=st.got;it.x=.07;it.z=.12;st.won=it;st.got=null;}setTimeout(finishClaw,350);}}
   for(const it of items)if(it.h>0){it.vh=(it.vh||0)+.004;it.h=Math.max(0,it.h-it.vh);
    // caiu perto da boca da saída: às vezes quica e entra, como na vida real
    if(it.h===0&&!inChute(it)&&it.x<.26&&it.z<.42&&Math.random()<.5){it.x=.07;it.z=.12;}
    if(it.h===0&&inChute(it)&&!st.won&&!st.over){st.won=it;st.msg='Caiu na saída!';}}
   if(st.won&&st.phase==='move'&&!st.fim){st.fim=true;setTimeout(finishClaw,350);}
  }
  M.update=update; // gancho de teste: avança a lógica sem desenhar
  function loop(){update();
   const d3=T3()&&LowPoly.garra,ok=st.phase==='move',sec=st.fichas;{const h=document.getElementById('tw-mini-help');if(M===tok&&h.textContent!==st.msg)h.textContent=st.msg;}if(d3)d3(x,{items,st,bt:BT,bs:BS,j:J,go:GO,keys:ok?st.keys:{}});else{
   // desenho
   const K=2,{f,o,ln,show,q}=mq(x,K),now=st.phase==='move'?st.keys:{};
   f(0,0,762,420,'#241c40');for(let i=0;i<60;i++)f(((i*.61803)%1)*760,((i*.754877)%1)*420,3,3,i%3?'#2f2654':'#3a2f66');
   // gabinete: letreiro com luzes, vidro, piso de pelúcia e o corpo de baixo
   const cabinet=(x0,w)=>{f(x0+6,12,w,404,'#1a1430');f(x0-6,4,w+12,412,'#e2508a');f(x0,8,w,404,'#ff6b9a');f(x0,8,6,404,'#ff86ae');f(x0+w-6,8,6,404,'#c93f73');
    f(x0,8,w,26,'#d84a7c');const n=Math.floor(w/26);for(let i=0;i<n;i++){const on=Math.floor(st.lights+i)%2,bx=x0+14+i*26;if(on)f(bx-6,15,12,12,'#ffe8a8aa');f(bx-3,18,6,6,on?'#fff7a8':'#b03a68');}
    f(x0+10,40,w-20,BOTTOM+12-40,'#dff3fc');for(let i=0;i<9;i++)f(x0+10,40+i*30,w-20,30,mix('#eaf8ff','#c4e6f6',i/8));
    f(x0+10,AUX-6,w-20,BOTTOM+18-AUX,'#a9d3ea');for(let i=0;i<Math.floor(w/10);i++)f(x0+16+((i*.61803)%1)*(w-36),AUX+4+((i*.754877)%1)*(BOTTOM-AUX),4,4,['#ffb3c7','#fff2a8','#b6f0c2','#c9b6e4'][i%4]);
    f(x0+10,RAIL-7,w-20,7,'#9aa3b5');f(x0+10,RAIL-7,w-20,2,'#d6dae2');
    f(x0,BOTTOM+14,w,402-BOTTOM,'#c93f73');f(x0,BOTTOM+14,w,5,'#e86a98');};
   cabinet(FX0-12,FW+24);cabinet(SX0-12,SW+24);
   for(const [x0,w] of [[FX0,FW],[SX0,SW]])for(let xx=x0;xx<x0+w;xx+=12)f(xx,AUX,7,2,'#5a86ad'); // linha auxiliar de piso
   // saída: na frente é a caixa no canto da frente à esquerda; de lado ela fica no fundo, logo acima da linha de piso (é um furo)
   f(FX0-2,gF(.3)-30,.15*FW+4,BOTTOM+12-gF(.3)+30,'#1d1934');f(FX0-2,gF(.3)-30,.15*FW+4,4,'#3a3560');
   f(SX0-2,AUX-16,.3*SW+4,16,'#1d1934');f(SX0-2,AUX-16,.3*SW+4,3,'#3a3560');
   const PR2=r=>r*1.15,itemAt=(it,px,gy,s,side)=>{const R2=PR2(it.t.r)*s,y=gy-it.h*(gy-RAIL-40);o(px,gy+2,R2,'rgba(0,0,0,.15)',4*s);(side?prizeSidePx:prizePx)(q,px/K,(y-R2)/K,it.t.id,R2/K);};
   const clawAt=(cx,ang,rope,s0,carry,side)=>{const s=s0*1.15,hx=cx+Math.sin(ang)*rope,hy=RAIL+4+Math.cos(ang)*rope,sp=8+10*st.open;
    f(cx-14*s,RAIL-12,28*s,13,'#4b4f63');f(cx-3*s,RAIL-8,6*s,6,'#ffe46b');ln(cx,RAIL+1,hx,hy-8,'#6b6f7e',3*s);f(hx-12*s,hy-9*s,24*s,11*s,'#b9bfcd');f(hx-12*s,hy-9*s,24*s,3*s,'#e3e6ee');
    for(const dir of [-1,1]){ln(hx+dir*8*s,hy+2*s,hx+dir*(sp+4)*s,hy+11*s,'#5d6272',5*s);ln(hx+dir*(sp+4)*s,hy+11*s,hx+dir*sp*s,hy+21*s,'#5d6272',5*s);ln(hx+dir*sp*s,hy+21*s,hx+dir*(sp-6)*s,hy+24*s,'#c9ccd6',4*s);}
    if(carry){const R2=PR2(carry.t.r)*s0;(side?prizeSidePx:prizePx)(q,hx/K,(hy+18*s+R2*.4)/K,carry.t.id,R2/K);}};
   // vista de frente: os do fundo (Y maior) primeiro
   for(const it of [...items].sort((a,b)=>b.z-a.z))if(it!==st.got&&it!==st.won)itemAt(it,FX0+it.x*FW,gF(it.z),sF(it.z));
   clawAt(FX0+st.X*FW,st.ax,ropeF(),sF(st.Z),st.got);
   // vista de lado (olhando pela direita): os de X menor ficam mais longe, então vêm primeiro
   for(const it of [...items].sort((a,b)=>a.x-b.x))if(it!==st.got&&it!==st.won)itemAt(it,SX0+it.z*SW,gS(it.x),sS(it.x),true);
   clawAt(SX0+st.Z*SW,st.az,ropeS(),sS(st.X),st.got,true);
   for(const x0 of [FX0-2,SX0-2])for(let y=44;y<AUX-8;y+=3){const k=(y-44)/(AUX-52);f(x0+14-k*10,y,24-k*8,3,'#ffffff33');}
   // painel de controle da máquina (só na frente): moedeiro, relógio, joystick com as setinhas e o botão
   f(FX0-2,BOTTOM+26,FW+4,402-BOTTOM-26,'#8c2a55');f(FX0-2,BOTTOM+26,FW+4,3,'#a8406c');
   f(56,330,22,32,'#2d2a4a');f(65,334,4,24,'#ffe46b');
   f(112,330,74,36,'#120d24');f(112,330,74,3,'#2d2350');
   const tri=(cx,cy,d,col)=>{for(let i=0;i<=9;i+=3){const w=i*2+3;if(d==='u')f(cx-w/2,cy-5+i,w,3,col);else if(d==='d')f(cx-w/2,cy+5-i,w,3,col);else if(d==='l')f(cx-5+i,cy-w/2,3,w,col);else f(cx+5-i,cy-w/2,3,w,col);}};
   for(const [k,[bx,by]] of Object.entries(BT)){const on=!!now[k];f(bx-BS/2,by-BS/2+3,BS,BS,'#120d24');f(bx-BS/2,by-BS/2+(on?3:0),BS,BS,on?'#c9b6e4':'#efe8ff');tri(bx,by+(on?3:0),k,'#2d2350');}
   const jx=((now.r?1:0)-(now.l?1:0))*7,jy=((now.d?1:0)-(now.u?1:0))*7;o(J[0],J[1]+2,15,'#120d24');o(J[0],J[1],14,'#2d2a4a');ln(J[0],J[1],J[0]+jx,J[1]+jy-5,'#9aa3b5',5);o(J[0]+jx,J[1]+jy-6,8,'#e46d6d');f(J[0]+jx-4,J[1]+jy-10,3,3,'#ffffff');
   o(GO[0],GO[1]+4,28,'#120d24');o(GO[0],GO[1],28,ok?'#b03a68':'#4a3f60');o(GO[0],GO[1]-3,23,ok?'#ffd84a':'#6b6080');
   show();}x.textAlign='center';
   x.fillStyle='#ffe46b';x.font='900 22px '+FONT;x.fillText(String(sec),149,362);x.font='800 10px '+FONT;x.fillText('FICHAS',149,336);x.fillStyle='#fff7ea';x.fillText('SHIFT · R$ 5',149,386);x.fillText('você tem '+money(api.get().cash),149,400);
   x.textAlign='left';
   if(M===tok)M.raf=requestAnimationFrame(loop);}
  function finishClaw(){if(M!==tok)return;const won=st.won,fim=st.phase==='done';if(won)items.splice(items.indexOf(won),1);st.won=null;st.fim=false;if(fim){st.phase='move';st.drop=0;st.open=1;st.got=null;}
   const keep={claw:{week:R.week,items:items.map(it=>({id:it.id,x:+it.x.toFixed(3),z:+it.z.toFixed(3)}))}};let text;
   if(won){const L=life(),dup=(L.collection||[]).includes(won.t.id);save({collection:[...(L.collection||[]),won.t.id],flags:keep});diary('🧸','Ganhei '+won.t.name+' na garrinha'+(dup?' (repetido)':'')+'!');Amb.heart();text='Você pegou: '+won.t.name+'!'+(dup?' (repetido)':' Vai para a estante da sala.');}
   else{save({flags:keep});text='Não foi desta vez.';}
   if(won||fim)st.msg=text+(items.length?st.fichas?'':' SHIFT coloca outra ficha.':' A máquina ficou vazia.');}
  M.raf=requestAnimationFrame(loop);}

 /* gancho de teste: avança a visita sem depender do requestAnimationFrame */
 // protótipo de luz: L alterna A a E na rua
 document.addEventListener('keydown',e=>{if(!R||R.mini||e.repeat||e.code!=='KeyL'||!window.LightingSystem||R.scene?.id!=='street'||/INPUT|TEXTAREA/.test(document.activeElement?.tagName||''))return;LightingSystem.cycle();});
 const debug={state:()=>R,step:(sec=1)=>{for(let i=0;i<sec*20&&R;i++){R.t+=.05;if(!R.mini)update(.05);}if(R)draw();},click:(cx,cy)=>{if(T3()){const r=cv.getBoundingClientRect(),p=LowPoly.cidadeTela(cx/TT,cy/TT,0);onClick({clientX:r.left+p[0]*r.width,clientY:r.top+p[1]*r.height});return;}const k=R.view,r=cv.getBoundingClientRect();onClick({clientX:r.left+(cx+k.ox)*k.s,clientY:r.top+(cy+k.oy)*k.s});},P,
  poolLevel:k=>{if(k)poolLevel=k;return poolLevel;},poolLevels:()=>POOL_LEVELS,mini:(kind,opp)=>{if(M)miniClose();({pool,volley,claw})[kind](opp||'Juca');},closeMini:()=>miniClose(),M:()=>M,go,bedroomDoor,phone:callMom,openPhone,invite,petCat,waterPlant,setMin:m=>{R.min=m;R.light=light(m);}};
 return {open,close,look,portrait,donos:DONOK,isOpen:()=>!!R,debug};
})();
if(typeof module!=='undefined')module.exports=Town;
