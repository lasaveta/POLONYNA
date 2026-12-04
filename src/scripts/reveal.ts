import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// На мобільному анімації ледь помітні: менший зсув, без розмиття, літери майже разом
const desktop = window.matchMedia('(min-width: 1024px)').matches;

const OFFSET = desktop ? 30 : 8;
const DURATION = 0.6;
const STAGGER = 0.1;
const VIEWPORT = 0.88; // блок з'являється, коли його верх піднявся до 88% висоти екрана
const BOTTOM_GAP = 100; // блоки в самому низу сторінки з'являються трохи раніше її кінця

const below = (el: Element) => el.getBoundingClientRect().top >= window.innerHeight;

const start = (self: ScrollTrigger) => {
  const el = self.trigger!;
  const top = el.getBoundingClientRect().top + window.scrollY - Number(gsap.getProperty(el, 'y'));
  return Math.min(
    top - window.innerHeight * VIEWPORT,
    ScrollTrigger.maxScroll(window) - BOTTOM_GAP,
  );
};

interface Options {
  /** Картки сітки: з'являються по черзі */
  cards?: boolean;
  /** Спільний блок, за появою якого стартують усі елементи */
  trigger?: string;
}

/** М'яка поява при скролі. Те, що вже видно під час завантаження, не ховається */
export function reveal(selector: string, { cards = false, trigger }: Options = {}) {
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    const group = trigger ? document.querySelector(trigger) : null;
    const elements = gsap.utils
      .toArray<HTMLElement>(selector)
      .filter((el) => below(group ?? el));
    if (!elements.length) return;

    gsap.set(elements, { opacity: 0, y: OFFSET });

    const show = (targets: Element[]) => {
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration: DURATION,
        ease: 'power2.out',
        stagger: cards ? STAGGER : 0,
        clearProps: 'opacity,transform',
      });
    };

    if (group) {
      ScrollTrigger.create({ trigger: group, start, once: true, onEnter: () => show(elements) });
    } else {
      ScrollTrigger.batch(elements, { start, once: true, onEnter: show });
    }
  });
}

// stagger — за скільки секунд стартують усі літери заголовка чи всі слова абзацу
const TITLE = desktop
  ? { y: 12, blur: 6, duration: 0.8, stagger: 0.5, ease: 'sine.out' }
  : { y: 4, blur: 0, duration: 0.6, stagger: 0.15, ease: 'sine.out' };
const TEXT = desktop
  ? { y: 15, duration: 0.5, stagger: 0.4, ease: 'sine.out' }
  : { y: 4, duration: 0.5, stagger: 0.15, ease: 'sine.out' };
const NAME_Y = desktop ? '0.15em' : '0.04em'; // літери назви великі, тож зсув залежить від їхнього розміру
const TEXT_DELAY = 0.2; // текст іде слідом за заголовком

/** Ділить текст на слова. Рядки переносяться як звичайно */
function splitWords(el: HTMLElement) {
  const text = el.textContent!;
  const words: HTMLElement[] = [];
  const content = document.createElement('span');
  content.setAttribute('aria-hidden', 'true');

  text.split(/(\s+)/).forEach((part) => {
    if (!part.trim()) {
      content.append(part);
      return;
    }
    const word = document.createElement('span');
    word.style.cssText = 'display: inline-block; white-space: nowrap; text-indent: 0';
    word.textContent = part;
    content.append(word);
    words.push(word);
  });

  el.setAttribute('aria-label', text.replace(/\s+/g, ' ').trim());
  el.replaceChildren(content);

  return {
    words,
    revert() {
      el.textContent = text;
      el.removeAttribute('aria-label');
    },
  };
}

/** Ділить слово на літери */
function splitLetters(word: HTMLElement) {
  const node = word.firstChild!;
  const range = document.createRange();
  const left = (el: Element | Range) => el.getBoundingClientRect().left;

  const lefts = [...word.textContent!].map((_, i) => {
    range.setStart(node, i);
    range.setEnd(node, i + 1);
    return left(range);
  });

  const letters = [...word.textContent!].map((letter) => {
    const el = document.createElement('span');
    el.style.display = 'inline-block';
    el.textContent = letter;
    return el;
  });
  word.replaceChildren(...letters);

  // Окремі літери втрачають кернінг, тому повертаємо їм відстані з цілого слова
  const shifts = letters.map((el, i) =>
    i ? lefts[i] - lefts[i - 1] - (left(el) - left(letters[i - 1])) : 0,
  );
  letters.forEach((el, i) => {
    if (shifts[i]) el.style.marginLeft = `${shifts[i]}px`;
  });

  return letters;
}

/** Ховає текст, доки до нього не доскролили. Усередині елемента має бути лише текст */
function onReveal(selector: string, animate: (el: HTMLElement, i: number) => void) {
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    const elements = gsap.utils.toArray<HTMLElement>(selector).filter(below);
    if (!elements.length) return;

    gsap.set(elements, { opacity: 0 });
    ScrollTrigger.batch(elements, {
      start,
      once: true,
      onEnter: (entered) =>
        (entered as HTMLElement[]).forEach((el, i) => {
          animate(el, i);
          gsap.set(el, { clearProps: 'opacity' });
        }),
    });
  });
}

