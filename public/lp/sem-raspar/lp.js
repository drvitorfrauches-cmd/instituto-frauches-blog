/* Instituto Frauches — página "Transplante sem raspar" (destino dos anúncios) */

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

/* ---------- WhatsApp com mensagem própria e origem do anúncio ---------- */
const PHONE = '5527992858541';
const params = new URLSearchParams(location.search);
const origem = params.get('utm_campaign') || params.get('utm_source') || (params.has('gclid') ? 'google-ads' : 'site');
const msg = `Olá! Vi a página do transplante sem raspar e quero saber se o meu caso pode ser feito sem raspar. (origem: ${origem})`;
const waUrl = `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
$$('[data-wa]').forEach(a => { a.href = waUrl; a.target = '_blank'; a.rel = 'noopener'; });

/* ---------- Google Ads: carrega só quando o ID for preenchido no HTML ---------- */
const ads = window.FRAUCHES_ADS || {};
window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }
if (ads.id) {
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${ads.id}`;
  document.head.append(s);
  gtag('js', new Date());
  gtag('config', ads.id);
}
function track(kind) {
  window.dataLayer.push({ event: 'lead_click', canal: kind, pagina: 'sem-raspar' });
  if (ads.id && ads.label) gtag('event', 'conversion', { send_to: `${ads.id}/${ads.label}` });
}
document.addEventListener('click', e => {
  if (e.target.closest('[data-wa]')) track('whatsapp');
  else if (e.target.closest('[data-tel]')) track('telefone');
});

/* ---------- Ilustração: fios longos que ficam; poucas unidades retiradas com o fio curto ---------- */
const svg = $('[data-strands]');
if (svg) {
  const NS = 'http://www.w3.org/2000/svg';
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const el = (name, attrs) => { const n = document.createElementNS(NS, name); for (const k in attrs) n.setAttribute(k, attrs[k]); return n; };

  // linha do couro cabeludo: arco suave
  const skinY = x => 430 - Math.sin((x / 560) * Math.PI) * 120;
  svg.append(el('path', { d: `M0 ${skinY(0)} ${Array.from({ length: 57 }, (_, i) => `L${i * 10} ${skinY(i * 10).toFixed(1)}`).join(' ')}`, class: 'scalp' }));

  const cutAt = new Set([14, 23, 31, 46, 58, 67]);
  const marks = [];
  for (let i = 0; i < 78; i++) {
    const x = 18 + i * 6.8 + (rand() - .5) * 4;
    const y = skinY(x);
    const lean = (x - 280) / 280; // fios penteados para os lados a partir do centro
    if (cutAt.has(i)) {
      // unidade retirada pelo punch: sai do couro cabeludo com o fio cortado curto
      const g = el('g', { class: 'cut' });
      const lift = 30;
      const stub = 16;
      g.append(el('path', { d: `M${x.toFixed(1)} ${(y - lift).toFixed(1)} L${(x + lean * 4).toFixed(1)} ${(y - lift - stub).toFixed(1)}`, class: 'out' }));
      g.append(el('circle', { cx: x, cy: y - lift + 2, r: 3 }));
      g.append(el('circle', { cx: x, cy: y + 1, r: 4.5, class: 'site' }));
      svg.append(g);
      marks.push({ x, y });
      continue;
    }
    const len = 170 + rand() * 90;
    const bend = 70 + rand() * 60;
    const x2 = x + lean * bend + (rand() - .5) * 20;
    const y2 = y - len + Math.abs(lean) * 60;
    const cx = x + lean * 10, cy = y - len * .7;
    const p = el('path', { d: `M${x.toFixed(1)} ${y.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`, class: 'hair' });
    p.style.setProperty('--d', `${(i * 14) % 900}ms`);
    p.style.opacity = (0.35 + rand() * 0.5).toFixed(2);
    svg.append(p);
  }
  // chamada para uma das unidades retiradas
  const m = marks[3];
  if (m) {
    svg.append(el('line', { x1: m.x, y1: m.y + 8, x2: m.x + 40, y2: m.y + 58, class: 'callout' }));
    const t = el('text', { x: m.x + 46, y: m.y + 64, class: 'callout-text' });
    t.textContent = 'UNIDADE RETIRADA';
    svg.append(t);
  }
}

/* ---------- Header, CTA móvel e revelação ---------- */
const header = $('[data-header]');
const mobileCta = $('.mobile-cta');
const hero = $('.lp-hero');
const onScroll = () => {
  header.classList.toggle('is-solid', scrollY > 40);
  mobileCta.classList.toggle('is-visible', scrollY > hero.offsetHeight * 0.6);
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('.reveal').forEach(n => io.observe(n));
} else {
  $$('.reveal').forEach(n => n.classList.add('is-in'));
}
