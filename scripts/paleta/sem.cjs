// mapeamento semântico para papéis de interface: decide a FAMÍLIA pelo significado (tom/matiz), depois o tom pela luminosidade
module.exports=function(lab,TOK){
 return function semantic(hex){const [L,a,b]=lab(hex),C=Math.hypot(a,b),h=(Math.atan2(b,a)*180/Math.PI+360)%360;let fam,why;
  if(L<38&&C<9){fam='Azul-noite';why='fundo escuro / tinta';}
  else if(L>88&&C<8){fam='Creme';why='papel / fundo claro';}
  else if(C<3){fam='Cinza';why='cinza puro';}
  else if(C<10&&h>=40&&h<115&&L>62){fam='Creme';why='papel / linha clara';}else if(C<6){fam='Cinza';why='neutro apagado';}
  else if(L<45&&h>30&&h<90&&C<14){fam='Madeira';why='marrom / madeira';}
  else if(h>=345||h<38){fam=L>78?'Rosa':'Vermelho';why=L>78?'rosado':'erro / prejuízo / perigo';}
  else if(h<70){fam=C<10?'Areia':'Amarelo solar';why='laranja: ação / alerta';}
  else if(h<112){fam=C<9?'Creme':'Amarelo solar';why='amarelo: ação / alerta';}
  else if(h<175){fam='Verde funcional';why='sucesso / dinheiro';}
  else if(h<215){fam='Turquesa';why='tecnologia / água';}
  else if(h<275){fam=L<48?'Azul-noite':'Azul céu';why=L<48?'fundo escuro':'informação';}
  else {fam='Roxo funcional';why='produto / categoria especial';}
  const c=TOK.filter(t=>t.fam===fam);let best=c[0];for(const t of c)if(Math.abs(t.lab[0]-L)<Math.abs(best.lab[0]-L))best=t;return {t:best,why};};};
