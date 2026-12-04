// Горизонтальний свайп: 1 — наступне, -1 — попереднє. Вертикальну прокрутку не чіпає
export function onSwipe(element: HTMLElement, callback: (step: 1 | -1) => void) {
  let start: Touch | undefined;

  element.addEventListener(
    'touchstart',
    (event) => {
      start = event.touches.length === 1 ? event.touches[0] : undefined;
    },
    { passive: true },
  );

  element.addEventListener('touchend', (event) => {
    if (!start) return;
    const { clientX, clientY } = event.changedTouches[0];
    const x = clientX - start.clientX;
    const y = clientY - start.clientY;
    start = undefined;
    if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y)) callback(x < 0 ? 1 : -1);
  });
}
