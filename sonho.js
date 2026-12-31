/* As Quatro Vontades · Capítulo III · motor do sonho
   Névoa que se abre ao toque, texto que se condensa, vela no lugar do número de página,
   voz do Cavaleiro com eco de pedra, e toques que nunca dão para perder. */
(() => {
  const L = window.CAP3, P = L.paginas;
  const $ = (q, el = document) => el.querySelector(q);
  const SUPA = { url: 'https://qoxvlgscpljsrybywivf.supabase.co', key: 'sb_publishable_XvoczGgXZGAezAmabNUBrQ_r25L-7ga' };
  const SAVE = 'livro_cap03';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => { const r = (Math.random() * 16) | 0; return (c === 'x' ? r : (r & 3) | 8).toString(16); }));
  let LANG = 'en'; try { LANG = localStorage.getItem('livro_lang') || 'en'; } catch (e) {} // o inglês é a língua principal; o português é opção
  const TOQUE = matchMedia('(pointer: coarse)').matches || matchMedia('(hover: none)').matches;
  const U = (k) => (!TOQUE && L.ui[LANG][k + 'PC']) || L.ui[LANG][k];
  const tx = (o) => (typeof o === 'string' ? o : o[LANG] || o.pt);

  // ---------------------------------------------------------------- estado
  const novo = () => ({ i: 0, q: 0, lidas: {}, feitos: {}, d: { passos: 0, corredor: null, tEspada: 0, correcoes: 0, tocouEspada: 0, rosto: 0 }, sessao: uuid() });
  const carregar = () => { try { const j = JSON.parse(localStorage.getItem(SAVE)); return j && j.sessao ? j : null; } catch (e) { return null; } };
  let st = carregar() || novo();
  const salvar = () => { try { localStorage.setItem(SAVE, JSON.stringify(st)); } catch (e) {} };
  const antes = () => { try { return JSON.parse(localStorage.getItem('aqv_estado') || '{}'); } catch (e) { return {}; } };

  // ---------------------------------------------------------------- som
  const A = {
    ctx: null, on: true, bufs: {}, zonaAtual: null, ambSrc: null, voz: null,
    init() {
      if (this.ctx) return; const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      const c = this.ctx = new C();
      this.master = c.createGain(); this.master.connect(c.destination);
      this.amb = c.createGain(); this.amb.gain.value = .85; this.amb.connect(this.master);
      this.vozG = c.createGain(); this.vozG.connect(this.master);
      this.fx = c.createGain(); this.fx.gain.value = .8; this.fx.connect(this.master);
      // eco de pedra: uma reverberação longa feita de ruído que se apaga
      const n = c.sampleRate * 3.6, ir = c.createBuffer(2, n, c.sampleRate);
      for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.6); }
      this.verb = c.createConvolver(); this.verb.buffer = ir; this.verbG = c.createGain(); this.verbG.gain.value = .55;
      this.verb.connect(this.verbG); this.verbG.connect(this.master);
      this.eco = c.createGain(); this.eco.gain.value = .32; this.eco.connect(this.verb);
      this.vozG.connect(this.eco); this.fx.connect(this.eco);
      const nb = c.createBuffer(1, c.sampleRate, c.sampleRate), nd = nb.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1; this.ruido = nb;
      this.coro();
    },
    resume() { if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); },
    setOn(v) { this.on = v; if (this.master) this.master.gain.setTargetAtTime(v ? 1 : 0, this.ctx.currentTime, .15); },
    buf(url) {
      if (!this.ctx) return Promise.resolve(null);
      if (!this.bufs[url]) this.bufs[url] = fetch(url).then((r) => (r.ok ? r.arrayBuffer() : null)).then((ab) => (ab ? this.ctx.decodeAudioData(ab) : null)).catch(() => null);
      return this.bufs[url];
    },
    async zona(nome) {
      if (!this.ctx || !nome || nome === this.zonaAtual) return; this.zonaAtual = nome;
      const b = await this.buf(`assets/audio/${nome}.mp3`); if (!b || this.zonaAtual !== nome) return;
      const c = this.ctx, s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.loop = true;
      g.gain.value = 0; s.connect(g); g.connect(this.amb); s.start(); g.gain.setTargetAtTime(1, c.currentTime, 1.4);
      if (this.ambSrc) { const o = this.ambSrc; o.g.gain.setTargetAtTime(0, c.currentTime, 1.2); setTimeout(() => { try { o.s.stop(); } catch (e) {} }, 5000); }
      this.ambSrc = { s, g };
    },
    async falar(url) { // a voz do Cavaleiro: o ambiente cede, o eco fica
      if (!this.ctx || !this.on) return 0; const b = await this.buf(url); if (!b) return 0;
      this.calar(); const c = this.ctx, s = c.createBufferSource(); s.buffer = b; s.connect(this.vozG);
      this.amb.gain.setTargetAtTime(.38, c.currentTime, .3); s.start(); this.voz = s;
      s.onended = () => { if (this.voz === s) { this.voz = null; this.amb.gain.setTargetAtTime(.85, c.currentTime, .8); } };
      return b.duration;
    },
    calar() { if (this.voz) { try { this.voz.stop(); } catch (e) {} this.voz = null; } if (this.ctx) this.amb.gain.setTargetAtTime(.85, this.ctx.currentTime, .8); },
    async trecho(url, ini, dur, vol = .7) {
      if (!this.ctx || !this.on) return; const b = await this.buf(url); if (!b) return;
      const c = this.ctx, s = c.createBufferSource(), g = c.createGain(); s.buffer = b; g.gain.value = vol;
      g.gain.setTargetAtTime(0, c.currentTime + dur * .75, dur * .12); s.connect(g); g.connect(this.fx); s.start(0, ini, dur);
    },
    tom(f, dur, vol = .1, tipo = 'sine', atraso = 0) {
      if (!this.ctx || !this.on) return; const c = this.ctx, t = c.currentTime + atraso, o = c.createOscillator(), g = c.createGain();
      o.type = tipo; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .02); g.gain.exponentialRampToValueAtTime(.0005, t + dur);
      o.connect(g); g.connect(this.fx); o.start(t); o.stop(t + dur + .05);
    },
    sopro(dur, freq, vol = .05, q = 1.2) { // ruído filtrado: tecido, vidro, porta
      if (!this.ctx || !this.on) return; const c = this.ctx, t = c.currentTime, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      s.buffer = this.ruido; s.loop = true; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + dur * .3); g.gain.linearRampToValueAtTime(0, t + dur);
      s.connect(f); f.connect(g); g.connect(this.fx); s.start(t); s.stop(t + dur + .05);
    },
    async arq(url, vol = .7, fallback) { // toca um efeito em arquivo; se faltar, cai no som sintetizado
      if (!this.ctx || !this.on) return; const b = await this.buf(url); if (!b) { fallback && fallback(); return; }
      const c = this.ctx, s = c.createBufferSource(), g = c.createGain(); s.buffer = b; g.gain.value = vol; s.connect(g); g.connect(this.fx); s.start();
    },
    batida(f = .5) { // o coração da Laura: a mesma batida do Cap. II (tum-tum), seca, sem o eco de pedra
      if (!this.ctx || !this.on) return; const c = this.ctx, t0 = c.currentTime, v = .12 + f * .3;
      if (!this.seco) { this.seco = c.createGain(); this.seco.connect(this.master); }
      const tum = (fq, dur, vol, at) => { const t = t0 + at, o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = fq; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0005, t + dur); o.connect(g); g.connect(this.seco); o.start(t); o.stop(t + dur + .05); };
      const sopro = (dur, vol, at) => { const t = t0 + at, s = c.createBufferSource(), lp = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.ruido; lp.type = 'lowpass'; lp.frequency.value = 90; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0005, t + dur); s.connect(lp); lp.connect(g); g.connect(this.seco); s.start(t); s.stop(t + dur + .05); };
      tum(58, .22, v, 0); sopro(.16, v * .5, 0); tum(52, .2, v * .7, .17); sopro(.14, v * .35, .17);
    },
    sino() { [220, 553, 880, 1210, 1712].forEach((f, k) => this.tom(f, 6 - k * .8, [.08, .05, .035, .02, .012][k], 'sine', 0)); },
    brilho() { [1318, 1760, 2637].forEach((f, k) => this.tom(f, 2.4, .025, 'sine', k * .09)); },
    passo(k, vol = .75) { const pz = L.passos[k % L.passos.length]; this.trecho('assets/audio/sfx/passo-armadura.mp3', pz[0], pz[1], vol); },
    coro() { // o coro grave do sonho: vozes sem palavra, muito baixas
      const c = this.ctx, out = c.createGain(), lp = c.createBiquadFilter(); out.gain.value = 0; lp.type = 'lowpass'; lp.frequency.value = 900;
      lp.connect(out); out.connect(this.master); out.connect(this.eco); out.gain.setTargetAtTime(.05, c.currentTime + 1, 4);
      [110, 164.8, 220, 277.2].forEach((f, k) => {
        [-4, 4].forEach((cents) => {
          const o = c.createOscillator(), g = c.createGain(), lfo = c.createOscillator(), lg = c.createGain();
          o.type = k === 0 ? 'triangle' : 'sine'; o.frequency.value = f; o.detune.value = cents;
          g.gain.value = [.5, .32, .28, .14][k]; lfo.frequency.value = .05 + k * .023; lg.gain.value = g.gain.value * .6;
          lfo.connect(lg); lg.connect(g.gain); o.connect(g); g.connect(lp); o.start(); lfo.start();
        });
      });
    },
  };

  // ---------------------------------------------------------------- a névoa (abre onde o dedo passa) e as partículas
  const Nevoa = {
    cv: null, cx: null, alvo: .5, v: .5, px: -1, py: -1, tp: 0, lento: 1,
    init() {
      this.cv = $('#nevoa'); this.cx = this.cv.getContext('2d');
      this.blobs = Array.from({ length: 18 }, () => ({ x: Math.random(), y: Math.random(), r: .18 + Math.random() * .28, vx: (Math.random() - .5) * .006, vy: (Math.random() - .5) * .003, a: .1 + Math.random() * .12, f: Math.random() * 6 }));
      const mexe = (e) => { const t = e.touches ? e.touches[0] : e; this.px = t.clientX; this.py = t.clientY; this.tp = performance.now(); };
      addEventListener('pointermove', mexe, { passive: true }); addEventListener('pointerdown', mexe, { passive: true });
      this.tam(); addEventListener('resize', () => this.tam());
    },
    tam() { this.cv.width = Math.ceil(innerWidth / 4); this.cv.height = Math.ceil(innerHeight / 4); },
    quadro(t) {
      this.v += (this.alvo - this.v) * .02;
      const { cx, cv } = this, W = cv.width, H = cv.height, m = Math.max(W, H);
      cx.globalCompositeOperation = 'source-over'; cx.clearRect(0, 0, W, H);
      for (const b of this.blobs) {
        b.x += b.vx * .016 * this.lento; b.y += b.vy * .016 * this.lento;
        if (b.x < -.3) b.x = 1.3; if (b.x > 1.3) b.x = -.3; if (b.y < -.3) b.y = 1.3; if (b.y > 1.3) b.y = -.3;
        const a = b.a * this.v * (.75 + .25 * Math.sin(t / 3000 + b.f)), r = b.r * m;
        const g = cx.createRadialGradient(b.x * W, b.y * H, 0, b.x * W, b.y * H, r);
        g.addColorStop(0, `rgba(205,218,238,${a})`); g.addColorStop(1, 'rgba(205,218,238,0)');
        cx.fillStyle = g; cx.fillRect(0, 0, W, H);
      }
      const idade = (performance.now() - this.tp) / 1000; // o dedo abre a névoa, que volta a fechar devagar
      if (this.px >= 0 && idade < 4) {
        const x = this.px / 4, y = this.py / 4, r = Math.min(W, H) * .32, k = 1 - idade / 4;
        cx.globalCompositeOperation = 'destination-out';
        const g = cx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(0,0,0,${.85 * k})`); g.addColorStop(1, 'rgba(0,0,0,0)');
        cx.fillStyle = g; cx.fillRect(0, 0, W, H);
      }
    },
  };
  const Part = {
    cv: null, cx: null, modo: 'po', ps: [], lento: 1, dir: 1, dirAlvo: 1,
    init() { this.cv = $('#part'); this.cx = this.cv.getContext('2d'); this.tam(); addEventListener('resize', () => this.tam()); this.ps = Array.from({ length: 90 }, () => this.nova(true)); },
    tam() { this.cv.width = innerWidth; this.cv.height = innerHeight; },
    nova(qq) { return { x: Math.random(), y: qq ? Math.random() : (this.modo === 'neve' ? -.05 : 1.05), s: Math.random(), f: Math.random() * 6 }; },
    quadro(t) {
      const { cx, cv } = this, W = cv.width, H = cv.height; cx.clearRect(0, 0, W, H);
      const neve = this.modo !== 'po', n = neve ? 90 : 46; this.dir += (this.dirAlvo - this.dir) * .006;
      for (let i = 0; i < n; i++) {
        const p = this.ps[i];
        if (neve) { p.y += (.00045 + p.s * .0007) * this.lento * this.dir; p.x += Math.sin(t / 2400 + p.f) * .00025 * this.lento; }
        else { p.y -= (.00008 + p.s * .00014) * this.lento; p.x += Math.sin(t / 3000 + p.f) * .00012 * this.lento; }
        if (p.y > 1.05 || p.y < -.05) Object.assign(p, this.nova(false));
        const r = neve ? .8 + p.s * 1.9 : .6 + p.s * 1.4, a = neve ? .25 + p.s * .5 : (.15 + .35 * (Math.sin(t / 900 + p.f) * .5 + .5)) * .8;
        cx.fillStyle = neve ? `rgba(235,242,255,${a})` : (p.s > .7 ? `rgba(240,205,140,${a})` : `rgba(190,210,240,${a})`);
        cx.beginPath(); cx.arc(p.x * W, p.y * H, r, 0, Math.PI * 2); cx.fill();
      }
    },
  };
  const Coracao = { // o único coração do capítulo é o dela
    t: 0, ms: 1150, f: .16, vivo: false,
    bate() { if (!document.hidden) A.batida(this.f); this.t = Rel.set(() => this.bate(), this.ms); },
    comeca() { if (this.vivo) return; this.vivo = true; this.ms = 1150; this.f = .16; this.bate(); },
    dorme() { if (!this.vivo) return; let n = 0; Rel.clear(this.t); const vai = () => { if (!this.vivo) return; if (n++ >= 4) return this.para(); this.ms *= 1.18; this.f *= .72; A.batida(this.f); this.t = Rel.set(vai, this.ms); }; this.t = Rel.set(vai, this.ms); },
    para() { this.vivo = false; Rel.clear(this.t); },
  };
  const loop = (t) => { Nevoa.quadro(t); Part.quadro(t); requestAnimationFrame(loop); };

  // ---------------------------------------------------------------- fundos (imagem ou vídeo, em fusão lenta)
  const h264 = (() => { const v = document.createElement('video'); return !!v.canPlayType('video/mp4; codecs="avc1.42E01E"'); })();
  let fundoAtual = null, videoScrub = null, depois = null;
  function setFundo(f, noFim) { // noFim = quem relê já encontra a ação terminada
    if (!f) return; depois = null; const chave = (f.video || f.img) + (f.espelho ? '|e' : '') + (f.foco || ''); if (fundoAtual === chave) return; fundoAtual = chave;
    const box = $('#fundo'), ly = document.createElement('div'); ly.className = 'camada' + (f.capa ? ' capa-img' : f.video ? '' : ' respira') + (f.espelho ? ' espelho' : '');
    if (f.video) {
      const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto'; v.poster = f.img;
      v.src = h264 ? f.video : f.video.replace(/\.mp4$/, '.webm');
      v.onerror = () => { if (!v.src.endsWith('.webm')) v.src = f.video.replace(/\.mp4$/, '.webm'); };
      if (f.scrub) { videoScrub = { v, ini: f.scrub[0], fim: f.scrub[1] }; v.addEventListener('loadedmetadata', () => { v.currentTime = noFim ? f.scrub[1] : f.scrub[0]; }, { once: true }); }
      else if (f.uma) { if (noFim) v.addEventListener('loadedmetadata', () => { v.currentTime = Math.max(0, v.duration - .05); }, { once: true }); else if (!f.espera) { v.autoplay = true; v.play().catch(() => {}); } }
      else { v.loop = true; v.autoplay = true; v.play().catch(() => {}); }
      ly.appendChild(v);
    } else { ly.style.backgroundImage = `url("${f.img}")`; }
    ly.style.setProperty('--foco', f.foco || '50% 50%'); if (f.focoR) ly.style.setProperty('--focoR', f.focoR); box.appendChild(ly);
    requestAnimationFrame(() => requestAnimationFrame(() => ly.classList.add('on')));
    [...box.children].slice(0, -1).forEach((o) => { o.classList.remove('on'); setTimeout(() => o.remove(), 2200); });
  }
  function trocaNaFrase(it, durMs) { // a imagem muda no segundo em que a voz chega à frase
    const f = it.fundoEm; if (!f) return; const fala = it.voz && A.on && A.ctx;
    depois = f; TE.push(Rel.set(() => { if (depois === f) setFundo(f); }, fala ? f.em * 1000 : durMs * (f.parte || .5)));
  }
  const cor = (v) => document.documentElement.style.setProperty('--cor', (+v).toFixed(3));
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function atmosfera(p) {
    Nevoa.alvo = p.nevoa != null ? p.nevoa : .5; Part.modo = p.part || 'po';
    document.documentElement.style.setProperty('--gelo', p.gelo != null ? p.gelo : .3);
    document.body.classList.toggle('dourada', p.luz === 'dourada');
    cor(p.cor != null ? p.cor : .85); Part.dir = Part.dirAlvo = 1;
    const prog = st.i / (P.length - 1); document.documentElement.style.setProperty('--cera', (1 - prog * .82).toFixed(3));
  }

  // ---------------------------------------------------------------- texto: palavras que se condensam, que se apagam ao reler
  const Rel = { // relógio do capítulo: para quando o celular bloqueia ou a aba some, e volta de onde parou
    m: new Map(), n: 0, parado: false,
    set(fn, ms) { const h = ++this.n, r = { fn, fim: performance.now() + ms, resto: ms, id: null }; this.m.set(h, r); if (!this.parado) r.id = setTimeout(() => { this.m.delete(h); fn(); }, ms); return h; },
    clear(h) { const r = this.m.get(h); if (r) { clearTimeout(r.id); this.m.delete(h); } },
    pausa() { if (this.parado) return; this.parado = true; const t = performance.now(); for (const r of this.m.values()) { clearTimeout(r.id); r.resto = Math.max(0, r.fim - t); } },
    volta() { if (!this.parado) return; this.parado = false; const t = performance.now(); for (const [h, r] of this.m) { r.fim = t + r.resto; r.id = setTimeout(() => { this.m.delete(h); r.fn(); }, r.resto); } },
  };
  const T = []; const later = (fn, ms) => { const id = Rel.set(fn, ms); T.push(id); return id; };
  const limpaTimers = () => { T.forEach((h) => Rel.clear(h)); T.length = 0; };
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = (s) => s.toLowerCase().replace(/[^\p{L}]/gu, '');
  function palavras(txt, { atraso = 0, apaga = false, passo = 55, some = null, base = 0, total = txt.length } = {}) {
    let k = 0, pos = base;
    return txt.split(/(\s+)/).map((tok) => {
      if (!tok) return ''; const ini = pos; pos += tok.length; if (/^\s+$/.test(tok)) return tok;
      const nome = /Laura/.test(tok); const d = Math.min(atraso + k++ * passo, atraso + 2600);
      const vai = !!some && some.includes(norm(tok));
      const sumir = apaga && !nome && (vai || Math.random() < .3);
      return `<span class="w${nome ? ' nome' : ''}${sumir ? ' apagada' : ''}${vai ? ' vai' : ''}"${vai ? ` data-f="${(ini / total).toFixed(3)}"` : ''} style="--d:${d}ms">${esc(tok)}</span>`;
    }).join('');
  }
  let TE = []; // os apagamentos têm relógio próprio: tocar no texto não os cancela
  const limpaEsvai = () => { TE.forEach((h) => Rel.clear(h)); TE = []; };
  function agendaEsvai(raiz, durMs) { // cada palavra marcada some logo depois de a voz passar por ela
    raiz.querySelectorAll('.w.vai:not(.esvai)').forEach((w) => TE.push(Rel.set(() => w.classList.add('esvai'), +w.dataset.f * durMs + 700)));
  }
  function apagaAtras(frase) { // o caminho se apaga atrás dele
    [...frase.querySelectorAll('.w:not(.nome):not(.esvai)')].forEach((w, i) => { if (Math.random() < .3) TE.push(Rel.set(() => w.classList.add('esvai'), 400 + i * 90)); });
  }
  function fantasma(img, foco, focoR) { // o lugar que passou, sem cor, por cima do portão
    const box = $('#fantasmas'), el = document.createElement('div'); el.className = 'fantasma'; el.style.backgroundImage = `url("${img}")`; el.style.setProperty('--foco', foco || '50% 50%'); if (focoR) el.style.setProperty('--focoR', focoR); box.appendChild(el);
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('on')));
    TE.push(Rel.set(() => el.classList.remove('on'), 3400)); TE.push(Rel.set(() => el.remove(), 5600));
  }
  function paragrafo(it, opts = {}) {
    const txt = tx(it.t), fala = /^[—"“]/.test(txt.trim()), some = it.some ? it.some[LANG] || it.some.pt : null;
    const p = document.createElement('p'); p.className = `p ${it.k === 'm' ? 'm' : 'c'}${fala ? ' fala' : ''}${opts.ja ? ' ja' : ''}`;
    if (opts.passos) { // a caminhada: uma frase por passo
      let base = 0;
      p.innerHTML = txt.split(/(?<=[.!?])\s+/).map((f) => { const b = txt.indexOf(f, base); base = b + f.length; return `<span class="frase oculta">${palavras(f, { passo: 45, some, base: b, total: txt.length })}</span>`; }).join(' ');
    } else p.innerHTML = palavras(txt, { apaga: opts.apaga, passo: it.k === 'm' ? 30 : 55, some });
    if (opts.ja && !opts.apaga) p.querySelectorAll('.w.vai').forEach((w) => w.classList.add('esvai'));
    $('#texto .corpo').appendChild(p);
    const tx2 = $('#texto'); tx2.scrollTop = tx2.scrollHeight; atualizaRola();
    return p;
  }
  const atualizaRola = () => { const t = $('#texto'); t.classList.toggle('rola', t.scrollHeight > t.clientHeight + 3); };
  const medeGesto = () => { document.documentElement.style.setProperty('--gh', ($('#gesto').offsetHeight || 0) + 'px'); setTimeout(atualizaRola, 900); };
  const gestoOn = () => { $('#gesto').className = 'on'; document.body.classList.add('gesto'); requestAnimationFrame(medeGesto); setTimeout(medeGesto, 300); [60, 500, 1000].forEach((ms) => setTimeout(() => { const t = $('#texto'); t.scrollTop = t.scrollHeight; }, ms)); };
  const gestoOff = () => { $('#gesto').className = 'feito'; document.body.classList.remove('gesto'); setTimeout(atualizaRola, 1000); };
  addEventListener('resize', () => { medeGesto(); atualizaRola(); });
  const leitura = (it) => clamp(tx(it.t).length * 40, 1600, 5600);

  // ---------------------------------------------------------------- páginas
  // um quadro = uma imagem e um trecho curto; "Próxima" e "Voltar" andam quadro a quadro
  const quadros = (p) => { const q = [[]]; (p.itens || []).forEach((it) => { if (it.quadro && q[q.length - 1].length) q.push([]); q[q.length - 1].push(it); }); return q; };
  const qAtual = () => clamp(st.q || 0, 0, quadros(P[st.i]).length - 1);
  const chaveQ = (p) => p.id + ':' + qAtual();
  let fila = [], gestoLimpa = null, pagPronta = false, pagVista = null;
  function pronta(v) { pagPronta = v; $('#prox').classList.toggle('on', v && st.i < P.length - 1); }
  function render(dir = 1) {
    if (window.JOGOS3) { const q = P[st.i].id; if (['segurar', 'entre-nos', 'postura'].includes(q)) JOGOS3.carregaPostura().catch(() => {}); if (q === 'dormir') JOGOS3.carregaRosto().catch(() => {}); }
    const mesma = pagVista === st.i && dir !== 0; pagVista = st.i;
    limpaTimers(); limpaEsvai(); if (!mesma) Coracao.para(); document.body.classList.remove('sobe'); Part.lento = 1; $('#fantasmas').innerHTML = ''; if (gestoLimpa) { gestoLimpa(); gestoLimpa = null; } A.calar(); videoScrub = null;
    const p = P[st.i], itens = quadros(p)[qAtual()], revisita = !p.limiar && !!(st.lidas[p.id] || st.lidas[chaveQ(p)]); atmosfera(p);
    const espelha = (f) => (p.id === 'corredores' && f && st.d.corredor === 'dir' ? { ...f, espelho: true } : f);
    { const f0 = (itens[0] && itens[0].fundo) || p.fundo, ult = revisita && itens.reduce((u, it) => it.fundoEm || it.fundo || u, null); setFundo(revisita ? espelha(ult || f0) : f0, revisita); } A.zona(p.som);
    $('#texto .corpo').innerHTML = ''; $('#gesto').innerHTML = ''; $('#gesto').className = ''; document.body.classList.remove('gesto'); $('#titulo').className = '';
    $('#volt').classList.toggle('on', st.i > 0); pronta(false);
    document.body.dataset.pag = p.id; document.body.dataset.q = qAtual();
    if (p.limiar) return limiar(p);
    if (revisita) { // reler: o texto volta com lacunas; só "Laura" fica inteira
      itens.forEach((it) => { if (it.t) paragrafo(it, { apaga: dir !== 0, ja: true }); });
      if (p.nome) cor(1);
      $('#texto').scrollTop = 0; pronta(true); return;
    }
    fila = itens.slice(); avanca(p);
  }
  function avanca(p) {
    if (!fila.length) { st.lidas[chaveQ(p)] = 1; if (qAtual() === quadros(p).length - 1) st.lidas[p.id] = 1; salvar(); pronta(true); return; }
    const it = fila.shift();
    if (it.fundo) setFundo(it.fundo);
    if (it.gesto) { gestoOn(); gestoLimpa = GESTOS[it.gesto](it, () => { gestoLimpa = null; gestoOff(); st.feitos[it.gesto] = 1; salvar(); later(() => avanca(p), 700); }); return; }
    if (it.passos) { paragrafo(it, { passos: true }); gestoOn(); gestoLimpa = GESTOS.andar(it, () => { gestoLimpa = null; gestoOff(); st.feitos.andar = 1; salvar(); later(() => avanca(p), 900); }); return; }
    const el = paragrafo(it);
    if (p.nome && /Laura/.test(tx(it.t))) later(() => { A.brilho(); cor(1); }, 900);
    if (it.coracao === 'dorme') Coracao.dorme();
    let dur = leitura(it);
    if (it.voz && A.on && A.ctx) { A.falar(it.voz.src); dur = Math.max(dur, it.voz.dur * 1000 + 600); }
    if (it.some) agendaEsvai(el, it.voz && A.on && A.ctx ? it.voz.dur * 1000 : dur);
    trocaNaFrase(it, dur);
    for (let n = 0; n < (it.pisa || 0); n++) TE.push(Rel.set(() => A.passo(n, .5), 100 + n * 950)); // a armadura que ecoa
    later(() => avanca(p), dur);
  }
  function revelaTudo() { // um toque no texto revela o resto (até o próximo gesto)
    const p = P[st.i]; if (pagPronta || p.limiar || $('#gesto').className === 'on') return;
    limpaTimers(); if (depois) setFundo(depois); $('#texto').classList.add('rapido');
    while (fila.length && !fila[0].gesto && !fila[0].passos) { const it = fila.shift(); if (it.fundo) setFundo(it.fundo); paragrafo(it); if (it.fundoEm) setFundo(it.fundoEm); if (it.coracao === 'dorme') Coracao.dorme(); }
    setTimeout(() => $('#texto').classList.remove('rapido'), 900);
    avanca(p);
  }
  function limiar(p) { // a última frase do Cap. II se desfaz, e surge o título
    const c2 = antes().cap2; const tit = $('#titulo');
    const mostraTitulo = () => { tit.innerHTML = `<p class="eyebrow">${U('cap')}</p><h1>${U('titulo')}</h1><p class="sub">${U('sub')}</p>`; tit.className = 'on'; later(() => { st.lidas[p.id] = 1; salvar(); pronta(true); }, 2200); };
    if (c2 && !st.lidas[p.id]) {
      const sof = c2.duelo ? c2.duelo.sofridos || 0 : 0, peso = c2.peso || 0;
      const eng = (c2.engoliu || []).length;
      const k = eng >= 2 && L.cap2fim.garganta ? 'garganta' : peso >= 3 || sof >= 2 ? 'agitado' : peso === 0 ? 'leve' : 'meio';
      const el = paragrafo({ t: L.cap2fim[k] }); el.classList.add('limiar');
      later(() => el.classList.add('desfaz'), 4200); later(() => { el.remove(); mostraTitulo(); }, 7200);
    } else mostraTitulo();
  }
  function irProxima() { if (qAtual() < quadros(P[st.i]).length - 1) st.q = qAtual() + 1; else if (st.i < P.length - 1) { st.i++; st.q = 0; } else return; salvar(); render(1); }
  function voltar() { if (qAtual() > 0) st.q = qAtual() - 1; else if (st.i > 0) { st.i--; st.q = quadros(P[st.i]).length - 1; } else return; salvar(); render(-1); }

  // ---------------------------------------------------------------- os toques
  const legenda = (titulo, dica) => `<p class="g-tit">${titulo}</p><p class="g-dica">${dica}</p>`;
  function segurar(el, ms, aoFim, aoMudar) { // segurar um botão por ms (dedo, mouse ou espaço)
    let t0 = 0, raf = 0, ok = false;
    const anda = () => { const k = clamp((performance.now() - t0) / ms, 0, 1); el.style.setProperty('--prog', k); aoMudar && aoMudar(true, k); if (k >= 1) { ok = true; fim(); aoFim(); } else raf = requestAnimationFrame(anda); };
    const ini = (e) => { if (ok) return; e && e.preventDefault(); A.resume(); t0 = performance.now(); el.classList.add('segura'); raf = requestAnimationFrame(anda); };
    const fim = () => { cancelAnimationFrame(raf); el.classList.remove('segura'); if (!ok) { el.style.setProperty('--prog', 0); aoMudar && aoMudar(false, 0); } };
    const kd = (e) => { if (e.code === 'Space' && !e.repeat) { e.preventDefault(); ini(); } }, ku = (e) => { if (e.code === 'Space') fim(); };
    el.addEventListener('pointerdown', ini); ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => el.addEventListener(ev, fim));
    addEventListener('keydown', kd); addEventListener('keyup', ku);
    return () => { cancelAnimationFrame(raf); removeEventListener('keydown', kd); removeEventListener('keyup', ku); };
  }
  function arrastar(el, { eixo = 'x', ritmo = 0, aoMudar, aoFim }) { // arrastar uma alça; ritmo = velocidade máxima (o sonho não se apressa)
    let alvo = 0, atual = 0, ativo = false, raf = 0, feito = false, x0 = 0, base = 0, ult = performance.now();
    const tam = () => (eixo === 'x' ? el.clientWidth : el.clientHeight);
    const anda = () => {
      const ag = performance.now(), max = ritmo ? ritmo * Math.min(.05, (ag - ult) / 1000) : 1; ult = ag; atual += clamp(alvo - atual, -max, max);
      el.style.setProperty('--k', atual.toFixed(4)); aoMudar && aoMudar(atual, ativo);
      if (atual >= .985 && !feito) { feito = true; aoFim(); return; }
      raf = requestAnimationFrame(anda);
    };
    const pos = (e) => (eixo === 'x' ? e.clientX : -e.clientY);
    const down = (e) => { if (feito) return; ativo = true; x0 = pos(e); base = alvo; el.setPointerCapture && el.setPointerCapture(e.pointerId); A.resume(); };
    const move = (e) => { if (!ativo) return; alvo = clamp(base + (pos(e) - x0) / tam(), 0, 1); };
    const up = () => { ativo = false; };
    el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move); ['pointerup', 'pointercancel'].forEach((ev) => el.addEventListener(ev, up));
    const kd = (e) => { if (feito) return; const d = { ArrowRight: .06, ArrowUp: .06, ArrowLeft: -.06, ArrowDown: -.06 }[e.key]; if (d != null && ((eixo === 'x') === (e.key === 'ArrowRight' || e.key === 'ArrowLeft'))) { e.preventDefault(); e.stopPropagation(); ativo = true; alvo = clamp(alvo + d, 0, 1); clearTimeout(kd.t); kd.t = setTimeout(() => (ativo = false), 300); } };
    addEventListener('keydown', kd, true);
    raf = requestAnimationFrame(anda);
    return () => { cancelAnimationFrame(raf); removeEventListener('keydown', kd, true); };
  }

  const moveVideo = (k) => { if (!videoScrub) return; const { v, ini, fim } = videoScrub, t = ini + k * (fim - ini); if (Math.abs(v.currentTime - t) > .03) v.currentTime = t; };
  const GESTOS = {
    andar(it, done) { // cada passo condensa uma frase; o primeiro passo dá voz ao Cavaleiro
      const tit = it.volta ? U('voltaTit') : U('andar'), dica = it.volta ? U('voltaDica') : U('andarDica');
      const g = $('#gesto'); g.innerHTML = `<button class="g-bt pegada" aria-label="${tit}"><span></span></button>${legenda(tit, dica)}`;
      const frases = [...document.querySelectorAll('#texto .frase.oculta')]; let n = 0;
      const bt = $('.g-bt', g); let ritmo = 0, vozT0 = 0;
      const temVoz = () => it.voz && A.on && A.ctx;
      const passoMs = () => Math.max(2600, temVoz() ? it.voz.dur * 1000 / frases.length : 3200);
      const passo = () => {
        if (n >= frases.length) return; A.resume(); Rel.clear(ritmo);
        if (n === 0) { const vf = $('#fundo .camada:last-child video'); if (vf && !vf.loop) { vf.playbackRate = .75; vf.play().catch(() => {}); } if (it.voz && A.on) { A.falar(it.voz.src); vozT0 = performance.now(); } if (it.some) agendaEsvai(frases[0].closest('.p'), temVoz() ? it.voz.dur * 1000 : passoMs() * frases.length); }
        const idx = n;
        A.passo(n); frases[n].classList.remove('oculta'); st.d.passos = ++n;
        (it.fantasmas && it.fantasmas[idx] || []).forEach((f) => TE.push(Rel.set(() => fantasma(f.img, f.foco, f.focoR), (f.em || 0) * passoMs())));
        if (it.apagaAtras && idx > 0) apagaAtras(frases[idx - 1]);
        const pe = document.createElement('i'); pe.className = 'pe'; pe.style.left = `${38 + (n % 2 ? -4 : 4) + Math.random() * 3}%`; pe.style.bottom = `${10 + n * 2.2}%`; $('#pegadas').appendChild(pe); setTimeout(() => pe.remove(), 5000);
        if (n >= frases.length) { // no portão, o rosto só começa quando a voz termina
          bt.disabled = true;
          if (it.esperaVoz) { const resto = vozT0 && temVoz() ? vozT0 + it.voz.dur * 1000 - performance.now() : passoMs(); later(done, Math.max(600, resto)); } else done();
          return;
        }
        // depois do primeiro passo, os outros vêm sozinhos no compasso da voz (o toque só adianta)
        ritmo = Rel.set(passo, passoMs());
      };
      bt.addEventListener('click', passo);
      const toque = (e) => { if (e.target.closest('#topo, #nav, .g-bt')) return; passo(); };
      document.addEventListener('pointerdown', toque);
      const kd = (e) => { if (e.code === 'Space') { e.preventDefault(); passo(); } }; addEventListener('keydown', kd);
      return () => { Rel.clear(ritmo); removeEventListener('keydown', kd); document.removeEventListener('pointerdown', toque); };
    },
    corredores(it, done) { // dois corredores: os dois dão no mesmo lugar
      const g = $('#gesto'); g.innerHTML = `<p class="g-tit">${U('corrDica')}</p><div class="g-par"><button class="g-arco" data-v="esq">← ${U('esq')}</button><button class="g-arco" data-v="dir">${U('dir')} →</button></div>`;
      g.querySelectorAll('.g-arco').forEach((b) => b.addEventListener('click', () => {
        st.d.corredor = b.dataset.v; registrar('corredor', b.dataset.v); A.passo(2); A.passo(3);
        g.querySelectorAll('.g-arco').forEach((x) => (x.disabled = true)); b.classList.add('escolhido');
        setTimeout(() => g.querySelectorAll('.g-arco').forEach((x) => x.classList.add('escolhido')), 500); // o outro corredor também acende: dão no mesmo lugar
        setTimeout(() => { const par = $('.g-par', g); par && par.classList.add('mesmo'); }, 1100);
        Nevoa.alvo = 1; setTimeout(() => (Nevoa.alvo = P[st.i].nevoa), 1600); if (b.dataset.v === 'dir') setFundo({ ...P[st.i].fundo, espelho: true }); done();
      }));
      return null;
    },
    esperar(it, done) { // esperar: o tempo do sonho para enquanto o leitor segura
      const g = $('#gesto'); g.innerHTML = `<button class="g-bt anel"><span>${U('esperarDica')}</span></button>${legenda(U('esperar'), '')}`;
      return segurar($('.g-bt', g), 3200, () => { A.sopro(2.4, 300, .03); done(); }, (seg) => { Part.lento = Nevoa.lento = seg ? .15 : 1; });
    },
    porta(it, done) { // a porta se abre no próprio ritmo
      const g = $('#gesto'); g.innerHTML = `<div class="g-trilho"><span class="g-alca"></span></div>${legenda(U('porta'), U('portaDica'))}`;
      let somou = false;
      return arrastar($('.g-trilho', g), { ritmo: .2, aoMudar: (k, ativo) => {
        moveVideo(k);
        if (ativo && !somou && k > .5) { somou = true; A.arq('assets/audio/sfx/dobradica.mp3', .85, () => A.arq('assets/audio/sfx/porta-rangido.mp3', .8, () => A.sopro(2.4, 160, .035, 5))); }
      }, aoFim: () => { done(); if (P[st.i].auto) later(irProxima, 1600); } });
    },
    vidro(it, done) { // a menina fala para o vidro escuro; o dedo desembaça
      const g = $('#gesto'); g.innerHTML = legenda(U('vidro'), U('vidroDica'));
      const cv = document.createElement('canvas'); cv.id = 'vidro'; document.body.appendChild(cv); document.body.classList.add('no-vidro'); // o texto nao fica na frente do dedo
      const W = cv.width = Math.ceil(innerWidth / 2), H = cv.height = Math.ceil(innerHeight / 2), cx = cv.getContext('2d');
      const gr = cx.createLinearGradient(0, 0, W, H); gr.addColorStop(0, 'rgba(200,214,232,.78)'); gr.addColorStop(1, 'rgba(160,178,205,.7)');
      cx.fillStyle = gr; cx.fillRect(0, 0, W, H); requestAnimationFrame(() => cv.classList.add('on'));
      let feito = false, ult = 0;
      const limpa = (e) => {
        if (feito) return; const x = e.clientX / 2, y = e.clientY / 2;
        cx.globalCompositeOperation = 'destination-out'; const r = Math.min(W, H) * .09, gg = cx.createRadialGradient(x, y, 0, x, y, r);
        gg.addColorStop(0, 'rgba(0,0,0,1)'); gg.addColorStop(1, 'rgba(0,0,0,0)'); cx.fillStyle = gg; cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.fill();
        const t = performance.now(); if (t - ult > 1500) { ult = t; A.arq('assets/audio/sfx/vidro-dedo.mp3', .7, () => A.sopro(.4, 2600, .02, 9)); }
      };
      const mede = setInterval(() => { // quanto do vidro já está limpo
        const d = cx.getImageData(0, 0, W, H).data; let vazio = 0, tot = 0;
        for (let i = 3; i < d.length; i += 4 * 97) { tot++; if (d[i] < 40) vazio++; }
        if (!feito && vazio / tot > .26) { feito = true; st.d.vidro = 1; cv.classList.add('some'); document.body.classList.remove('no-vidro'); setTimeout(() => cv.remove(), 2500); clearInterval(mede); done(); }
      }, 350);
      const down = (e) => { cv.dataset.ativo = 1; limpa(e); }, move = (e) => { if (cv.dataset.ativo || e.pointerType === 'mouse') limpa(e); }, up = () => { delete cv.dataset.ativo; };
      cv.addEventListener('pointerdown', down); cv.addEventListener('pointermove', move); cv.addEventListener('pointerup', up);
      return () => { clearInterval(mede); cv.remove(); document.body.classList.remove('no-vidro'); };
    },
    desembainhar(it, done) { // quanto mais devagar, mais claro o risco branco no teto
      const g = $('#gesto'); g.innerHTML = `<div class="g-trilho lamina"><span class="g-alca"></span></div>${legenda(U('espada'), U('espadaDica'))}`;
      const risco = document.createElement('div'); risco.id = 'risco'; document.body.appendChild(risco);
      let t0 = 0, somou = false;
      return arrastar($('.g-trilho', g), { aoMudar: (k, ativo) => {
        if (ativo && !t0 && k > .01) t0 = performance.now();
        if (ativo && !somou && k > .02) { somou = true; A.trecho('assets/audio/sfx/espada-desembainhar.mp3', 0, 3.4, .9); }
        moveVideo(k);
        const tempo = t0 ? performance.now() - t0 : 0; risco.style.setProperty('--luz', (k * clamp(tempo / 4000, .15, 1)).toFixed(3));
      }, aoFim: () => { st.d.tEspada = t0 ? Math.round(performance.now() - t0) : 0; A.brilho(); setTimeout(() => risco.classList.add('some'), 2600); done(); } });
    },
    postura(it, done) { return MaoNoOmbro(done); },
    coberta(it, done) { // puxar a coberta até o queixo
      const g = $('#gesto'); g.innerHTML = `<div class="g-trilho vertical"><span class="g-alca"></span></div>${legenda(U('coberta'), U('cobertaDica'))}`;
      const pano = document.createElement('div'); pano.id = 'pano'; document.body.appendChild(pano); let somou = false;
      return arrastar($('.g-trilho', g), { eixo: 'y', aoMudar: (k, ativo) => { pano.style.setProperty('--k', k); if (ativo && k > .03) Coracao.comeca(); if (ativo && !somou && k > .03) { somou = true; A.arq('assets/audio/sfx/coberta.mp3', .8, () => A.sopro(1.6, 700, .03, .8)); } },
        aoFim: () => { pano.classList.add('some'); setTimeout(() => pano.remove(), 2200); done(); } });
    },
    rosto(it, done) { return GuardarRosto(it, done); },
  };

  // ---------------------------------------------------------------- os dois jogos (jogos3.js). Se as imagens não vierem, entra a versão antiga
  function comJogo(carrega, novo, antigo) {
    let limpa = null, saiu = false; const J = window.JOGOS3;
    if (!J) limpa = antigo(); else Promise.race([J[carrega](), new Promise((ok, no) => setTimeout(no, 9000))]).then(() => { if (!saiu) limpa = novo(J); }, () => { if (!saiu) limpa = antigo(); });
    return () => { saiu = true; document.body.classList.remove('em-jogo'); limpa && limpa(); };
  }
  function MaoNoOmbro(done) {
    return comJogo('carregaPostura', (J) => {
      const ov = $('#ov'); ov.className = 'on jogo'; document.body.classList.add('em-jogo'); videosFundo(false); let ts = [];
      const para = J.postura(ov, { U, som: A, ouve: {
        aoTocar() { st.d.tocouEspada++; A.sopro(.3, 900, .02, 3); },
        aoCair() { st.d.quedas = (st.d.quedas || 0) + 1; },
        aoFim() { // a mão já saiu; ela segura sozinha, o aviso aparece, e a cena se desfaz devagar
          st.d.correcoes = 4; aviso(U('lembrar'), true);
          ts = [setTimeout(() => ov.classList.add('sai'), 4200), setTimeout(() => { fecha(); registrar('espada', st.d.tocouEspada ? 'tocou' : 'respeitou'); done(); }, 5500)];
        } } });
      const fecha = () => { ts.forEach(clearTimeout); para(); document.body.classList.remove('em-jogo'); ov.className = ''; ov.innerHTML = ''; videosFundo(true); };
      return fecha;
    }, () => Postura(done));
  }
  function GuardarRosto(it, done) {
    return comJogo('carregaRosto', (J) => {
      const ov = $('#ov'), cor0 = P[st.i].cor != null ? P[st.i].cor : .85; ov.className = 'on rosto jogo'; document.body.classList.add('em-jogo'); Nevoa.alvo = .85;
      return J.rosto(ov, { U, som: A, html: '<p class="ro-nome"></p>', ouve: { aoFim(S) {
        st.d.rosto = Math.round(S.seg * 10) / 10; st.d.rostoParte = S.parte; cor(0); $('#fantasmas').innerHTML = '';
        if (RM) Part.lento = 0; else { Part.modo = 'sobe'; Part.dirAlvo = -.7; document.body.classList.add('sobe'); } Nevoa.alvo = 1; // ele sobe
        A.arq('assets/audio/sfx/sino-longe.mp3', .85, () => A.sino());
        const n = $('.ro-nome', ov); n.textContent = tx(it.fim); setTimeout(() => { n.classList.add('on'); A.falar('assets/audio/voz/cav-laura.mp3'); }, 1500);
        setTimeout(() => { document.body.classList.remove('em-jogo'); done(); fimCapitulo(); }, 5200);
      } } });
    }, () => Rosto(it, done));
  }

  // ---------------------------------------------------------------- a versão antiga da postura, só como reserva
  function videosFundo(on) { $('#fundo').querySelectorAll('video').forEach((v) => { if (!v.loop) return; if (on) v.play().catch(() => {}); else v.pause(); }); }
  function Postura(done) {
    const C = L.postura, ov = $('#ov'); let k = 0, ocupado = false;
    ov.className = 'on postura'; videosFundo(false);
    ov.innerHTML = `<div class="po-fundo"></div><p class="po-dica">${U('posturaDica')}</p><div class="po-cena"><img class="po-menina" alt=""><img class="po-mao" alt="" src="${C.mao.img}"><button class="po-ponto"><i></i><span></span></button><div class="po-espadas"></div></div>`;
    const cena = $('.po-cena', ov), img = $('.po-menina', ov), mao = $('.po-mao', ov), ponto = $('.po-ponto', ov), espadas = $('.po-espadas', ov);
    const M = C.sprites;
    const mede = () => { // a menina ocupa 64% da altura; tudo é posicionado pela caixa dela
      const s = C.passos[k], m = M[s.pose], h = Math.min(innerHeight * .64, 560), w = h * m.w / m.h;
      return { h, w, x: innerWidth * .5 - w / 2, y: innerHeight * .9 - h };
    };
    const monta = () => {
      const s = C.passos[k], b = mede();
      img.src = `assets/images/postura/${s.pose}.webp`; Object.assign(img.style, { left: b.x + 'px', top: b.y + 'px', width: b.w + 'px', height: b.h + 'px' });
      Object.assign(ponto.style, { left: b.x + s.ponto[0] * b.w + 'px', top: b.y + s.ponto[1] * b.h + 'px' }); $('span', ponto).textContent = U(s.parte);
      ponto.classList.add('on');
      espadas.innerHTML = s.espada.map(([x, y, w, h]) => `<button class="po-espada" style="left:${b.x + x * b.w}px;top:${b.y + y * b.h}px;width:${w * b.w}px;height:${h * b.h}px" aria-hidden="true"></button>`).join('');
      espadas.querySelectorAll('.po-espada').forEach((e) => e.addEventListener('click', (ev) => quaseToca(ev.clientX, ev.clientY)));
    };
    const maoEm = (x, y, recua) => { // a manopla pousa com os dedos no ponto
      const b = mede(), mh = b.h * C.mao.altura, mw = mh * M['mao-cavaleiro'].w / M['mao-cavaleiro'].h;
      Object.assign(mao.style, { width: mw + 'px', height: mh + 'px', left: x - C.mao.dedos[0] * mw + 'px', top: y - C.mao.dedos[1] * mh + 'px' });
      mao.className = 'po-mao vem' + (recua ? ' recua' : '');
    };
    const quaseToca = (x, y) => { // nunca na arma: a mão para um dedo antes e recua
      if (ocupado) return; ocupado = true; st.d.tocouEspada++;
      maoEm(x - 26, y - 26, true); A.sopro(.3, 900, .02, 3);
      setTimeout(() => { mao.className = 'po-mao'; ocupado = false; }, 1500);
    };
    ponto.addEventListener('click', () => {
      if (ocupado) return; ocupado = true; ponto.classList.remove('on'); A.resume();
      const r = ponto.getBoundingClientRect(); maoEm(r.left + r.width / 2, r.top + r.height / 2, false); A.sopro(.6, 520, .03, 1.5);
      st.d.correcoes = Math.max(st.d.correcoes, k + 1);
      if (k < C.passos.length - 1) {
        setTimeout(() => { img.classList.add('troca'); }, 900);
        setTimeout(() => { mao.className = 'po-mao'; k++; monta(); img.classList.remove('troca'); ocupado = false; }, 1600);
      } else { // o ombro: a mão pousa, sai quando o aviso diz que sai, a menina fica firme, e a cena se desfaz devagar
        setTimeout(() => { A.brilho(); mao.className = 'po-mao'; if ((st.d.correcoes || 0) >= 3) aviso(U('lembrar'), true); }, 1500);
        setTimeout(() => { ov.classList.add('sai'); }, 3900);
        setTimeout(() => { ov.className = ''; ov.innerHTML = ''; videosFundo(true); registrar('espada', st.d.tocouEspada ? 'tocou' : 'respeitou'); done(); }, 5200);
      }
    });
    monta(); const rs = () => monta(); addEventListener('resize', rs);
    return () => { removeEventListener('resize', rs); ov.className = ''; ov.innerHTML = ''; videosFundo(true); };
  }

  // aviso de consequência (o mesmo do Cap. II): uma escolha que volta mais adiante
  function aviso(t, mudo) {
    let box = $('#avisos'); if (!box) { box = document.createElement('div'); box.id = 'avisos'; document.body.appendChild(box); }
    const el = document.createElement('div'); el.className = 'aviso'; el.innerHTML = `<span class="cq-ico" aria-hidden="true"></span><span>${esc(t)}</span>`;
    box.appendChild(el); if (!mudo && A.ctx && A.on) { A.tom(392, 1.2, .03, 'sine', 0); A.tom(587, 1.4, .02, 'sine', .12); }
    setTimeout(() => el.classList.add('out'), 6200); setTimeout(() => el.remove(), 7000);
  }

  // ---------------------------------------------------------------- o rosto que se apaga
  function Rosto(it, done) {
    const ov = $('#ov'); ov.className = 'on rosto';
    ov.innerHTML = `<div class="ro-rosto" style="background-image:url('assets/images/rosto-menina.jpg')"></div><div class="ro-dica">${legenda(U('rosto'), U('rostoDica'))}</div><p class="ro-nome"></p>`;
    const cor0 = P[st.i].cor != null ? P[st.i].cor : .85;
    const face = $('.ro-rosto', ov); let k = 0, segura = false, t = performance.now(), held = 0, raf = 0, fim = false;
    Nevoa.alvo = .85;
    const anda = (agora) => {
      const dt = Math.min(.1, (agora - t) / 1000); t = agora; if (segura) held += dt;
      k = clamp(k + dt / (segura ? 25 : 12), 0, 1); cor(cor0 * (1 - k));
      face.style.opacity = (1 - Math.pow(k, 1.8)).toFixed(3); face.style.filter = `blur(${(k * 16).toFixed(1)}px) brightness(${(1 - k * .25).toFixed(3)})`; face.style.transform = `scale(${(1 + k * .1).toFixed(3)})`;
      ov.classList.toggle('segurando', segura); // o rosto fica visível por mais tempo e some de vez no fim
      if (k >= 1 && !fim) { fim = true; st.d.rosto = Math.round(held * 10) / 10; termina(); return; }
      raf = requestAnimationFrame(anda);
    };
    const termina = () => {
      $('.ro-dica', ov).classList.add('some'); $('#fantasmas').innerHTML = '';
      if (RM) Part.lento = 0; else { Part.modo = 'sobe'; Part.dirAlvo = -.7; document.body.classList.add('sobe'); } Nevoa.alvo = 1; // ele sobe
      A.arq('assets/audio/sfx/sino-longe.mp3', .85, () => A.sino());
      const n = $('.ro-nome', ov); n.textContent = tx(it.fim); setTimeout(() => { n.classList.add('on'); A.falar('assets/audio/voz/cav-laura.mp3'); }, 600);
      setTimeout(() => { done(); fimCapitulo(); }, 4200);
    };
    const on = (e) => { e && e.preventDefault && e.preventDefault(); segura = true; A.resume(); }, off = () => { segura = false; };
    ov.addEventListener('pointerdown', on); ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) => ov.addEventListener(ev, off));
    const kd = (e) => { if (e.code === 'Space') { e.preventDefault(); on(); } }, ku = (e) => { if (e.code === 'Space') off(); };
    addEventListener('keydown', kd); addEventListener('keyup', ku);
    raf = requestAnimationFrame(anda);
    return () => { cancelAnimationFrame(raf); removeEventListener('keydown', kd); removeEventListener('keyup', ku); };
  }

  // ---------------------------------------------------------------- fim: o que ficou, e a jornada
  function pontos() {
    const d = st.d, f = st.feitos; let p = 0;
    ['andar', 'corredores', 'esperar', 'porta', 'vidro'].forEach((g) => { if (f[g]) p += 500; });
    p += Math.round(5000 * clamp((d.tEspada || 0) / 4000, 0, 1));
    p += 3500 * Math.min(4, d.correcoes || 0); if (f.postura && !d.tocouEspada) p += 6000;
    p += Math.round(7000 * clamp((d.rosto || 0) / 12, 0, 1));
    return p;
  }
  const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  function jogador() {
    try {
      let j = localStorage.getItem('aqv_jogador');
      if (!j || !UUID.test(j)) { const c1 = JSON.parse(localStorage.getItem('livro_cap01') || 'null'); j = c1 && UUID.test(c1.sessao || '') ? c1.sessao : UUID.test(st.sessao) ? st.sessao : uuid(); localStorage.setItem('aqv_jogador', j); }
      return j;
    } catch (e) { return UUID.test(st.sessao) ? st.sessao : null; }
  }
  function anteriores() {
    const e = antes(); let c1 = null, c2 = null;
    try { if (e.cap1 && Number.isFinite(e.cap1.pontos)) c1 = e.cap1.pontos; else { const s = JSON.parse(localStorage.getItem('livro_cap01') || 'null'); if (s && s.jogo && Number.isFinite(Number(s.jogo.score))) c1 = Math.round(Number(s.jogo.score)); } } catch (x) {}
    if (e.cap2 && e.cap2.pontos && Number.isFinite(e.cap2.pontos.total)) c2 = e.cap2.pontos.total;
    return { c1, c2 };
  }
  async function enviaPontos(p3, ant) {
    const j = jogador(); if (!j) return null;
    const rpc = (cap, pts, det) => fetch(`${SUPA.url}/rest/v1/rpc/livro_salva_pontos`, { method: 'POST', headers: { apikey: SUPA.key, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_jogador: j, p_capitulo: cap, p_pontos: Math.min(2000000, Math.round(pts)), p_detalhes: det }) }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
    if (ant.c1 != null) await rpc('cap01', ant.c1, { origem: 'cap03' });
    if (ant.c2 != null) await rpc('cap02', ant.c2, { origem: 'cap03' });
    const r = await rpc('cap03', p3, { ...st.d });
    return r && r[0] ? r[0] : null;
  }
  function registrar(escolha, opcao) {
    fetch(`${SUPA.url}/rest/v1/livro_escolhas?on_conflict=sessao,capitulo,escolha`, { method: 'POST', headers: { apikey: SUPA.key, 'Content-Type': 'application/json', Prefer: 'resolution=ignore-duplicates,return=minimal' }, body: JSON.stringify({ capitulo: L.id, escolha, opcao, sessao: st.sessao }) }).catch(() => {});
  }
  function fimCapitulo() {
    const p3 = pontos(), ant = anteriores();
    try { const e = antes(); e.cap3 = { ...st.d, pontos: p3, quando: new Date().toISOString() }; localStorage.setItem('aqv_estado', JSON.stringify(e)); } catch (x) {}
    const loc = LANG === 'en' ? 'en-US' : 'pt-BR', n = (x) => Number(x).toLocaleString(loc);
    const desenha = (srv) => {
      const local = (ant.c1 || 0) + (ant.c2 || 0) + p3, temAnt = ant.c1 != null || ant.c2 != null;
      const jornada = srv && srv.total != null ? Number(srv.total) : temAnt ? local : null;
      const pos = srv && srv.posicao ? `<em>${U('posicao').replace('{p}', n(srv.posicao)).replace('{n}', n(srv.leitores))}</em>` : '';
      $('#fim').innerHTML = `<div class="fim-in"><p class="fim-nome">Laura.</p><p class="eyebrow">${U('fim')}</p>${(st.d.correcoes || 0) >= 3 ? `<p class="fim-marca"><span class="cq-ico" aria-hidden="true"></span>${U('marca')}</p>` : ''}
        <div class="fim-bts"><button class="fim-reler">${U('reler')}</button><a class="fim-prox" href="${L.proximo}">${U('prox4')} →</a></div></div>`;
      // a Presença é calculada, gravada e somada à jornada, mas não aparece aqui: o capítulo termina no nome
      $('#fim .fim-reler').onclick = () => { $('#fim').className = ''; st.i = 0; st.q = 0; st.lidas = {}; salvar(); render(1); };
    };
    desenha(null); $('#fim').className = 'on'; $('#ov').classList.add('sai'); setTimeout(() => { $('#ov').className = ''; $('#ov').innerHTML = ''; }, 1400); // o "Laura." do rosto dá lugar ao da tela final
    enviaPontos(p3, ant).then((srv) => { if (srv) desenha(srv); });
  }

  // ---------------------------------------------------------------- capa, idioma, som, navegação
  function textosFixos() {
    document.documentElement.lang = LANG === 'pt' ? 'pt-BR' : 'en'; document.title = U('tituloPag');
    $('#capa .c-livro').textContent = U('livro'); $('#capa .c-cap').textContent = U('cap'); $('#capa h1').textContent = U('titulo'); $('#capa .c-sub').textContent = U('sub');
    $('#capa .c-fones').textContent = U('fones'); $('#cvGo').textContent = st.i > 0 ? U('continuar') : U('entrar'); $('#cvNovo').textContent = U('recomecar'); $('#cvNovo').hidden = !(st.i > 0);
    $('#prox').textContent = U('prox') + ' →'; $('#volt').setAttribute('aria-label', U('volt')); $('#som').setAttribute('aria-label', U('som')); $('#lang').textContent = LANG === 'pt' ? 'EN' : 'PT'; $('#cap-tag').textContent = U('cap');
  }
  function trocaLingua() {
    LANG = LANG === 'pt' ? 'en' : 'pt'; try { localStorage.setItem('livro_lang', LANG); } catch (e) {} textosFixos();
    // um gesto, um aviso ou a tela final já abertos também mudam de língua
    const de = L.ui[LANG === 'pt' ? 'en' : 'pt'], para = L.ui[LANG], pares = Object.keys(de).map((k) => [de[k], para[k]]);
    ['#gesto', '#ov', '#fim', '#avisos'].forEach((q) => { const c = $(q); if (!c) return;
      const w = document.createTreeWalker(c, NodeFilter.SHOW_TEXT); let n;
      while ((n = w.nextNode())) { const t = n.data.replace(/^← | →$/g, '').trim(), x = t && pares.find((y) => y[0] === t); if (x) n.data = n.data.replace(x[0], () => x[1]); }
      c.querySelectorAll('[aria-label]').forEach((b) => { const x = pares.find((y) => y[0] === b.getAttribute('aria-label')); if (x) b.setAttribute('aria-label', x[1]); }); });
    if (!$('#capa').classList.contains('fora')) return;
    const p = P[st.i]; if (p.limiar) return render(0);
    limpaTimers(); $('#texto .corpo').innerHTML = '';
    const mostrados = quadros(p)[qAtual()].filter((it) => it.t && !fila.includes(it)); mostrados.forEach((it) => paragrafo(it, { ja: true }));
    if (pagPronta) pronta(true); else if ($('#gesto').className !== 'on') avanca(p);
  }
  function entrar(recomeca) {
    if (recomeca) { st = novo(); salvar(); }
    A.init(); A.resume(); $('#capa').classList.add('fora'); document.body.classList.remove('na-capa'); setTimeout(() => ($('#capa').style.display = 'none'), 1000); setTimeout(() => render(1), 1000);
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { Rel.pausa(); if (A.ctx && A.ctx.state === 'running') A.ctx.suspend(); }
    else { Rel.volta(); if (A.ctx && A.ctx.state === 'suspended') A.ctx.resume(); }
  });
  function inicia() {
    Nevoa.init(); Part.init(); requestAnimationFrame(loop); textosFixos();
    $('#cvGo').onclick = () => entrar(false); $('#cvNovo').onclick = () => entrar(true);
    $('#lang').onclick = trocaLingua;
    $('#som').onclick = () => { A.init(); A.setOn(!A.on); $('#som').classList.toggle('off', !A.on); if (!A.on) A.calar(); };
    $('#prox').onclick = () => pagPronta && irProxima(); $('#volt').onclick = voltar;
    $('#texto').addEventListener('click', revelaTudo);
    // avançar: →, Espaço, Enter ou deslizar. Se o texto ainda está surgindo, mostra o resto; se já terminou, vira a página
    const livre = () => $('#capa').classList.contains('fora') && $('#capa').style.display === 'none' && !['#ov', '#fim', '#gesto'].some((q) => $(q).classList.contains('on'));
    const avancar = () => { if (pagPronta) irProxima(); else revelaTudo(); };
    let porTab = false; // quem chega a um botão com Tab aciona o botão com Enter ou Espaço
    addEventListener('keydown', (e) => { if (e.key === 'Tab') porTab = true; }, true);
    addEventListener('pointerdown', () => { porTab = false; }, true);
    addEventListener('keydown', (e) => {
      if (!livre() || e.ctrlKey || e.metaKey || e.altKey) return;
      if (porTab && (e.key === 'Enter' || e.key === ' ') && e.target.closest && e.target.closest('button, a')) return;
      if (['ArrowRight', 'Enter', ' '].includes(e.key)) { e.preventDefault(); if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur(); if (!e.repeat) avancar(); }
      else if (e.key === 'ArrowLeft' && !e.repeat) voltar();
    });
    // deslizar é um gesto rápido; passar o dedo devagar continua só abrindo a névoa
    let sx = null, sy = 0, st0 = 0;
    addEventListener('touchstart', (e) => { if (e.touches.length > 1 || !livre()) { sx = null; return; } sx = e.touches[0].clientX; sy = e.touches[0].clientY; st0 = performance.now(); }, { passive: true });
    addEventListener('touchend', (e) => {
      if (sx == null) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
      if (performance.now() - st0 > 700 || Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5 || !livre()) return;
      if (dx < 0) avancar(); else voltar();
    });
    document.body.classList.add('na-capa'); setFundo({ img: 'assets/images/hero.webp', capa: true }); Nevoa.alvo = .6;
  }
  window.__CAP3 = { get st() { return st; }, render, irProxima, A, get q() { return qAtual(); }, ir: (id) => { st.i = P.findIndex((p) => p.id === id); st.q = 0; render(1); } }; // para testes
  inicia();
})();
