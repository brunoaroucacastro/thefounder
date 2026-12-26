/* 2.65 · celular: a tela inteira encolhe para caber com o aparelho deitado. Só liga em tela de toque pequena. */
(()=>{const toque=matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<=600;if(!toque)return;
 const R=document.documentElement,vp=document.querySelector('meta[name=viewport]'),ALTURA=680;R.classList.add('mob');let w0=0;
 try{Object.defineProperty(window,'devicePixelRatio',{configurable:true,get:()=>1.25});}catch{}
 const cabe=()=>{if(/INPUT|TEXTAREA/.test(document.activeElement?.tagName||''))return;const a=innerWidth/innerHeight;if(!(a>0))return;const w=a<1?430:Math.max(1280,Math.round(ALTURA*a));if(Math.abs(w-w0)<6)return;w0=w;vp.content='width='+w+',maximum-scale=1,user-scalable=no';};
 cabe();addEventListener('resize',cabe);addEventListener('orientationchange',()=>setTimeout(cabe,250));
 document.addEventListener('gesturestart',e=>e.preventDefault());document.addEventListener('contextmenu',e=>e.preventDefault());
 // no iPhone o volume do <audio> é fixo e o som só sai depois de um toque: aqui tudo passa pelo WebAudio
 const AC=window.AudioContext||window.webkitAudioContext;if(!AC||location.protocol==='file:')return;const ac=new AC(),dados={},pega=u=>dados[u]||(dados[u]=fetch(u).then(r=>r.arrayBuffer()).then(b=>new Promise((s,n)=>ac.decodeAudioData(b,s,n))));
 class Som{constructor(u){this.u=u;this.loop=false;this.paused=true;this._v=1;this._t=0;this.n=0;}
  get volume(){return this._v;}set volume(v){this._v=v;if(this.g)this.g.gain.value=v;}
  get currentTime(){return this._t;}set currentTime(t){this._t=t;if(!this.paused&&this.loop){this.pause();this._t=t;this.play();}}
  cloneNode(){const a=new Som(this.u);a.loop=this.loop;return a;}
  play(){if(!this.paused)return Promise.resolve();this.paused=false;const n=++this.n;return pega(this.u).then(b=>{if(n!==this.n||this.paused)return;const s=this.s=ac.createBufferSource(),g=this.g=ac.createGain();s.buffer=b;s.loop=this.loop;g.gain.value=this._v;s.connect(g);g.connect(ac.destination);this.i=ac.currentTime-this._t;s.onended=()=>{if(this.s===s&&!this.loop)this.paused=true;};s.start(0,this._t%b.duration);});}
  pause(){if(this.paused)return;this.paused=true;this.n++;if(this.s){this._t=Math.max(0,ac.currentTime-this.i);try{this.s.stop();}catch{}this.s=null;}}}
 window.Audio=Som;const acorda=()=>{if(ac.state!=='running')ac.resume().catch(()=>{});};['touchend','click'].forEach(k=>document.addEventListener(k,acorda,true));
 document.addEventListener('visibilitychange',()=>{if(document.hidden)ac.suspend().catch(()=>{});else acorda();});})();
