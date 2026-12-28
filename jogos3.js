/* Cap. III · os dois jogos: A MÃO NO OMBRO (postura) e GUARDAR O ROSTO (portão).
   As regras ficam separadas do desenho. Quem chama é o sonho.js, que entrega o som, os textos e o que fazer no fim. */
(function () {
'use strict';
/* A MÃO NO OMBRO · só as regras (sem desenho). Ângulos em graus; x = inclinação da lâmina fora do meio do arco */
function Ombro(sorte) {
  const rnd = sorte || Math.random, S = {
    fase: 'aula', aula: 0, etapa: 0, luz: 0, x: 24, v: 0, c: 14, R: 13, mao: false, p: 0, t: 0, tremor: 0, dica: 'puxa',
    quedas: 0, voltas: 0, toques: 0, seg: 0, sozinha: 0, caindo: 0, respiro: 0, ev: [], fim: false,
  };
  const CAI = 36, META = [1, 1, 1];
  let prox = 2.2, bolsa = [], pico = 0, chute = 0, livre = 0, esperaT = 0, ajuda = 1, segura = 0, fimT = 0, feitos3 = 0, bloq = 0, total2 = 0, total1 = 0;
  const diz = (e) => S.ev.push(e);
  const tira = () => { if (!bolsa.length) { bolsa = (S.etapa === 0 ? [.6, 1.3, .82, 1.35, .72] : [.88, 1.35, .75, .9, 1.42]).slice(); for (let i = bolsa.length - 1; i > 0; i--) { const j = (rnd() * (i + 1)) | 0; [bolsa[i], bolsa[j]] = [bolsa[j], bolsa[i]]; } } return bolsa.pop(); };
  const K = 3, empurra = (q, s) => { chute = { q, s, em: .55 }; pico = 0; };
  function anda(dt, em) {
    if (S.fim) return; S.t += dt; if (bloq > 0) { bloq -= dt; if (!em.mao) bloq = 0; } let m = !!em.mao && bloq <= 0; if (segura > 9) { bloq = 3.5; m = false; diz('tira'); } if (m && !S.mao) S.toques++; if (!m && S.mao) S.v *= .35; S.mao = m; S.p = m ? Math.max(-1, Math.min(1, em.p || 0)) : 0;
    segura = m ? segura + dt : 0; livre = m ? 0 : livre + dt; if (m) S.seg += dt;
    // ---- queda: a ponta desce, ela levanta de novo, e nada pega ninguém nesse tempo
    if (S.caindo > 0) { S.caindo -= dt; if (S.caindo <= 0) { S.x = 0; S.v = 0; S.respiro = 1.8; prox = 2.6; chute = 0; } return; }
    if (S.respiro > 0) S.respiro -= dt;
    // ---- o meio do arco: parado na 1ª etapa; nas outras ela move a lâmina devagar
    const alvo = S.fase === 'aula' || S.etapa === 0 ? 14 : 25 - 12 * Math.cos((S.te = (S.te || 0) + (m ? .4 : 1) * dt) * (S.etapa === 2 ? .95 : .72));
    S.c += (alvo - S.c) * Math.min(1, dt * 3);
    const A = S.fase === 'aula', fora = Math.abs(S.x) > S.R;
    // ---- o tranco: treme meio segundo antes
    S.tremor = Math.max(0, S.tremor - dt * 1.6);
    if (chute) { S.tremor = 1; chute.em -= dt; if (chute.em <= 0) { S.v += chute.s * chute.q * S.R * 1.732 / .655; chute = 0; } }
    // ---- a lâmina
    let a;
    if (m) a = -7 * S.v + 235 * S.p * (S.p * S.x > 0 ? .35 : 1) - 7 * S.x;
    else if (!fora) a = -K * S.x - 1.0 * S.v;
    else a = Math.sign(S.x) * 9 * (.6 + (Math.abs(S.x) - S.R) / 18) - .9 * S.v;
    const congela = A && !m && (S.aula === 0 || (S.aula === 3 && Math.abs(S.x) > S.R + 7));
    if (congela) { S.v = 0; a = 0; }
    S.v += a * dt; S.x += S.v * dt; pico = Math.max(pico, Math.abs(S.x));
    if (m) S.x = Math.max(-S.R - 24, Math.min(S.R + 24, S.x)), pico = 0;
    if (S.fase === 'so' || (A && !m && (S.aula === 1 || S.aula === 2))) { const l = S.R * .985; if (Math.abs(S.x) > l) { S.x = Math.sign(S.x) * l; S.v = 0; } }
    // ---- aula: uma coisa por vez, e nada corre
    if (A) {
      if (S.aula === 0) { S.dica = 'puxa'; if (m && Math.abs(S.x) < 9) { S.aula = 1; S.dica = 'solta'; } }
      else if (S.aula === 1) { S.dica = m ? 'solta' : livre > .5 ? 'luz' : 'solta'; if (!m) { S.luz = Math.min(.1, S.luz + dt * .03); if (livre > 3.4 || (total1 += dt) > 7) { S.aula = 2; S.dica = 'arco'; empurra(.8, 1); esperaT = 0; } } }
      else if (S.aula === 2) { esperaT += dt; total2 += dt; if (!m && !chute && (esperaT > 3.6 || total2 > 7) && Math.abs(S.x) < S.R * .5) { S.aula = 3; S.dica = ''; esperaT = 0; } else if (m) esperaT = Math.min(esperaT, 2.4); }
      else { esperaT += dt; if (esperaT > 1.2 && !S.saiu) { S.saiu = 1; empurra(1.5, 1); } if (S.saiu && S.x > S.R + 2) { S.dica = 'fora'; S.saiu = 2; } if (S.saiu === 1 && !chute && m) S.saiu = 2; if (S.saiu === 2 && m && Math.abs(S.x) < S.R * .6) { S.fase = 'jogo'; S.dica = 'vai'; prox = 3; diz('vai'); } }
      return;
    }
    // ---- sem a mão, até o fim
    if (S.fase === 'so') {
      S.dica = m ? 'deixa' : 'so'; if (m) return; fimT += dt; S.sozinha = Math.min(1, fimT / 12);
      if ((feitos3 === 0 && fimT > 2.4) || (feitos3 === 1 && fimT > 7)) { empurra(feitos3 ? .97 : .88, feitos3 ? 1 : -1); feitos3++; }
      if (S.sozinha >= 1 && Math.abs(S.x) < S.R * .3) { S.fim = true; diz('fim'); } return;
    }
    if (S.dica === 'vai' && S.t0 === undefined) S.t0 = S.t; if (S.dica === 'vai' && S.t - S.t0 > 4) S.dica = '';
    if (segura > 4) S.dica = 'solta'; else if (S.dica === 'solta' && !m) S.dica = '';
    if (S.dica === 'chao' && S.respiro <= 0) S.dica = '';
    // ---- luz: só quando ela segura sozinha, dentro do arco
    if (!m && !fora) {
      S.luz += dt * .034;
      if (pico > S.R * .5 && !chute && Math.abs(S.x) < S.R * .22 && Math.abs(S.v) < S.R) { pico = 0; S.luz += .1; S.voltas++; S.R = Math.min(22, S.R + .7); diz('volta'); }
      if (!chute && Math.abs(S.x) < S.R * .3 && livre > .9) { prox -= dt; if (prox <= 0) { empurra(tira() * ajuda, rnd() < .68 ? 1 : -1); prox = 3.4 + rnd() * 1.4; } }
    }
    if (Math.abs(S.x) > S.R + CAI) { // foi ao chão
      S.quedas++; S.lado = Math.sign(S.x); S.luz = Math.max(0, S.luz - .2); S.caindo = 2.2; S.dica = 'chao'; chute = 0; pico = 0; ajuda = Math.max(.6, ajuda * .92); S.R = Math.min(24, S.R + 1.2); diz('chao');
    }
    if (S.luz >= META[S.etapa] && !fora && !chute) { S.etapa++; S.luz = 0; prox = 3; bolsa = []; diz('etapa'); if (S.etapa >= 2) { S.fase = 'so'; S.dica = 'so'; S.R = Math.max(S.R, 18); } }
  }
  return { S, anda, CAI };
}

/* GUARDAR O ROSTO · só as regras. V = o que se vê; N = nitidez.
   O dedo SEMPRE traz o rosto de volta. O que se perde são os traços: cada volta vem menos nítida. */
function Lembra(sorte) {
  const rnd = sorte || Math.random, W = 48, H = 27, V = new Float32Array(W * H).fill(1), N = new Float32Array(W * H).fill(1), Q = new Float32Array(W * H), P = new Float32Array(W * H), foi = new Uint8Array(W * H);
  const S = { W, H, V, N, t: 0, seg: 0, resto: 1, nit: 1, fim: false, parte: null }, f = [0, 0, 0].map(() => rnd() * 6); let tot = 0, vazio = 0;
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const x = (i + .5) / W, y = (j + .5) / H, k = j * W + i, d = Math.hypot((x - .5) / .2, (y - .52) / .46);
    P[k] = Math.max(0, 1 - d * .8); tot += P[k];
    Q[k] = 1 / Math.max(3, 8.5 - d * 2.6 + 1.7 * (Math.sin(x * 17 + f[0]) + Math.sin(y * 13 + f[1]) + Math.sin((x + y) * 21 + f[2]))); }
  const zonas = { olhos: [.5, .42], boca: [.5, .68], cabelo: [.5, .13] }, soma = { olhos: 0, boca: 0, cabelo: 0 };
  function anda(dt, u, v) {
    if (S.fim) return; S.t += dt; const toca = u != null, tarde = Math.max(0, S.t - 16); let m = 0, nt = 0;
    if (toca) { S.seg += dt; let b = null, bd = .2; for (const z in zonas) { const d = Math.hypot(u - zonas[z][0], (v - zonas[z][1]) * .56); if (d < bd) { bd = d; b = z; } } if (b) { soma[b] += dt; S.parte = Object.keys(soma).sort((a, c) => soma[c] - soma[a])[0]; } }
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const k = j * W + i; let w = 0;
      if (toca) { const d = Math.hypot((i + .5) / W - u, ((j + .5) / H - v) * .56) / .13; w = d < 1 ? Math.min(1, (1 - d * d) * 1.6) : 0; }
      if (w > .02) { V[k] += (1 - V[k]) * Math.min(1, dt * 9 * w); if (V[k] > .6) foi[k] = 0; }
      V[k] = Math.max(0, V[k] - dt * Q[k] * (1 - w) * (1 + tarde / 12));
      if (V[k] < .12 && !foi[k]) { foi[k] = 1; N[k] *= .5; }                       // sumiu de vez: volta menos nítida
      N[k] = Math.max(0, N[k] - dt * (.012 + tarde * .0055));                      // e a noite leva o resto
      m += V[k] * P[k]; nt += N[k] * P[k]; }
    S.resto = m / tot; S.nit = nt / tot; vazio = S.resto < .05 ? vazio + dt : 0;
    if (vazio > 1.2 || S.nit < .02) S.fim = true;
  }
  return { S, anda };
}


