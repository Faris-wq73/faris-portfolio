/* Faris Shaukath portfolio: content data, animations, video player and contact form. */
{
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const LITE = RM || matchMedia('(max-width: 720px)').matches;
const root = document.documentElement;

/* ---------- content ---------- */
const SPECS = [
  ['Talking-head video editing', 'Clean cuts, tight pacing and captions that keep a speaker engaging from the first second to the last.', 1],
  ['Personal branding videos', 'Videos that show who you are and what you stand for, edited to feel consistent across every post.', 1],
  ['Instagram Reels', 'Hook-first edits with smooth transitions, captions and timing built for the Reels feed.', 0],
  ['Short-form content', 'Snappy vertical edits for Reels, Shorts and other short-form platforms.', 0],
  ['Social media video editing', 'Edits shaped for each platform’s format, length and audience.', 0],
  ['Podcast clips', 'Long conversations cut into short, shareable moments with captions and clean audio.', 0],
  ['Promotional videos', 'Product and brand promos that tell a clear story and end with a strong call to action.', 0]
];
const SOFTWARE = [
  ['Adobe Premiere Pro', 'Video editing', 'pr'],
  ['Adobe After Effects', 'Motion graphics', 'ae'],
  ['Adobe Photoshop', 'Image editing', 'ps'],
  ['Adobe Illustrator', 'Vector design', 'ai'],
  ['CapCut', 'Mobile and quick edits', 'capcut']
];
const SOFTSKILLS = ['Creative thinking', 'Storytelling', 'Attention to detail', 'Time management', 'Communication', 'Problem solving', 'Adaptability'];
const TILT = ['-3deg', '2deg', '-1deg', '3deg', '-2deg', '1deg', '-3deg'];
const CLIENTS = [
  { name: 'adaah.atelier', ig: 'https://www.instagram.com/adaah.atelier/',
    what: 'Talking-head reels for a fashion label, with clean cuts, smooth transitions and styled captions that keep the focus on the speaker.',
    tags: ['Talking-head', 'Reels', 'Captions'], vids: [['adaah-1', '0:48'], ['adaah-2', '0:24'], ['adaah-3', '0:35']] },
  { name: 'dr.vignesh_pandian', ig: 'https://www.instagram.com/dr.vignesh_pandian/',
    what: 'Dental tips reels for a dentist, with bold captions, graphics and cut-ins that make topics like brushing, braces and aligners easy to understand.',
    tags: ['Talking-head', 'Personal branding', 'Explainers'], vids: [['vignesh-1', '0:20'], ['vignesh-2', '0:28'], ['vignesh-3', '0:34']] },
  { name: 'returns.cloth', ig: null,
    what: 'Talking-head reels with animated captions, motion graphics and creative pacing that make every point land.',
    tags: ['Talking-head', 'Motion graphics', 'Short-form'], vids: [['returns-1', '0:25'], ['returns-2', '0:20'], ['returns-3', '0:19']] },
  { name: 'thegobathi', ig: 'https://www.instagram.com/thegobathi/',
    what: 'Finance explainer reels where on-screen visuals, captions and motion graphics make each idea easy to follow.',
    tags: ['Talking-head', 'Explainers', 'Motion graphics'], vids: [['gobathi-1', '0:52'], ['gobathi-2', '1:07'], ['gobathi-3', '0:52']] }
];
// Testimonials: replace with real client quotes, then set SHOW_PLACEHOLDER_TAGS to false.
const SHOW_PLACEHOLDER_TAGS = true;
const QUOTES = [
  ['Working with Faris was easy from day one. He understood the tone we wanted, and the reels came back clean, on time and ready to post.', 'Client name', 'Founder, brand name', 'linear-gradient(135deg,#54ace0,#a6dcff)'],
  ['Faris has a great sense of pacing for talking-head videos. The captions and cuts keep people watching, and he’s always open to feedback.', 'Client name', 'Creator, @handle', 'linear-gradient(135deg,#c6ff3d,#7fd1ff)'],
  ['Our content looks far more professional now. Faris adds visuals and motion that make each video easy to follow.', 'Client name', 'Marketing lead, company', 'linear-gradient(135deg,#ffb36b,#ff3fa4)']
];
const STAR = ['<path d="M50 0l12 38 38 12-38 12-12 38-12-38L0 50l38-12z" fill="#c6ff3d"/>', '<circle cx="50" cy="50" r="40" fill="#54ace0"/>', '<path d="M50 0l12 38 38 12-38 12-12 38-12-38L0 50l38-12z" fill="#ff3fa4"/>', '<circle cx="50" cy="50" r="34" fill="none" stroke="#ff9a3c" stroke-width="20"/>'];
const EXTRA = [['more-1', '0:29'], ['more-2', '0:41'], ['more-3', '0:32'], ['more-4', '1:05'], ['more-5', '1:05'], ['more-6', '0:51'], ['more-7', '0:34']];
const ALL = [...CLIENTS.flatMap(c => c.vids.map(([k, d], j) => ({ k, d, t: `${c.name} · Reel ${j + 1}`, ig: c.ig || '' }))),
  ...EXTRA.map(([k, d]) => ({ k, d, t: 'More work', ig: '' }))];
const PLAY = '<span class="play"><svg viewBox="0 0 24 24"><path d="M7 4.5v15l12.5-7.5z"/></svg></span>';
const vsrc = k => `assets/videos/${k}.mp4`, psrc = k => `assets/videos/previews/${k}.mp4`, poster = k => `assets/videos/posters/${k}.jpg`;

$('#specTrack').innerHTML = [0, 1, 2].map(() => SPECS.map(([t, , hot], i) =>
  `<div class="spec wide${hot ? ' hot' : ''}"><svg viewBox="0 0 100 100" aria-hidden="true">${STAR[i % 4]}</svg><b>${t}</b></div>`).join('')).join('');

const tile = it => `<button class="tile" type="button" data-k="${it.k}" data-t="${it.t}" data-ig="${it.ig}" aria-label="Play ${it.t} with sound, ${it.d}">${LITE
  ? `<img src="${poster(it.k)}" alt="" loading="lazy" width="432" height="768">`
  : `<video muted loop playsinline preload="none" poster="${poster(it.k)}" data-src="${psrc(it.k)}" aria-hidden="true"></video>`}${PLAY}</button>`;
const order1 = [0, 3, 12, 6, 9, 13, 1, 4, 14, 7, 10, 15], order2 = [16, 2, 5, 17, 8, 11, 18, 13, 3, 14, 6, 0];
$('#r1').innerHTML = order1.map(i => tile(ALL[i])).join('');
$('#r2').innerHTML = order2.map(i => tile(ALL[i])).join('');

$('#specList').innerHTML = SPECS.map(([t, d, p], i) =>
  `<li><span class="disp num"><span>0${i + 1}</span></span><div><h3 class="wide">${t}${p ? '<em class="prim">Primary</em>' : ''}</h3><p>${d}</p></div></li>`).join('');

$('#sw').innerHTML = SOFTWARE.map(([n, u, k], i) =>
  `<div class="swc" style="--i:${i}"><img class="sw-logo" src="assets/images/software/${k}.png" alt="" width="128" height="128"><b class="wide">${n}</b><span>${u}</span></div>`).join('');

$('#soft').innerHTML = SOFTSKILLS.map((s, i) => `<span class="sp wide v${i % 6}" style="--i:${i};--r:${TILT[i]}">${s}</span>`).join('');

$('#stack').innerHTML = CLIENTS.map((c, i) => `
  <article class="card" style="--i:${i}">
    <div class="c-head"><span class="disp c-num">0${i + 1}</span>
      <div class="c-who"><b class="wide">Client</b><span>${c.name}</span></div>
      ${c.ig ? `<a class="pill" href="${c.ig}" target="_blank" rel="noopener">View on Instagram ↗</a>` : ''}</div>
    <div class="c-body">
      <div class="c-info"><p>${c.what}</p><div class="tags">${c.tags.map(t => `<span>${t}</span>`).join('')}</div></div>
      <div class="c-vids">${c.vids.map(([k, d], j) => `
        <button class="vt" type="button" data-k="${k}" data-t="${c.name} · Reel ${j + 1}" data-ig="${c.ig || ''}" aria-label="Play ${c.name} reel ${j + 1} with sound, ${d}">
          <video muted loop playsinline preload="none" poster="${poster(k)}" ${LITE ? '' : `data-src="${psrc(k)}"`} aria-hidden="true"></video>
          ${PLAY}<span class="dur">${d}</span>
        </button>`).join('')}</div>
    </div>
  </article>`).join('');

const PERSON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="4.2"/><path d="M3.5 21c.8-4.3 4.3-6.8 8.5-6.8s7.7 2.5 8.5 6.8z"/></svg>';
$('#tq').innerHTML = QUOTES.map(([q, name, role, g]) =>
  `<figure class="q" style="margin:0">${SHOW_PLACEHOLDER_TAGS ? '<span class="ph-tag">Placeholder</span>' : ''}<p>${q}</p><footer><i class="av" style="--g:${g}">${PERSON}</i><div><b class="wide">${name}</b><small>${role}</small></div></footer></figure>`).join('');
if (!SHOW_PLACEHOLDER_TAGS) $('#tst .note').remove();

/* ---------- text splitting ---------- */
$$('[data-split]').forEach(el => {
  const t = el.textContent;
  el.setAttribute('aria-label', t);
  el.innerHTML = `<span class="fitw" aria-hidden="true" style="display:inline-block">${[...t].map((c, i) => `<span class="ch" style="--i:${i}">${c === ' ' ? ' ' : c}</span>`).join('')}</span>`;
});
const aboutP = $('#aboutP');
aboutP.innerHTML = aboutP.textContent.split(' ').map(w => `<span class="w">${w}</span>`).join(' ');

/* ---------- fit headlines to width ---------- */
const heroT = $('#heroT'), specH = $('#specH');
function fitEl(el, max, frac) {
  const inner = el.firstElementChild;
  el.style.fontSize = '100px';
  const w = inner.getBoundingClientRect().width;
  const avail = el.clientWidth * frac;
  el.style.fontSize = Math.min(max, Math.max(24, 100 * avail / w)) + 'px';
}
function fit() { fitEl(heroT, 9999, 0.995); fitEl(specH, 170, 0.98); }

/* ---------- elements & state ---------- */
const mWrap = $('#mWrap'), mImg = $('#mImg');
const specTrack = $('#specTrack');
const gal = $('#gal'), r1 = $('#r1'), r2 = $('#r2');
const panels = $$('.panel');
const mk = id => document.getElementById('mk-' + id);
const aboutH = $$('#aboutH .ch'), aboutW = $$('#aboutP .w');
const heads = [['#specH'], ['#skH'], ['#projH']].map(([s]) => [$$(s + ' .ch'), $(s)]);
const aboutObjs = $$('#about .obj'), contactObjs = $$('#contact .obj');
const cards = $$('.card');
const tst = $('#tst'), qs = $$('.q');
const emos = $$('.emo'), biz = $('#biz'), bizArt = $('#bizArt');
let vh = innerHeight, mx = 0, my = 0, tx = 0, ty = 0, trackX = 0, lastY = scrollY, vel = 0;

function layout() {
  vh = innerHeight;
  fit();
  panels.forEach(p => p.style.setProperty('--top', Math.min(0, vh - p.offsetHeight) + 'px'));
}

const docY = el => el.getBoundingClientRect().top + scrollY;
const fillLetters = (chs, p) => { const n = chs.length; chs.forEach((c, i) => c.style.setProperty('--f', clamp(p * (n + 2) - i - 1).toFixed(3))); };

function update() {
  const sy = scrollY;
  vel += ((sy - lastY) - vel) * 0.2; lastY = sy;

  // hero parallax + tilt
  if (sy < vh * 1.3) {
    mWrap.style.translate = `0 ${(-sy * 0.32).toFixed(1)}px`;
    heroT.style.translate = `0 ${(sy * 0.38).toFixed(1)}px`;
    heroT.style.opacity = clamp(1 - sy / (vh * 0.9)).toFixed(3);
    tx += (mx - tx) * 0.07; ty += (my - ty) * 0.07;
    mImg.style.transform = `perspective(1000px) rotateY(${(tx * 8).toFixed(2)}deg) rotateX(${(-ty * 5).toFixed(2)}deg)`;
  }

  // specialisation strip, speeds up with scroll velocity
  const third = specTrack.scrollWidth / 3;
  trackX -= 0.7 + Math.abs(vel) * 0.35;
  if (trackX <= -third) trackX += third;
  specTrack.style.transform = `translate3d(${trackX.toFixed(1)}px,0,0)`;

  // gallery rows slide in opposite directions, tiles grow in
  const gr = gal.getBoundingClientRect();
  if (gr.top < vh && gr.bottom > 0) {
    const gp = clamp((vh - gr.top) / (vh + gr.height));
    r1.style.transform = `translate3d(${(-gp * 26).toFixed(2)}%,0,0)`;
    r2.style.transform = `translate3d(${(-(1 - gp) * 26 + 6).toFixed(2)}%,0,0)`;
    gal.style.setProperty('--s', (0.8 + 0.2 * clamp(gp * 3)).toFixed(3));
  }

  // about
  const aY = mk('about').offsetTop;
  const ap = clamp((sy - (aY - vh)) / vh);
  fillLetters(aboutH, clamp((sy - (aY - vh * 0.8)) / (vh * 0.65)));
  const wp = clamp((sy - (aY - vh * 0.45)) / (vh * 0.85));
  const nw = aboutW.length;
  aboutW.forEach((w, i) => w.style.setProperty('--f', clamp(wp * (nw + 4) - i).toFixed(2)));
  const drift = clamp((sy - aY) / (vh * 1.4));
  aboutObjs.forEach((o, i) => {
    const [dx, dy, rot] = o.dataset.obj.split(',').map(Number);
    const e = 1 - (1 - ap) ** 3;
    const k = (i % 2 ? 1 : -1);
    const still = o.classList.contains('about-ph');
    o.style.transform = `translate3d(${(dx * (1 - e) + tx * (still ? 6 : 14) * k).toFixed(2)}vw,${(dy * (1 - e) - drift * (still ? 3 : 8) + ty * (still ? 4 : 10)).toFixed(2)}vh,0) rotate(${(rot * (1 - e) + drift * (still ? 4 : 25) * k).toFixed(1)}deg) scale(${(0.6 + 0.4 * e).toFixed(3)})`;
  });

  // section headings fill as they scroll in
  heads.forEach(([chs, el]) => {
    const r = el.getBoundingClientRect();
    if (r.top < vh * 1.1 && r.bottom > -vh * 0.2) fillLetters(chs, clamp((vh * 0.92 - r.top) / (vh * 0.55)));
  });

  // panels dim + shrink while the next panel slides over them
  for (let i = 0; i < panels.length - 2; i++) {
    const p = panels[i], n = panels[i + 1];
    const nt = n.getBoundingClientRect().top;
    const q = clamp(1 - nt / vh);
    const pr = p.getBoundingClientRect();
    if (q > 0 && pr.bottom > 0) {
      p.style.setProperty('--dim', (q * 0.55).toFixed(3));
      const pin = p.firstElementChild;
      pin.style.setProperty('--sc', (1 - q * 0.05).toFixed(4));
      pin.style.setProperty('--oy', (vh / 2 - pr.top).toFixed(0) + 'px');
    } else if (q === 0) {
      p.style.setProperty('--dim', 0); p.firstElementChild.style.setProperty('--sc', 1);
    }
  }

  // project cards: earlier cards shrink and dim as the next one stacks on top
  cards.forEach((c, i) => {
    const n = cards[i + 1];
    if (!n) return;
    const nt = n.getBoundingClientRect().top;
    const stick = vh * 0.10 + (i + 1) * 60;
    const q = clamp((vh - nt) / (vh - stick));
    c.style.setProperty('--cs', (1 - q * 0.05).toFixed(4));
    c.style.setProperty('--cd', (q * 0.45).toFixed(3));
  });

  // testimonials float at different speeds
  const tr = tst.getBoundingClientRect();
  if (tr.top < vh && tr.bottom > 0) {
    const tp = clamp((vh - tr.top) / (vh + tr.height));
    const sp = [70, -30, 110];
    qs.forEach((q, i) => { q.style.transform = `translate3d(0,${((0.5 - tp) * sp[i % 3]).toFixed(1)}px,0)`; });
    emos.forEach(e => { const d = +e.dataset.emo; e.style.transform = `translate3d(0,${((0.5 - tp) * 120 * d).toFixed(1)}px,0) rotate(${((tp - 0.5) * 40 * d).toFixed(1)}deg)`; });
  }

  // business card star spins with scroll
  const br = biz.getBoundingClientRect();
  if (br.top < vh && br.bottom > 0) {
    const bp = clamp((vh - br.top) / (vh + br.height));
    bizArt.style.transform = `translate3d(0,${((0.5 - bp) * 80).toFixed(1)}px,0) rotate(${(bp * 220 - 60).toFixed(1)}deg)`;
  }

  // contact objects fly in
  const cr = mk('contact').getBoundingClientRect();
  const cp = clamp((vh - cr.top) / vh);
  const e = 1 - (1 - cp) ** 3;
  contactObjs.forEach((o, i) => {
    const [dx, dy, rot] = o.dataset.obj.split(',').map(Number);
    o.style.transform = `translate3d(${(dx * (1 - e) + tx * 10 * (i ? -1 : 1)).toFixed(2)}vw,${(dy * (1 - e) + ty * 8).toFixed(2)}vh,0) rotate(${(rot * (1 - e)).toFixed(1)}deg)`;
  });
}

/* ---------- reveal on view ---------- */
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: 0.2 });
[...$$('.svc li'), $('#sw'), $('#soft'), $('#cLeft'), $('#shapes')].forEach(el => io.observe(el));

