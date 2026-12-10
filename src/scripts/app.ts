const TZ = 'Europe/Prague';
const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s);
const $$ = <T extends HTMLElement = HTMLElement>(s: string) => Array.from(document.querySelectorAll<T>(s));
const TEL = '+420777842915';

function prague(d = new Date()) {
  const p: Record<string, string> = {};
  new Intl.DateTimeFormat('en-US', { timeZone: TZ, weekday: 'short', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })
    .formatToParts(d).forEach((x) => (p[x.type] = x.value));
  return { wd: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), y: +p.year, m: +p.month, d: +p.day, h: +p.hour, min: +p.minute };
}

function status() {
  const n = prague();
  const work = n.wd >= 1 && n.wd <= 5;
  const mins = n.h * 60 + n.min;
  if (work && mins >= 540 && mins < 1140) return { open: true, text: 'Otevřeno · zavíráme v 19:00' };
  let when = 'v pondělí v 9:00';
  if (work && mins < 540) when = 'dnes v 9:00';
  else if (n.wd >= 1 && n.wd <= 4) when = 'zítra v 9:00';
  return { open: false, text: `Zavřeno · otevíráme ${when}` };
}

function paintStatus() {
  const s = status();
  $$('[data-status]').forEach((el) => {
    el.classList.toggle('is-open', s.open);
    const b = el.querySelector('b');
    if (b) b.textContent = s.text;
  });
}
paintStatus();
setInterval(paintStatus, 60000);

/* header + menu */
const hdr = $('#hdr')!;
const menu = $('#menu')!;
const menuBtn = $('#menu-btn')!;
let lastY = 0;
const onScroll = () => {
  const y = window.scrollY;
  hdr.classList.toggle('solid', y > 40);
  if (y > lastY + 6 && y > 400 && !menu.classList.contains('open')) hdr.classList.add('away');
  else if (y < lastY - 6 || y <= 400) hdr.classList.remove('away');
  lastY = y;
};
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });
function setMenu(open: boolean) {
  if (open) hdr.classList.remove('away');
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Zavřít nabídku' : 'Otevřít nabídku');
  menuBtn.textContent = open ? 'Zavřít' : 'Menu';
  document.documentElement.classList.toggle('lock', open);
}
menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
$$('[data-close-menu]').forEach((a) => a.addEventListener('click', () => setMenu(false)));

/* drawer */
const drawer = $<HTMLDialogElement>('#drawer')!;
const form = $<HTMLFormElement>('#book')!;
const done = $('#done')!;
const err = $('#err')!;
const sms = $<HTMLAnchorElement>('#sms')!;
const daysBox = $('#days')!;

function buildDays() {
  const n = prague();
  const base = Date.UTC(n.y, n.m - 1, n.d);
  const out: { v: string; l: string }[] = [];
  const wdFmt = new Intl.DateTimeFormat('cs-CZ', { weekday: 'short', timeZone: 'UTC' });
  for (let i = 0; out.length < 6 && i < 14; i++) {
    const dt = new Date(base + i * 864e5);
    const wd = dt.getUTCDay();
    if (wd === 0 || wd === 6) continue;
    if (i === 0 && n.h >= 18) continue;
    const short = `${dt.getUTCDate()}. ${dt.getUTCMonth() + 1}.`;
    const w = wdFmt.format(dt);
    const label = i === 0 ? 'Dnes' : i === 1 ? 'Zítra' : `${w.charAt(0).toUpperCase()}${w.slice(1)} ${short}`;
    out.push({ v: `${label} (${w} ${short})`, l: label });
  }
  daysBox.innerHTML = out
    .map((d, i) => `<label><input type="radio" name="day" value="${d.v}" ${i === 0 ? 'checked' : ''} /><span>${d.l}</span></label>`)
    .join('');
}

function values() {
  const f = new FormData(form);
  return {
    service: String(f.get('service') || ''),
    barber: String(f.get('barber') || ''),
    day: String(f.get('day') || ''),
    time: String(f.get('time') || ''),
    name: String(f.get('name') || '').trim(),
    phone: String(f.get('phone') || '').trim(),
  };
}
function updateSms() {
  const v = values();
  const who = v.barber === 'Kdokoliv' ? '' : `, holič ${v.barber}`;
  const body = `Dobrý den, chtěl(a) bych se objednat: ${v.service}${who}, ${v.day}, ${v.time}.${v.name ? ' ' + v.name : ''}`;
  sms.href = `sms:${TEL}?body=${encodeURIComponent(body)}`;
}

function openDrawer() {
  setMenu(false);
  form.hidden = false;
  done.hidden = true;
  err.hidden = true;
  buildDays();
  updateSms();
  if (!drawer.open) drawer.showModal();
  document.documentElement.classList.add('lock');
}
$$('[data-open-booking]').forEach((b) => b.addEventListener('click', openDrawer));
$$('[data-close-drawer]').forEach((b) => b.addEventListener('click', () => drawer.close()));
drawer.addEventListener('click', (e) => { if (e.target === drawer) drawer.close(); });
drawer.addEventListener('close', () => document.documentElement.classList.remove('lock'));
form.addEventListener('input', updateSms);
form.addEventListener('change', updateSms);
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const v = values();
  if (v.name.length < 2 || v.phone.replace(/\D/g, '').length < 9) {
    err.hidden = false;
    return;
  }
  err.hidden = true;
  const who = v.barber === 'Kdokoliv' ? '' : ` u holiče ${v.barber}`;
  $('#done-text')!.textContent = `Díky, ${v.name}. Rezervujeme vám: ${v.service}${who}, ${v.day}, ${v.time}.`;
  form.hidden = true;
  done.hidden = false;
  drawer.scrollTo({ top: 0 });
});

/* animace */
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const prog = document.createElement('div');
prog.className = 'prog';
document.body.append(prog);
const heroImg = $('.hero-img');
const pimgs = $$<HTMLElement>('.c-img img');
let queued = false;
function frame() {
  queued = false;
  const y = window.scrollY;
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  prog.style.transform = `scaleX(${Math.min(1, y / max)})`;
  if (calm) return;
  if (heroImg && y < window.innerHeight * 1.2) heroImg.style.transform = `translate3d(0,${y * 0.2}px,0)`;
  pimgs.forEach((im) => {
    const r = im.parentElement!.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight) return;
    const k = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
    im.style.transform = `translate3d(0,${k * -30}px,0)`;
  });
}
window.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(frame); } }, { passive: true });
frame();

function countUp(el: HTMLElement) {
  const t0 = performance.now();
  const step = (t: number) => {
    const k = Math.min((t - t0) / 1600, 1);
    el.textContent = (4.9 * (1 - Math.pow(1 - k, 3))).toFixed(1).replace('.', ',');
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

if (!calm) {
  document.documentElement.classList.add('js');
  const score = $('.score .big');
  if (score) score.textContent = '0,0';
  $$('.sec-head,.grp,.row,.c-txt>*,.people li,.quotes blockquote,.score>*,.v-info>*,.map').forEach((el) => (el.dataset.reveal = '1'));
  $$('.c-img').forEach((el) => (el.dataset.reveal = 'clip'));
  const io = new IntersectionObserver((entries) => {
    let i = 0;
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target as HTMLElement;
      el.style.setProperty('--d', `${Math.min(i++, 5) * 0.08}s`);
      el.classList.add('in');
      io.unobserve(el);
      if (el === score) countUp(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('[data-reveal]').forEach((el) => io.observe(el));
}