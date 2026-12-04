/** Натиснутий пункт меню лишається підкресленим, поки меню видно на екрані */
export function activeLinks(root: HTMLElement) {
  const links = root.querySelectorAll<HTMLAnchorElement>('nav a');
  const activate = (active?: HTMLAnchorElement) =>
    links.forEach((link) => link.toggleAttribute('data-active', link === active));

  links.forEach((link) => link.addEventListener('click', () => activate(link)));

  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) activate();
  }).observe(root);
}
