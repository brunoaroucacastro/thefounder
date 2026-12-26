/* 2.62 · passagens: a tela escurece em degraus para trocar de lugar, e um cartão curto separa um dia do outro. Clique ou tecla pula o cartão. */
const Passa=(()=>{
 let on=false,fim=null;
 const el=()=>{let d=document.getElementById('passa');if(!d){d=document.createElement('div');d.id='passa';d.hidden=true;d.addEventListener('click',()=>fim?.());document.body.appendChild(d);}return d;};
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
 addEventListener('keydown',e=>{if(!on)return;e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)fim?.();},true);
 const faz=f=>{try{f?.();}catch(e){console.error(e);}};
 const abre=d=>{d.className='sai';setTimeout(()=>{d.hidden=true;d.innerHTML='';on=false;},260);};
 // escurece, troca, clareia
 function corte(f){if(on)return;on=true;fim=null;const d=el();d.innerHTML='';d.className='entra';d.hidden=false;setTimeout(()=>{faz(f);abre(d);},230);}
 // a troca já aconteceu: só clareia
 function clareia(){if(on)return;const d=el();d.innerHTML='';d.className='sai';d.hidden=false;setTimeout(()=>{if(!on)d.hidden=true;},260);}
 // {t: título, s: linha de baixo, p: pensamento ou novidade, e: estação}
 function cartao(o,f){if(on)return faz(f);on=true;const d=el();d.innerHTML='<div class="pc '+(o.e||'')+'"><i></i><b>'+esc(o.t)+'</b>'+(o.s?'<span>'+esc(o.s)+'</span>':'')+(o.p?'<p>'+esc(o.p)+'</p>':'')+'</div>';d.className='entra carta';d.hidden=false;let ja=0;const T=setTimeout(()=>fim?.(),1500+(o.p||'').length*32);fim=()=>{if(ja)return;ja=1;clearTimeout(T);fim=null;faz(f);abre(d);};}
 return{corte,clareia,cartao,get on(){return on;}};
})();
