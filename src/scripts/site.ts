/**
 * Comportamiento común de todas las páginas:
 * 1) Estado de la oficina en tiempo real («Abierto ahora»), calculado con su horario y la hora de Bilbao.
 * 2) Menú móvil.
 * 3) Aparición del plano (una sola vez; nada se oculta si no hay JS).
 * 4) Desplazamiento suave (Lenis), apagado si el sistema pide menos movimiento.
 * 5) Vídeo de cabecera: se carga después de la página y solo si conviene (sin «ahorro de datos» ni menos movimiento).
 */
import Lenis from 'lenis';
import { hours } from '../data/site';

const calma = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const lenis = calma
  ? null
  : new Lenis({ autoRaf: true, lerp: 0.12, anchors: { offset: -80 }, stopInertiaOnNavigate: true });

const DAY = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const fmt = (m: number) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;

function madridNow() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Madrid',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '0';
  const wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  return { day: wd, minutes: Number(get('hour')) * 60 + Number(get('minute')) };
}

export function officeStatus() {
  const { day, minutes } = madridNow();
  const today = hours.filter((h) => h.day === day).sort((a, b) => a.open - b.open);
  const current = today.find((h) => minutes >= h.open && minutes < h.close);
  if (current) return { open: true, text: `Abierto ahora · hasta las ${fmt(current.close)}` };
  const laterToday = today.find((h) => h.open > minutes);
  if (laterToday) return { open: false, text: `Cerrado · abrimos a las ${fmt(laterToday.open)}` };
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    const first = hours.filter((h) => h.day === d).sort((a, b) => a.open - b.open)[0];
    if (first) {
      const when = i === 1 ? 'mañana' : `el ${DAY[d]}`;
      return { open: false, text: `Cerrado · abrimos ${when} a las ${fmt(first.open)}` };
    }
  }
  return { open: false, text: 'Cerrado' };
}

function paintStatus() {
  const s = officeStatus();
  document.querySelectorAll<HTMLElement>('[data-office-status]').forEach((el) => {
    el.dataset.open = String(s.open);
    const t = el.querySelector<HTMLElement>('[data-office-text]');
    if (t) t.textContent = s.text;
  });
}

function menu() {
  const btn = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const panel = document.getElementById('menu-movil');
  if (!btn || !panel) return;
  const close = () => {
    btn.setAttribute('aria-expanded', 'false');
    panel.hidden = true;
    document.documentElement.classList.remove('menu-open');
    lenis?.start();
  };
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    if (open) return close();
    btn.setAttribute('aria-expanded', 'true');
    panel.hidden = false;
    document.documentElement.classList.add('menu-open');
    lenis?.stop();
    panel.querySelector<HTMLElement>('a, button')?.focus();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
      close();
      btn.focus();
    }
  });
  window.matchMedia('(min-width: 64rem)').addEventListener('change', (e) => e.matches && close());
}

function reveal() {
  const items = document.querySelectorAll<HTMLElement>('[data-draw]');
  if (!items.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-drawn');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -12% 0px' },
  );
  items.forEach((el) => {
    // solo se prepara la animación si el elemento aún no se ve: nada desaparece al cargar
    const r = el.getBoundingClientRect();
    if (r.top > window.innerHeight) {
      el.classList.add('will-draw');
      io.observe(el);
    }
  });
}

function cine() {
  const videos = document.querySelectorAll<HTMLVideoElement>('video[data-cine]');
  if (!videos.length || calma) return;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType ?? '')) return;
  const start = () =>
    videos.forEach((v) => {
      v.querySelectorAll<HTMLSourceElement>('source[data-src]').forEach((src) => (src.src = src.dataset.src!));
      v.load();
      v.addEventListener('playing', () => v.closest('[data-cine-marco]')?.classList.add('is-rodando'), { once: true });
      v.play().catch(() => {});
      // fuera de pantalla, se pausa
      new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) v.pause();
        else if (!v.dataset.pausado) v.play().catch(() => {});
      }).observe(v);
    });
  const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => void }).requestIdleCallback;
  const later = () => (idle ? idle(start, { timeout: 1500 }) : setTimeout(start, 300));
  if (document.readyState === 'complete') later();
  else window.addEventListener('load', later, { once: true });
}

paintStatus();
setInterval(paintStatus, 60_000);
menu();
reveal();
cine();