/* ---------- muted previews play only while on screen ---------- */
const vio = new IntersectionObserver(es => es.forEach(en => {
  const v = en.target;
  if (en.isIntersecting) {
    if (!v.getAttribute('src')) v.src = v.dataset.src;
    const pr = v.play(); if (pr) pr.catch(() => {});
  } else if (!v.paused) v.pause();
}), { rootMargin: '150px 0px' });
$$('video[data-src]').forEach(v => vio.observe(v));

/* ---------- video lightbox ---------- */
const lb = $('#lb'), lbv = $('#lbv'), lbIg = $('#lbIg'), lbT = $('#lbT');
let lastFocus = null;
function openVideo(btn) {
  lastFocus = btn;
  lbT.textContent = btn.dataset.t;
  const ig = btn.dataset.ig;
  if (ig) { lbIg.href = ig; lbIg.hidden = false; } else lbIg.hidden = true;
  lbv.src = vsrc(btn.dataset.k);
  lbv.poster = poster(btn.dataset.k);
  lb.hidden = false;
  if (lenis) lenis.stop();
  const pr = lbv.play(); if (pr) pr.catch(() => {});
  $('#lbX').focus({ preventScroll: true });
}
function closeVideo() {
  lbv.pause(); lbv.removeAttribute('src'); lbv.load();
  lb.hidden = true;
  if (lenis) lenis.start();
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}
document.addEventListener('click', ev => { const b = ev.target.closest('.vt, .tile'); if (b) openVideo(b); });
$('#lbX').addEventListener('click', closeVideo);
lb.addEventListener('click', ev => { if (ev.target === lb) closeVideo(); });
addEventListener('keydown', ev => { if (ev.key === 'Escape' && !lb.hidden) closeVideo(); });

