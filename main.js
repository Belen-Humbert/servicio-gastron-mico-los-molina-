/* =============================================
   main.js — Servicio Los Molina
   ============================================= */

const WHATSAPP_NUMERO = '5492617091553'; // Oscar

document.addEventListener('DOMContentLoaded', () => {

  // ===== NAV: fondo al hacer scroll =====
  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ===== MENÚ MOBILE =====
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  const setMenu = (open) => {
    hamburger.classList.toggle('active', open);
    mobileMenu.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    hamburger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    if (open) nav.classList.add('scrolled');
    else onScroll();
  };

  hamburger.addEventListener('click', () => setMenu(!mobileMenu.classList.contains('open')));
  mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  // ===== ANIMACIONES DE ENTRADA =====
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(el => observer.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('visible'));
  }

  // ===== FORMULARIO → WHATSAPP =====
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const get = (key) => (data.get(key) || '').toString().trim();

    const fecha = get('fecha')
      ? new Date(get('fecha') + 'T12:00:00').toLocaleDateString('es-AR')
      : '';

    const lineas = [
      `¡Hola! ${get('nombre') ? `Soy ${get('nombre')} y q` : 'Q'}uiero consultar por un presupuesto.`,
      `• Evento: ${get('evento')}`,
      fecha && `• Fecha: ${fecha}`,
      get('invitados') && `• Invitados: ${get('invitados')}`,
      get('lugar') && `• Lugar: ${get('lugar')}`,
    ].filter(Boolean);

    const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(lineas.join('\n'))}`;
    window.open(url, '_blank', 'noopener');
  });

  // ===== AÑO DEL FOOTER =====
  document.getElementById('year').textContent = new Date().getFullYear();
});
