// mapeamento por MATERIAL para o mundo (quarto, cidade, personagens)
module.exports=function(lab,TOK){
 const pick=(fam,L)=>{const c=TOK.filter(t=>t.fam===fam);let b=c[0];for(const t of c)if(Math.abs(t.lab[0]-L)<Math.abs(b.lab[0]-L))b=t;return b;};
 return function world(hex,role){const [L,a,b]=lab(hex),C=Math.hypot(a,b),h=(Math.atan2(b,a)*180/Math.PI+360)%360;let fam,why;
  const skin=role==='chars'&&h>40&&h<70&&C>5&&C<13&&L>40;
  if(skin){const t=TOK.filter(t=>/^Pele/.test(t.fam));let bb=t[0];const dd=x=>Math.hypot(x.lab[0]-L,x.lab[1]-a,x.lab[2]-b);for(const x of t)if(dd(x)<dd(bb))bb=x;if(dd(bb)>6)return {t:{hex:hex,fam:'Pele',tone:'variação extra',lab:[L,a,b]},why:'pele: variação mantida',keep:1};return {t:bb,why:'pele'};}
  if(role==='chars'&&L<32){const t=TOK.find(t=>t.fam==='Madeira'&&t.tone==='escuro');return {t,why:'contorno / detalhe escuro do personagem'};}
  if(L<40&&C<10&&(h>200&&h<330||C<4)){fam='Azul-noite';why='sombra fria / noite / tecnologia';}
  else if(L>90&&C<7){fam='Creme';why='branco vira creme';}
  else if(C<3.5){fam=L>70?'Cinza':L>45?'Cinza':'Verde musgo';why='neutro';}
  else if(h>=38&&h<95&&C<14&&L<72){fam=L<62?'Madeira':(C<9?'Areia':'Madeira');why='madeira / terra';}
  else if(h>=38&&h<100&&C<12){fam=L>86?'Creme':'Areia';why='bege / areia / parede';}
  else if(h>=345||h<35){fam=L>80?'Rosa':((role==='street'||role==='worldui')&&C>14?'Vermelho':(role==='chars'&&h>=345?'Rosa':'Terracota'));why=L>80?'rosado':'telhado / tijolo / tecido quente';}
  else if(h<68){fam='Terracota';why='laranja quente';if(L>78){fam='Amarelo solar';}}
  else if(h<100){fam='Amarelo solar';why='amarelo / sol / luz';}
  else if(h<118){fam='Verde limão';why='verde-amarelado / grama viva';}
  else if(h<175){fam=L<45?'Verde musgo':(L>80?'Verde folha':'Verde folha');why='folhagem / planta';if(L>86)fam='Verde limão';}
  else if(h<220){fam='Turquesa';why='água / tecnologia';}
  else if(h<275){fam=L<45?'Azul-noite':'Azul céu';why=L<45?'azul escuro':'céu / vidro / tecido azul';}
  else if(h<345){fam=L>78?'Roxo':'Roxo';why='roxo / tecido / detalhe';}
  return {t:pick(fam,L),why};};};