// ================================================================ o que os dois usam
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k,rad=Math.PI/180,BL=300;
const K={'puxa': 'j3Puxa', 'solta': 'j3Solta', 'luz': 'j3Luz', 'arco': 'j3Arco', 'fora': 'j3Fora', 'vai': 'j3Vai', 'chao': 'j3Chao', 'tras': 'j3Tras', 'so': 'j3So', 'deixa': 'j3Deixa', 'arma': 'posturaDica', 'rosto': 'rostoDica'};
let cv=null,cx=null,W=0,H=0,D=1,U=(k)=>k,elD=null,dicaK='',lento=0;
const im={},ARQ={corpo:'postura/laura-corpo.webp',braco:'postura/laura-braco.webp',mao:'postura/mao-ombro.webp',fundo:'postura/quarto-noite.webp',rosto:'rosto-menina.jpg'};
const pega=(k)=>im[k]&&im[k].p||(im[k]=new Image(),im[k].p=new Promise((ok,no)=>{im[k].onload=()=>ok();im[k].onerror=()=>{const e=im[k];delete im[k];no(e)};im[k].src='assets/images/'+ARQ[k]}));
const carrega=(ks)=>Promise.all(ks.map(pega));
function tam(){D=clamp(devicePixelRatio||1,1.5,2)*(lento?.62:1);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D}
function dica(k){if(k===dicaK)return;dicaK=k;if(k)elD.textContent=U(K[k]);elD.classList.toggle('on',!!k)}
// o som usa o motor do capítulo; o sopro da lâmina segue a velocidade dela
const A={s:null,c:null,wg:null,
 liga(som){this.s=som;this.solta();const c=som.ctx;if(!c||!som.on||!som.ruido)return;this.c=c;const s=this.src=c.createBufferSource(),f=this.wf=c.createBiquadFilter(),w=this.wg=c.createGain();s.buffer=som.ruido;s.loop=true;f.type='bandpass';f.Q.value=2.4;f.frequency.value=500;w.gain.value=0;s.connect(f);f.connect(w);w.connect(som.fx);s.start()},
 solta(){if(this.src){try{this.src.stop();this.wg.disconnect()}catch(e){}}this.src=this.wg=this.c=null},
 brilho(k=1){[1318,1760,2637].forEach((f,i)=>this.s.tom(f*k,2.2,.026,'sine',i*.08))},
 chao(){[523,811,1270,2140,3310].forEach((f,i)=>this.s.tom(f,1.5-i*.2,[.09,.07,.05,.035,.018][i],'triangle'));this.s.tom(70,.3,.3)},
 mao(){this.s.tom(92,.16,.2);this.s.trecho('assets/audio/sfx/passo-armadura.mp3',.05,.4,.3)},
 vidro(){this.s.arq('assets/audio/sfx/vidro-dedo.mp3',.4)}};
