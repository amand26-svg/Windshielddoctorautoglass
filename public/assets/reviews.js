/* Google Places review carousel. Customer text is shown only if returned by Google. */
(() => {
  'use strict';
  const cards = document.getElementById('google-review-cards');
  if (!cards) return;
  const empty = document.getElementById('review-empty');
  const nav = document.getElementById('review-nav');
  const disclosure = document.getElementById('reviews-disclosure');
  const mapsLink = document.getElementById('reviews-google-link');
  let started = false;
  const externalLink = (url, label) => {
    if (!url || !/^https:\/\//i.test(url)) return null;
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = label;
    return a;
  };
  async function loadReviews() {
    if (started) return;
    started = true;
    try {
      const response = await fetch('/api/reviews', { cache: 'no-store' });
      if (!response.ok) return;
      const data = await response.json();
      if (!data.available || !Array.isArray(data.reviews) || !data.reviews.length) return;
      if (data.mapsUrl && /^https:\/\//i.test(data.mapsUrl)) {
        mapsLink.href = data.mapsUrl;
      }
      cards.replaceChildren();
      for (const review of data.reviews) {
        const article = document.createElement('article');
        article.className = 'review-card';
        const header = document.createElement('div');
        header.className = 'review-card-top';
        const stars = document.createElement('span');
        stars.className = 'review-stars';
        const rating = Number.isFinite(review.rating) ? Math.round(review.rating) : 0;
        stars.textContent = '★'.repeat(rating) + '☆'.repeat(5-rating);
        stars.setAttribute('aria-label', rating + ' out of 5 stars');
        const source = document.createElement('span');
        source.className = 'review-source';
        source.textContent = 'Google Maps';
        header.append(stars,source);
        const quote = document.createElement('p');
        quote.className = 'review-quote';
        quote.textContent = review.text;
        const byline = document.createElement('div');
        byline.className = 'review-byline';
        if (review.authorPhoto && /^https:\/\//i.test(review.authorPhoto)) {
          const avatar = document.createElement('img');
          avatar.src = review.authorPhoto;
          avatar.width = 36;
          avatar.height = 36;
          avatar.loading = 'lazy';
          avatar.referrerPolicy = 'no-referrer';
          avatar.alt = '';
          byline.append(avatar);
        }
        const credit = document.createElement('div');
        const author = externalLink(review.authorUrl, review.author) || document.createElement('strong');
        if (author.tagName === 'STRONG') author.textContent = review.author;
        author.className = 'review-author';
        credit.append(author);
        if (review.published) {
          const date = document.createElement('small');
          date.textContent = review.published;
          credit.append(date);
        }
        byline.append(credit);
        const open = externalLink(review.reviewUrl || data.mapsUrl, 'View review on Google Maps ↗');
        article.append(header,quote,byline);
        if (open) {
          open.className = 'review-open';
          article.append(open);
        }
        cards.append(article);
      }
      empty.hidden = true;
      nav.hidden = data.reviews.length <= 1;
      disclosure.hidden = false;
      if (nav.hidden) return;
      const step = direction => cards.scrollBy({ left: direction * (cards.querySelector('.review-card')?.getBoundingClientRect().width + 18 || 360), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      document.getElementById('reviews-prev').addEventListener('click', () => step(-1));
      document.getElementById('reviews-next').addEventListener('click', () => step(1));
    } catch (_) {
      // Leave the honest Google Maps link visible if review retrieval is unavailable.
    }
  }
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(item => item.isIntersecting)) { observer.disconnect(); loadReviews(); }
    }, { rootMargin: '160px' });
    observer.observe(cards.closest('.reviews-band'));
  } else loadReviews();
})();
