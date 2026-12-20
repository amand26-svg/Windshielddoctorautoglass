/* Windshield Doctor — customer reviews carousel.
   Review cards are rendered as static HTML and scrolled horizontally with keyboard, button, and touch support. */
(() => {
  'use strict';
  const strip = document.getElementById('review-cards');
  if (!strip) return;
  const prev = document.getElementById('reviews-prev');
  const next = document.getElementById('reviews-next');
  const counter = document.getElementById('review-position');
  const cards = [...strip.querySelectorAll('.review-card')];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const visible = () => {
    if (!cards.length) return 1;
    const cardW = cards[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(strip).gap) || 0;
    return Math.max(1, Math.round((strip.clientWidth + gap) / (cardW + gap)));
  };
  const current = () => {
    if (!cards.length) return 0;
    const left = strip.getBoundingClientRect().left;
    let closest = 0, dist = Infinity;
    cards.forEach((card,i) => {
      const d=Math.abs(card.getBoundingClientRect().left - left);
      if (d < dist){dist=d;closest=i;}
    });
    return closest;
  };
  function update() {
    const start = current();
    const per = visible();
    const end = Math.min(cards.length,start+per);
    if (counter) counter.textContent = `${start+1}–${end} of ${cards.length}`;
    if (prev) prev.disabled = strip.scrollLeft <= 2;
    if (next) next.disabled = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 3;
  }
  function slide(step){
    if(!cards.length)return;
    const target = Math.min(cards.length-1, Math.max(0,current()+step*visible()));
    cards[target].scrollIntoView({behavior:reduceMotion.matches?'instant':'smooth',block:'nearest',inline:'start'});
  }
  prev?.addEventListener('click', () => slide(-1));
  next?.addEventListener('click', () => slide(1));
  strip.addEventListener('keydown', e=> {
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault(); slide(e.key==='ArrowRight'?1:-1);
    }
  });
  strip.addEventListener('scroll',()=>requestAnimationFrame(update),{passive:true});
  window.addEventListener('resize', update,{passive:true});
  update();
})();