const po=Array.from({length:42},()=>({x:Math.random(),y:Math.random(),s:Math.random(),f:Math.random()*6}));
function poeira(t,q=1){for(const p of po){p.y-=(.00006+p.s*.0001)*q;p.x+=Math.sin(t/3000+p.f)*.0001;if(p.y<-.02)p.y=1.02;const a=(.1+.3*(Math.sin(t/900+p.f)*.5+.5));cx.fillStyle=p.s>.6?`rgba(240,205,140,${a})`:`rgba(190,210,240,${a*.8})`;cx.beginPath();cx.arc(p.x*W,p.y*H,.6+p.s*1.3,0,7);cx.fill()}}

// ================================================================ 1 · A MÃO NO OMBRO
const J1={g:null,em:{mao:false,p:0},x0:0,
 abre(){this.g=Ombro();this.em={mao:false,p:0};this.vis=0;this.pv=0;this.mv=0;this.bri=0;this.fa=[];this.rec=0;this.armaT=0;this.av=0;this.ac=0;this.lv=0;this.fimT=0;this.cai=0;this.tecla={};this.gv=this.sv=0;this.brl=1;this.acabou=false},
 geo(){const em=W<H*.8,h=Math.min(H*(W>H?.78:.64),em?(W+8)*1.155:9999,640),k=h/664,fy=H*(W>H?.95:.86),fx=em?W-2-574*k:W*.5-240*k;return{k,fx,fy:fy-660*k}},
 // sprite -> corpo: a inclinação do tronco vem da mão
 baixo(e){const s=this.lam,{clientX:x,clientY:y}=e;
  if(s){const dx=s[2]-s[0],dy=s[3]-s[1],t=clamp(((x-s[0])*dx+(y-s[1])*dy)/(dx*dx+dy*dy),0,1),d=Math.hypot(x-s[0]-t*dx,y-s[1]-t*dy);if(d<20&&this.g.S.fase!=='aula'){this.rec=1.1;this.armaT=1.8;this.aoTocar();return}}
  this.x0=x;this.em.mao=true;this.em.p=0},
 move(e){if(this.em.mao&&this.x0!=null)this.em.p=clamp((e.clientX-this.x0)/clamp(W*.2,56,110),-1,1)},
 cima(){this.em.mao=false;this.em.p=0},
 tk(e,on){const k=e.key;if(!['ArrowLeft','ArrowRight',' '].includes(k))return;e.preventDefault();this.tecla[k]=on;const l=this.tecla.ArrowLeft?-1:0,r=this.tecla.ArrowRight?1:0;this.em.mao=!!(l||r||this.tecla[' ']);this.em.p=l+r},
 quadro(dt,t){const g=this.g,S=g.S,antes=S.mao;for(let n=Math.max(1,Math.round(dt*120)),i=0;i<n;i++)g.anda(dt/n,this.em);
  for(const e of S.ev.splice(0)){if(e==='volta'){A.brilho();this.bri=1}else if(e==='chao'){this.cai=2.2;this.aoCair();if(S.lado>0)setTimeout(()=>A.chao(),480);navigator.vibrate&&navigator.vibrate(60)}else if(e==='etapa'){A.brilho(1.2);this.bri=1.6}else if(e==='fim'){this.fimT=.01;A.brilho(1.33)}}
  if(S.mao&&!antes)A.mao();
  this.armaT=Math.max(0,this.armaT-dt);this.rec=Math.max(0,this.rec-dt);this.bri=Math.max(0,this.bri-dt*.9);
  if(this.fimT){this.fimT+=dt;dica('');if(this.fimT>1.1&&!this.acabou){this.acabou=true;this.aoFim()}}
  else dica(this.armaT>0?'arma':S.dica==='chao'&&S.lado<0?'tras':S.dica);
  const alvo=(S.mao&&S.fase!=='x')?1:0;this.mv=lerp(this.mv,alvo,1-Math.exp(-dt*9));this.pv=lerp(this.pv,S.mao?S.p:0,1-Math.exp(-dt*7));
  if(A.wg&&A.c){A.wg.gain.setTargetAtTime(clamp(Math.abs(S.v)/70,0,1)*.05,A.c.currentTime,.05);A.wf.frequency.setTargetAtTime(380+Math.abs(S.v)*14,A.c.currentTime,.05)}
  // ângulo mostrado; na queda a ponta vai ao chão e volta
  let ang=S.c+S.x;if(this.cai>0){this.cai-=dt;const q=2.2-this.cai,f=q<.5?Math.pow(q/.5,2):q<1.1?1:1-(q-1.1)/1.1,s=f*f*(3-2*f);const de=q<1.1?S.c+S.lado*(S.R+36):S.c;ang=lerp(de,S.lado>0?152:S.c-S.R-48,s)}
  this.ang=ang;this.lv=lerp(this.lv,S.fase==='aula'?S.luz/3:S.fase==='so'?(2+S.sozinha)/3:(S.etapa+Math.min(1,S.luz))/3,1-Math.exp(-dt*3));
  this.desenha(t,dt,S)},
 desenha(t,dt,S){const{k,fx,fy}=this.geo(),L=this.lv;cx.setTransform(D,0,0,D,0,0);
  // fundo: a janela e a vela ficam à direita, de onde vem a luz
  const b=im.fundo,bs=Math.max(W/b.width,H/b.height)*1.04,bw=b.width*bs,bh=b.height*bs,bx=clamp(W*.72-bw*.79,W-bw,0),by=(H-bh)*.5;cx.globalAlpha=1;cx.fillStyle='#04060c';cx.fillRect(0,0,W,H);cx.globalAlpha=.8;cx.drawImage(b,bx,by,bw,bh);cx.globalAlpha=1;
  const vx=bx+bw*.842,vy=by+bh*.47,fl=.85+.1*Math.sin(t/130)+.07*Math.sin(t/57);let g=cx.createRadialGradient(vx,vy,0,vx,vy,H*.5);g.addColorStop(0,`rgba(255,180,90,${.34*fl})`);g.addColorStop(1,'rgba(255,150,60,0)');cx.globalCompositeOperation='lighter';cx.fillStyle=g;cx.fillRect(0,0,W,H);
  // o risco branco: a vela na lâmina, devolvida na parede
  const lum=.1+.55*L+this.bri*.35;if(W>H){const rx=W*(.40-(this.ang-14)*.0075),ry=H*.13;cx.save();cx.translate(rx,ry);cx.rotate(-.32+(this.ang-14)*.006);g=cx.createLinearGradient(-W*.34,0,W*.34,0);g.addColorStop(0,'rgba(235,242,255,0)');g.addColorStop(.5,`rgba(240,245,255,${lum*.3})`);g.addColorStop(1,'rgba(235,242,255,0)');cx.fillStyle=g;for(const w of[14,6,2]){cx.globalAlpha=w===2?1:.3;cx.beginPath();cx.ellipse(0,0,W*.34,w,0,0,7);cx.fill()}cx.restore()}
  cx.globalAlpha=1;cx.globalCompositeOperation='source-over';
  // chão
  const fyb=fy+657*k;g=cx.createLinearGradient(0,fyb-90*k,0,H);g.addColorStop(0,'rgba(3,5,10,0)');g.addColorStop(1,'rgba(3,5,10,.75)');cx.fillStyle=g;cx.fillRect(0,fyb-90*k,W,H);
  for(const[x,w]of[[24,44],[322,58],[175,195]]){g=cx.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(0,0,0,${w>100?.42:.75})`);g.addColorStop(1,'rgba(0,0,0,0)');cx.save();cx.translate(fx+x*k,fyb-2*k);cx.scale(w*k,(w>100?15:8)*k);cx.fillStyle=g;cx.beginPath();cx.arc(0,0,1,0,7);cx.fill();cx.restore()}
  // tronco: inclina com a mão, com o peso e com o tremor
  const peso=clamp((this.ang-S.c)/60,-.6,1.2),tre=S.tremor*1.3+(Math.abs(S.x)>S.R?.7:0),jx=Math.sin(t/21)*tre+Math.sin(t/33)*tre*.6,sh=this.pv*13+peso*12+jx*.5+Math.sin(t/1500)*1.2;
  const ar=(clamp((this.ang-18)*.3,-9,15)+Math.max(0,this.ang-90)*.26)*rad,ox=218,oy=321,px=312,py=325;
  const base=()=>{cx.setTransform(D*k,0,0,D*k,D*fx,D*fy);cx.transform(1,0,-sh/664,1,sh,0)};
  const braco=()=>{base();cx.translate(ox,oy);cx.rotate(ar+jx*.004);cx.translate(-ox,-oy)};
  
  // onde está o punho, na tela
  braco();const m=cx.getTransform(),PX=(m.a*px+m.c*py+m.e)/D,PY=(m.b*px+m.d*py+m.f)/D,Z=BL*k,a0=(this.ang+jx*.25)*rad;
  this.arco(PX,PY,Z,S,t,dt);
  this.brl=lerp(this.brl==null?1:this.brl,S.mao?.28:1,1-Math.exp(-dt*6));this.espada(PX,PY,k,a0,L,t,!S.mao&&Math.abs(S.x)<=S.R&&this.cai<=0&&!this.fimT);this.lam=[PX+Math.sin(a0)*30*k,PY-Math.cos(a0)*30*k,PX+Math.sin(a0)*Z,PY-Math.cos(a0)*Z];
  // a mão por cima do cabo; o antebraço entra na manga
  braco();cx.drawImage(im.braco,0,142,355.6,521.3);base();cx.drawImage(im.corpo,0,142,355.6,521.3);
  // luz da lâmina no rosto
  if(L>.02){cx.setTransform(D,0,0,D,0,0);cx.globalCompositeOperation='lighter';g=cx.createRadialGradient(PX,PY-60*k,0,PX,PY-60*k,210*k);g.addColorStop(0,`rgba(255,226,170,${.13*L+this.bri*.09})`);g.addColorStop(1,'rgba(255,220,160,0)');cx.fillStyle=g;cx.fillRect(0,0,W,H);cx.globalCompositeOperation='source-over'}
  // a manopla
  base();const mv=this.mv,so=S.fase==='so'&&!S.mao,off=1-mv,rx=this.rec>0?Math.sin((1.1-this.rec)/1.1*Math.PI):0,gh=170,gw=gh*1138/982,hx=149+this.pv*9-off*(so?170:58)+rx*70,hy=292-off*(so?90:40)+rx*26;cx.globalAlpha=clamp(mv+(so?.0:.5)+rx,0,1);cx.save();cx.translate(hx,hy);cx.rotate(.05*this.pv-off*.12);cx.shadowColor='rgba(0,0,0,.65)';cx.shadowBlur=16*k*D;cx.shadowOffsetY=6*k*D;cx.drawImage(im.mao,-gw*.80,-gh*.93,gw,gh);cx.restore();cx.globalAlpha=1;
  this.guia(S,t,k,fx,fy,dt);
  cx.setTransform(D,0,0,D,0,0);poeira(t);
  // perigo: a borda fecha em volta dela
  const pe=S.fase==='jogo'&&!S.mao?clamp((Math.abs(S.x)-S.R)/30,0,1):0;g=cx.createRadialGradient(W/2,H*.55,Math.min(W,H)*.4,W/2,H*.55,Math.max(W,H)*.72);g.addColorStop(0,'rgba(2,3,8,0)');g.addColorStop(1,`rgba(2,3,8,${.72+pe*.25})`);cx.fillStyle=g;cx.fillRect(0,0,W,H)},
 arco(x,y,Z,S,t,dt){cx.setTransform(D,0,0,D,0,0);const r=Z*1.055,m=-90*rad,a=m+(S.c-S.R)*rad,b=m+(S.c+S.R)*rad,f=Math.abs(S.x)/S.R,fora=f>1,vis=this.cai>0?.25:1;this.ac=lerp(this.ac,fora?1:0,1-Math.exp(-dt*8));const c=(q)=>`rgba(${lerp(238,226,this.ac)|0},${lerp(205,84,this.ac)|0},${lerp(135,66,this.ac)|0},${q*vis})`;
  cx.lineCap='round';for(const[w,q]of[[11,.12],[5,.22],[1.8,.95]]){cx.lineWidth=w;cx.strokeStyle=c(q);cx.beginPath();cx.arc(x,y,r,a,b);cx.stroke()}
  cx.globalAlpha=.07*vis;cx.fillStyle=c(1);cx.beginPath();cx.moveTo(x,y);cx.arc(x,y,r,a,b);cx.closePath();cx.fill();cx.globalAlpha=1;
  for(const[e,s]of[[a,-1],[b,1]]){const p=clamp((S.x*s/S.R-.55)/.45,0,1);cx.fillStyle=c(.95);cx.beginPath();cx.arc(x+Math.cos(e)*r,y+Math.sin(e)*r,3.4+p*4,0,7);cx.fill()}},
 espada(x,y,k,a,L,t,sobe){const BR=this.brl;cx.setTransform(D,0,0,D,0,0);cx.translate(x,y);cx.rotate(a);cx.scale(k,k);
  // lâmina reta, da mesma família da espada das outras imagens
  const y0=-31,yt=-BL,w=11;const lam=()=>{cx.beginPath();cx.moveTo(-w,y0);cx.lineTo(-w*.72,yt+34);cx.lineTo(0,yt);cx.lineTo(w*.72,yt+34);cx.lineTo(w,y0);cx.closePath()};
  cx.save();cx.shadowColor='rgba(0,0,0,.6)';cx.shadowBlur=8*D*k;let g=cx.createLinearGradient(-w,0,w,0);g.addColorStop(0,'#6d7787');g.addColorStop(.42,'#b9c1cc');g.addColorStop(.5,'#59616e');g.addColorStop(.56,'#8d95a1');g.addColorStop(1,'#dcd3c2');lam();cx.fillStyle=g;cx.fill();cx.restore();
  const larg=(y)=>y>yt+34?w*(1-.28*(y0-y)/(y0-yt-34)):w*.72*Math.max(0,(y-yt)/34),meia=(yl)=>{cx.beginPath();cx.moveTo(-w,y0);if(yl<yt+34)cx.lineTo(-w*.72,yt+34);const q=larg(yl);cx.lineTo(-q,yl);cx.lineTo(q,yl);if(yl<yt+34)cx.lineTo(w*.72,yt+34);cx.lineTo(w,y0);cx.closePath();cx.fill()};g=cx.createLinearGradient(0,y0,0,yt);g.addColorStop(0,'rgba(40,30,20,.35)');g.addColorStop(.25,'rgba(10,14,24,.08)');g.addColorStop(1,'rgba(10,14,24,.42)');cx.fillStyle=g;lam();cx.fill();cx.fillStyle='rgba(18,22,30,.45)';cx.fillRect(-2.2,yt+80,4.4,y0-yt-80);
  // a luz que ela conquistou, do guarda-mão até a ponta
  if(L>.003){const yl=lerp(y0,yt,L);cx.globalCompositeOperation='lighter';cx.globalAlpha=BR;g=cx.createLinearGradient(0,y0,0,yl);g.addColorStop(0,'rgba(255,176,92,.16)');g.addColorStop(.75,'rgba(255,196,120,.24)');g.addColorStop(1,'rgba(255,222,170,.5)');cx.fillStyle=g;meia(yl);g=cx.createLinearGradient(-w,0,w,0);g.addColorStop(0,'rgba(255,200,120,.05)');g.addColorStop(.62,'rgba(255,214,150,.18)');g.addColorStop(.86,'rgba(255,240,210,.95)');g.addColorStop(1,'rgba(255,220,160,.35)');cx.fillStyle=g;meia(yl);cx.globalCompositeOperation='source-over';cx.globalAlpha=1}
  if(L>.003){const yl=lerp(y0,yt,L);cx.globalCompositeOperation='lighter';if(sobe)for(let i=0;i<9;i++){const f=(t/1500+i/9)%1,yy=lerp(y0+4,yl-14,f);cx.fillStyle=`rgba(255,236,190,${Math.sin(f*3.14)*.95})`;cx.beginPath();cx.arc(Math.sin(i*2.3+f*7)*(w+6),yy,1.5+(i%3)*.7,0,7);cx.fill()}cx.globalAlpha=BR;for(const[r,q]of[[22,.05+this.bri*.12]]){g=cx.createLinearGradient(-r,0,r,0);g.addColorStop(0,'rgba(255,205,130,0)');g.addColorStop(.5,`rgba(255,215,150,${q})`);g.addColorStop(1,'rgba(255,205,130,0)');cx.fillStyle=g;cx.fillRect(-r,yl,2*r,y0-yl)}g=cx.createRadialGradient(0,yl,0,0,yl,17+this.bri*26);g.addColorStop(0,'rgba(255,240,205,.85)');g.addColorStop(1,'rgba(255,220,160,0)');cx.fillStyle=g;cx.fillRect(-60,yl-60,120,120);cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}
  // guarda-mão, cabo e pomo
  g=cx.createLinearGradient(-7,0,7,0);g.addColorStop(0,'#0c0a0b');g.addColorStop(.65,'#3b302b');g.addColorStop(1,'#171213');cx.fillStyle=g;cx.fillRect(-6,-28,12,62);cx.strokeStyle='rgba(0,0,0,.5)';cx.lineWidth=1.4;for(let q=-24;q<32;q+=5){cx.beginPath();cx.moveTo(-6,q);cx.lineTo(6,q+2);cx.stroke()}
  g=cx.createLinearGradient(0,-37,0,-25);g.addColorStop(0,'#cfd4da');g.addColorStop(.45,'#7a818c');g.addColorStop(1,'#2b2f38');cx.fillStyle=g;cx.beginPath();cx.moveTo(-9,-35);cx.lineTo(-38,-33.5);cx.lineTo(-45,-37);cx.lineTo(-45,-25);cx.lineTo(-38,-28);cx.lineTo(-9,-26);cx.lineTo(9,-26);cx.lineTo(38,-28);cx.lineTo(45,-25);cx.lineTo(45,-37);cx.lineTo(38,-33.5);cx.lineTo(9,-35);cx.closePath();cx.fill();cx.fillStyle='rgba(255,214,160,.35)';cx.fillRect(9,-34.6,30,1.4);
  g=cx.createRadialGradient(4,39,1,0,42,12);g.addColorStop(0,'#e4e2de');g.addColorStop(.55,'#7d828b');g.addColorStop(1,'#23262d');cx.fillStyle=g;cx.beginPath();cx.arc(0,42,11,0,7);cx.fill();g=cx.createRadialGradient(1,41,0,0,42,6);g.addColorStop(0,'#e9cf94');g.addColorStop(1,'#7a5f33');cx.fillStyle=g;cx.beginPath();cx.arc(0,42,5.6,0,7);cx.fill()},
 guia(S,t,k,fx,fy,dt){const E0=W<H*.8,qs=S.mao&&Math.abs(S.x)<S.R*.62&&!this.fimT?1:0;this.sv=lerp(this.sv||0,qs,1-Math.exp(-dt*(qs?5:10)));
  if(this.sv>.03){const x=E0?W*.5:fx+16*k,y=E0?H*.925:fy+350*k,p=(t/1100)%1,q=this.sv;cx.setTransform(D,0,0,D,0,0);cx.globalCompositeOperation='lighter';cx.lineCap='round';cx.lineJoin='round';cx.lineWidth=2.5;cx.strokeStyle=`rgba(255,226,170,${(1-p)*.8*q})`;cx.setLineDash([7,9]);cx.beginPath();cx.arc(x,y,14+p*30,0,7);cx.stroke();cx.setLineDash([]);const yy=y-26-p*16;cx.lineWidth=4;cx.strokeStyle=`rgba(255,226,170,${Math.sin(p*3.14)*q})`;cx.beginPath();cx.moveTo(x-13,yy+11);cx.lineTo(x,yy-3);cx.lineTo(x+13,yy+11);cx.moveTo(x,yy-1);cx.lineTo(x,yy+26);cx.stroke();cx.globalCompositeOperation='source-over'} // para onde puxar: seta e faíscas junto do ombro, antes do erro
  const pede=(S.dica==='puxa'||S.dica==='fora'||(S.fase==='jogo'&&Math.abs(S.x)>S.R))&&this.cai<=0,s=-Math.sign(S.x),em=W<H*.8,x=em?W*.5:fx+150*k,y=em?H*.925:fy+283*k;this.gv=lerp(this.gv||0,pede?1:0,1-Math.exp(-dt*(pede?7:18)));if(this.gv<.02)return;cx.setTransform(D,0,0,D,0,0);cx.globalCompositeOperation='lighter';const p=(t/900)%1;
  if(!S.mao){cx.strokeStyle=`rgba(255,214,140,${.9*(1-p)*this.gv})`;cx.lineWidth=2.5;cx.beginPath();cx.arc(x,y,(16+p*26),0,7);cx.stroke();cx.fillStyle=`rgba(255,214,140,${.28*this.gv})`;cx.beginPath();cx.arc(x,y,13,0,7);cx.fill()}
  const cor=`rgba(255,220,150,${.95*this.gv})`,q=(t/700)%1;cx.strokeStyle=cor;cx.lineWidth=4;cx.lineCap='round';cx.lineJoin='round';const yy=y-0,xa=x+s*(40+q*10);cx.beginPath();cx.moveTo(xa,yy);cx.lineTo(xa+s*52,yy);cx.moveTo(xa+s*36,yy-15);cx.lineTo(xa+s*53,yy);cx.lineTo(xa+s*36,yy+15);cx.stroke();
  for(let i=0;i<7;i++){const f=(t/1100+i/7)%1;cx.fillStyle=`rgba(255,226,160,${(1-f)*.8*this.gv})`;cx.beginPath();cx.arc(x+s*(20+f*110),yy+Math.sin(i*2.4+f*5)*12,1.4+(1-f)*1.6,0,7);cx.fill()}cx.globalCompositeOperation='source-over'}};

// ================================================================ 2 · GUARDAR O ROSTO
const mk=document.createElement('canvas'),mn=document.createElement('canvas'),fc=document.createElement('canvas'),fd=document.createElement('canvas'),bor=[];
const J2={abre(){this.g=Lembra();this.u=null;this.ini=false;this.t=0;this.fimT=0;this.br=0;for(const c of[mk,mn]){c.width=48;c.height=27}for(const c of[fc,fd]){c.width=800;c.height=450}
  // o mesmo rosto, cada vez menos definido
  if(!bor.length)for(const n of[52,20]){const a=document.createElement('canvas');a.width=n;a.height=Math.round(n*9/16);const x=a.getContext('2d');x.imageSmoothingQuality='high';let p=im.rosto,w=p.width,h=p.height;while(w>n*2){const c=document.createElement('canvas');c.width=w=Math.max(n,w>>1);c.height=h=Math.max(a.height,h>>1);c.getContext('2d').drawImage(p,0,0,w,h);p=c}x.drawImage(p,0,0,a.width,a.height);const m=document.createElement('canvas');m.width=200;m.height=113;const z=m.getContext('2d');z.imageSmoothingQuality='high';z.drawImage(a,0,0,200,113);bor.push(m)}
  this.gota=0;this.acabou=false},
 geo(){const w=Math.max(W*(W<H?2.5:1.02),H*1.15*16/9*(W<H?.55:1)),h=w*9/16;return{w,h,x:W/2-w/2,y:H*.5-h*.5}},
 pos(e){const g=this.geo();this.u=[(e.clientX-g.x)/g.w,(e.clientY-g.y)/g.h]},
 baixo(e){this.ini=true;this.pos(e)},move(e){if(e.pointerType==='mouse'||e.buttons){this.ini=true;this.pos(e)}},cima(e){if(!e||e.pointerType!=='mouse')this.u=null},
 tk(e,on){const d={ArrowLeft:[-.05,0],ArrowRight:[.05,0],ArrowUp:[0,-.09],ArrowDown:[0,.09]}[e.key];if(!d&&e.key!==' ')return;e.preventDefault();if(!on)return;this.ini=true;const u=this.u||[.5,.45],z=d||[0,0];this.u=[clamp(u[0]+z[0],.3,.7),clamp(u[1]+z[1],.1,.9)]},
 grade(c,f){const m=c.getContext('2d'),d=m.createImageData(48,27);for(let k=0;k<48*27;k++)d.data[k*4+3]=255*clamp(f(k,(k%48)/47,(k/48|0)/26),0,1);m.putImageData(d,0,0)},
 quadro(dt,t){this.t+=dt;const S=this.g.S;if(!this.ini&&this.t>10)this.ini=true;if(this.ini)this.g.anda(Math.min(dt,.05),...(this.u||[null,null]));dica(!S.fim&&(!this.ini||S.t<7)?'rosto':'');
  if(this.u&&!S.fim){this.gota-=dt;if(this.gota<=0){this.gota=1.4;A.vidro()}}
  if(S.fim){this.fimT+=dt;if(!this.acabou){this.acabou=true;this.aoFim(S)}}
  cx.setTransform(D,0,0,D,0,0);let g=cx.createRadialGradient(W/2,H/2,0,W/2,H/2,Math.max(W,H)*.7);g.addColorStop(0,'#141e33');g.addColorStop(1,'#04060c');cx.fillStyle=g;cx.fillRect(0,0,W,H);
  const some=Math.max(0,1-this.fimT/2.2),p0=(t/3200)%1,e0=p0<.5?p0/.5:Math.max(0,1-(p0-.5)/.22),bo=(i,j)=>clamp(Math.min(i,1-i)*9,0,1)*clamp(Math.min(j*7,(1-j)*3.2),0,1);
  const demo=(i,j)=>{if(this.ini)return 1;const r=Math.hypot(i-.545,(j-.64)*.56)/.12;return 1-e0*Math.exp(-r*r)};
  // embaixo, o borrão; por cima, os traços que ele ainda lembra
  this.grade(mk,(k,i,j)=>S.V[k]*bo(i,j)*demo(i,j)*some);this.grade(mn,(k,i,j)=>S.V[k]*S.N[k]*S.N[k]*(3-2*S.N[k])*bo(i,j)*demo(i,j)*some);
  const q=this.geo(),pinta=(img,m,a)=>{const f=fc.getContext('2d');f.imageSmoothingEnabled=true;f.imageSmoothingQuality='high';f.globalCompositeOperation='copy';f.drawImage(img,0,0,800,450);f.globalCompositeOperation='destination-in';f.drawImage(m,0,0,800,450);cx.globalAlpha=a;cx.drawImage(fc,q.x,q.y,q.w,q.h);cx.globalAlpha=1};
  pinta(bor[1],mk,1);pinta(bor[0],mk,clamp(S.nit*1.6,0,1));pinta(im.rosto,mn,1);
  for(let i=0;i<9;i++){const x=W*(.5+.62*Math.sin(t/9000*(1+i*.13)+i*2.1)),y=H*(.5+.45*Math.cos(t/11000*(1+i*.1)+i*1.7)),r=Math.max(W,H)*(.22+.05*(i%4)),a=(.03+.05*(1-S.resto));g=cx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(170,190,222,${a})`);g.addColorStop(1,'rgba(170,190,222,0)');cx.fillStyle=g;cx.fillRect(0,0,W,H)}
  // onde o dedo passa há luz de vela: a resposta aparece na hora
  this.br=lerp(this.br,this.u&&!S.fim?1:0,1-Math.exp(-dt*9));if(this.u)this.ul=this.u;if(this.ul&&this.br>.02){const x=q.x+this.ul[0]*q.w,y=q.y+this.ul[1]*q.h,r=q.w*.155;cx.globalCompositeOperation='soft-light';g=cx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(255,214,150,${.6*this.br})`);g.addColorStop(.45,`rgba(255,206,142,${.34*this.br})`);g.addColorStop(1,'rgba(255,200,130,0)');cx.fillStyle=g;cx.fillRect(x-r,y-r,2*r,2*r);cx.globalCompositeOperation='lighter';g=cx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(255,206,140,${.055*this.br})`);g.addColorStop(1,'rgba(255,200,130,0)');cx.fillStyle=g;cx.fillRect(x-r,y-r,2*r,2*r);cx.globalCompositeOperation='source-over'}
  if(!this.ini){const z=clamp((p0-.42)/.36,0,1),x=q.x+q.w*(.545+.055*Math.sin(z*12.5)),y=q.y+q.h*(.56+.17*z);cx.strokeStyle=`rgba(255,220,150,${.95*Math.sin(z*3.14)})`;cx.lineWidth=2.5;cx.beginPath();cx.arc(x,y,20,0,7);cx.stroke()}
  S.fim||poeira(t,3)}};

