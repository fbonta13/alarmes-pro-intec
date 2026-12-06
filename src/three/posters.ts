// Low tier: static posters rendered from the 3D scene, swapped per chapter.
export function startPosters(el: HTMLElement) {
  el.classList.add('is-posters');
  const img = document.createElement('img');
  img.alt = '';
  img.decoding = 'async';
  img.className = 'stage-poster';
  const chapters = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'));
  let current = 0;
  let scrolled = false;
  const show = (n: number) => {
    // Chapter 1 keeps the line drawing until the visitor scrolls, so the H1 stays the LCP element.
    if (n === current || (n === 1 && !scrolled)) return;
    current = n;
    img.src = `/posters/ch${n}.webp`;
    if (!img.isConnected) el.appendChild(img);
    el.classList.add('has-poster');
  };
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && show(Number((e.target as HTMLElement).dataset.chapter))),
    { rootMargin: '-45% 0px -45% 0px' },
  );
  chapters.forEach((c) => io.observe(c));
  addEventListener('scroll', () => { scrolled = true; }, { once: true, passive: true });
}