/** Заголовок: літери по черзі м'яко випливають знизу з розмиття */
function playTitle(el: HTMLElement) {
  const { words, revert } = splitWords(el);
  const { y, blur, duration, stagger, ease } = TITLE;

  gsap.from(words.flatMap(splitLetters), {
    opacity: 0,
    y,
    filter: `blur(${blur}px)`,
    duration,
    ease,
    stagger: { amount: stagger },
    onComplete: revert,
  });
}

/** Основний текст: слова по черзі проступають знизу */
function playText(el: HTMLElement, delay = 0) {
  const { words, revert } = splitWords(el);
  const { y, duration, stagger, ease } = TEXT;

  gsap.from(words, {
    opacity: 0,
    y,
    duration,
    ease,
    delay,
    stagger: { amount: stagger },
    onComplete: revert,
  });
}

/** Назва на першому екрані: як основний текст, але по літерах. Блюр робить CSS */
function playName(el: HTMLElement) {
  const { words, revert } = splitWords(el);
  const { duration, stagger, ease } = TEXT;

  gsap.from(words.flatMap(splitLetters), {
    opacity: 0,
    y: NAME_Y,
    duration,
    ease,
    stagger: { amount: stagger },
    onComplete: revert,
  });
}

/** Заголовки блоків при скролі */
export function revealTitle(selector: string) {
  onReveal(selector, playTitle);
}

/** Тексти блоків при скролі. Абзаци в сітці стартують один за одним */
export function revealText(selector: string) {
  onReveal(selector, (el, i) => playText(el, TEXT_DELAY + i * STAGGER));
}

/** Перший екран: елементи з data-enter оживають, коли CSS доходить до їхньої черги */
export function playEntrance() {
  const play: Record<string, (el: HTMLElement) => void> = {
    name: playName,
    title: playTitle,
    text: (el) => playText(el),
  };

  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    const controller = new AbortController();
    document.querySelectorAll<HTMLElement>('[data-enter]').forEach((el) => {
      el.addEventListener(
        'animationstart',
        (event) => {
          if (event.target === el) play[el.dataset.enter!]?.(el);
        },
        { once: true, signal: controller.signal },
      );
    });
    return () => controller.abort();
  });
}

const IMAGE = { zoom: desktop ? 1.1 : 1.03, fade: 0.8, duration: 1.4, ease: 'power2.out' };

interface ImageOptions {
  /** Картинка лежить у блоці, який уже з'являється сам, тож їй лишається тільки наближення */
  inner?: boolean;
  trigger?: string;
}

/** Картинка повільно «від'їжджає» у своїй рамці. Рамку тримає clip-path, тому обгортка не потрібна */
export function revealImage(selector: string, { inner = false, trigger }: ImageOptions = {}) {
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    const group = trigger ? document.querySelector(trigger) : null;
    const images = new Map(
      gsap.utils
        .toArray<HTMLElement>(selector)
        .filter((el) => below(group ?? el))
        .map((el) => [
          el,
          {
            zoom: IMAGE.zoom,
            y: inner ? 0 : OFFSET,
            opacity: inner ? 1 : 0,
            radius: parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0,
          },
        ]),
    );
    if (!images.size) return;

    const render = (el: HTMLElement) => {
      const { zoom, y, opacity, radius } = images.get(el)!;
      const inset = 50 * (1 - 1 / zoom);
      el.style.transform = `translateY(${y}px) scale(${zoom})`;
      el.style.clipPath = `inset(${inset}% round ${radius / zoom}px)`;
      if (!inner) el.style.opacity = String(opacity);
    };
    // translate, rotate і scale дописує GSAP; вони завадили б зуму при наведенні
    const clear = (el: HTMLElement) =>
      ['transform', 'clip-path', 'opacity', 'translate', 'rotate', 'scale'].forEach((name) =>
        el.style.removeProperty(name),
      );

    const show = (targets: Element[]) =>
      (targets as HTMLElement[]).forEach((el, i) => {
        const state = images.get(el)!;
        const delay = group ? i * STAGGER : 0;
        gsap.to(state, { y: 0, opacity: 1, duration: IMAGE.fade, ease: IMAGE.ease, delay });
        gsap.to(state, {
          zoom: 1,
          duration: IMAGE.duration,
          ease: IMAGE.ease,
          delay,
          onUpdate: () => render(el),
          onComplete: () => clear(el),
        });
      });

    const elements = [...images.keys()];
    elements.forEach(render);

    if (group) {
      ScrollTrigger.create({ trigger: group, start, once: true, onEnter: () => show(elements) });
    } else {
      ScrollTrigger.batch(elements, { start, once: true, onEnter: show });
    }

    return () => {
      gsap.killTweensOf([...images.values()]);
      elements.forEach(clear);
    };
  });
}

// Відповіді FAQ та описи будинків змінюють висоту сторінки, тож точки появи треба перерахувати
const refresh = gsap
  .delayedCall(0.2, () => {
    if (ScrollTrigger.getAll().length) ScrollTrigger.refresh(true);
  })
  .pause();
new ResizeObserver(() => refresh.restart(true)).observe(document.body);