// ================================================================ o laço
function roda(jogo,ov,opc){U=opc.U;dicaK='';lento=0;ov.innerHTML='<canvas class="j3-tela"></canvas><p class="j3-dica'+(jogo===J2?' baixo':'')+'"></p>'+(opc.html||'');cv=ov.querySelector('canvas');cx=cv.getContext('2d');elD=ov.querySelector('.j3-dica');tam();A.liga(opc.som);Object.assign(jogo,opc.ouve);jogo.abre();
 let raf=0,ult=performance.now(),vivo=true,soma=0,n=0;
 const laco=(t)=>{if(!vivo)return;const bruto=(t-ult)/1000,dt=clamp(bruto,0,.05);ult=t;if(bruto<.5&&n<90){soma+=bruto;n++;if(n===90&&soma/90>.030&&!lento){lento=1;tam()}}cx.save();jogo.quadro(dt,t);cx.restore();raf=requestAnimationFrame(laco)};
 const pd=(e)=>{e.preventDefault();opc.som.resume&&opc.som.resume();try{cv.setPointerCapture(e.pointerId)}catch(x){}jogo.baixo(e)},pm=(e)=>jogo.move(e),pu=(e)=>jogo.cima(e),kd=(e)=>{if(!e.repeat)jogo.tk(e,true);else if(['ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault()},ku=(e)=>jogo.tk(e,false),bl=()=>{if(jogo.tecla)jogo.tecla={};jogo.cima()},cm=(e)=>e.preventDefault();
 cv.addEventListener('pointerdown',pd);cv.addEventListener('pointermove',pm);cv.addEventListener('pointerup',pu);cv.addEventListener('pointercancel',pu);cv.addEventListener('contextmenu',cm);addEventListener('keydown',kd);addEventListener('keyup',ku);addEventListener('blur',bl);addEventListener('resize',tam);raf=requestAnimationFrame(laco);
 return ()=>{if(!vivo)return;vivo=false;cancelAnimationFrame(raf);A.solta();removeEventListener('keydown',kd);removeEventListener('keyup',ku);removeEventListener('blur',bl);removeEventListener('resize',tam)}}
window.JOGOS3={carregaPostura:()=>carrega(['corpo','braco','mao','fundo']),carregaRosto:()=>carrega(['rosto']),postura:(ov,opc)=>roda(J1,ov,opc),rosto:(ov,opc)=>roda(J2,ov,opc),teste:{J1,J2,get dica(){return dicaK}}};
})();
