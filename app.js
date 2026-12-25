(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (!motion.matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
    }), { threshold: .08 });
    document.querySelectorAll('.how,.support,.faq').forEach(el => { el.classList.add('reveal'); observer.observe(el); });
  }
  if (!motion.matches && matchMedia('(pointer:fine)').matches) {
    document.querySelectorAll('.category').forEach(card => card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', ((e.clientX-r.left)/r.width*100)+'%');
      card.style.setProperty('--my', ((e.clientY-r.top)/r.height*100)+'%');
    }));
  }
})();
(() => {
 const banner = document.querySelector('.banner');
 if (!banner || matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(pointer:fine)').matches) return;
 banner.addEventListener('pointermove', event => {
   const r = banner.getBoundingClientRect();
   banner.style.setProperty('--bx', ((event.clientX-r.left)/r.width-.5)*10+'px');
   banner.style.setProperty('--by', ((event.clientY-r.top)/r.height-.5)*7+'px');
 });
 banner.addEventListener('pointerleave', () => { banner.style.setProperty('--bx','0px'); banner.style.setProperty('--by','0px'); });
})();