/* ---------- smooth scroll & navigation ---------- */
let lenis = null;
if (!RM && window.Lenis) {
  try { lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 1 }); root.style.scrollBehavior = 'auto'; } catch (err) { lenis = null; }
}
$$('[data-go]').forEach(a => a.addEventListener('click', ev => {
  const id = a.dataset.go;
  const target = id === 'top' ? 0 : mk(id).offsetTop + (id === 'about' ? 0 : 2);
  ev.preventDefault();
  if (lenis) lenis.scrollTo(target, { duration: 1.6 }); else scrollTo({ top: target, behavior: RM ? 'auto' : 'smooth' });
}));

addEventListener('pointermove', ev => { mx = ev.clientX / innerWidth * 2 - 1; my = ev.clientY / innerHeight * 2 - 1; }, { passive: true });

/* ---------- contact form ----------
   To get messages in your inbox, fill in ONE of these two lines (see README):
   FORM_ENDPOINT  -> your Formspree form URL, e.g. 'https://formspree.io/f/abcdwxyz'
   WEB3FORMS_KEY  -> your Web3Forms access key */
const FORM_ENDPOINT = '';
const WEB3FORMS_KEY = '';
const MAIL = 'farishaueng123@gmail.com';
$('#form').addEventListener('submit', async ev => {
  ev.preventDefault();
  const f = ev.target, st = $('#status'), btn = f.querySelector('.send');
  if (f._gotcha && f._gotcha.value) return;
  if (!f.name.value.trim() || !/^\S+@\S+\.\S+$/.test(f.email.value)) { st.textContent = 'Please add your name and a valid email.'; return; }
  const first = f.name.value.trim().split(' ')[0];
  const url = FORM_ENDPOINT || (WEB3FORMS_KEY ? 'https://api.web3forms.com/submit' : '');
  if (!url) { st.textContent = `Thanks, ${first}! This form isn't connected yet, so nothing was sent. Please email ${MAIL} directly.`; return; }
  const data = new FormData(f);
  data.delete('_gotcha');
  if (WEB3FORMS_KEY && !FORM_ENDPOINT) { data.append('access_key', WEB3FORMS_KEY); data.append('subject', 'New message from your portfolio site'); }
  btn.disabled = true; st.textContent = 'Sending…';
  try {
    const r = await fetch(url, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    st.textContent = `Thanks, ${first}! Your message was sent. I'll get back to you soon.`;
    f.reset();
  } catch (err) {
    st.textContent = `Sorry, the message couldn't be sent. Please email ${MAIL} directly.`;
  } finally { btn.disabled = false; }
});

/* ---------- start ---------- */
layout();
if (RM) {
  [...aboutH, ...aboutW, ...heads.flatMap(h => h[0])].forEach(c => c.style.setProperty('--f', 1));
  gal.style.setProperty('--s', 1);
  $$('.svc li, #sw, #soft, #cLeft, #shapes').forEach(el => el.classList.add('in'));
}
const loop = t => { if (lenis) lenis.raf(t); if (!RM) update(); requestAnimationFrame(loop); };
requestAnimationFrame(loop);
addEventListener('resize', layout);
const ro = new ResizeObserver(() => layout()); ro.observe($('#main'));
(document.fonts ? document.fonts.ready : Promise.resolve()).then(layout);
requestAnimationFrame(() => root.classList.add('go'));
setTimeout(layout, 600);
}
