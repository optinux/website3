const audioCache = new Map<string, HTMLAudioElement>();
let hoverSoundBound = false;
let waveTextBound = false;

function getAudio(src: string): HTMLAudioElement {
  let audio = audioCache.get(src);
  if (!audio) {
    audio = new Audio(src);
    audio.preload = 'auto';
    audioCache.set(src, audio);
  }
  return audio;
}

/**
 * Wires up hover (and click/keyboard fallback) audio playback for elements
 * annotated with `data-sound="<audio-url>"` using document-level delegation
 * so it remains resilient across DOM/HMR updates.
 */
export function initHoverSounds(): void {
  // Preload any audio files already present in the document.
  for (const el of document.querySelectorAll<HTMLElement>('[data-sound]')) {
    const src = el.dataset.sound;
    if (src) getAudio(src);
  }

  if (hoverSoundBound) return;
  hoverSoundBound = true;

  let activeTarget: HTMLElement | null = null;

  const playFor = (el: HTMLElement) => {
    const src = el.dataset.sound;
    if (!src) return;
    const audio = getAudio(src);
    audio.currentTime = 0;
    void audio.play().catch(() => {
      // Browsers may block hover audio until the user clicks or presses a key on the page.
    });
  };

  document.addEventListener('mouseover', (e) => {
    const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-sound]') ?? null;
    if (target === activeTarget) return;
    activeTarget = target;
    if (target) playFor(target);
  });

  document.addEventListener('click', (e) => {
    const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-sound]');
    if (target) playFor(target);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-sound]');
    if (!target) return;
    e.preventDefault();
    playFor(target);
  });
}

function prepareWaveElement(el: HTMLElement): HTMLSpanElement[] {
  if (el.dataset.waveReady === 'true') {
    return Array.from(el.querySelectorAll<HTMLSpanElement>('.wave-char'));
  }

  const text = el.textContent ?? '';
  if (!text) return [];

  el.dataset.waveReady = 'true';
  el.setAttribute('aria-label', text);
  el.textContent = '';

  return Array.from(text).map((char, index) => {
    const span = document.createElement('span');
    span.className = 'wave-char';
    span.setAttribute('aria-hidden', 'true');
    span.style.setProperty('--i', String(index));
    span.textContent = char === ' ' ? '\u00A0' : char;
    el.appendChild(span);
    return span;
  });
}

function triggerWave(el: HTMLElement): void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const spans = prepareWaveElement(el);
  if (!spans.length || el.dataset.waving === 'true') return;

  el.dataset.waving = 'true';
  el.classList.add('is-waving');

  const lastSpan = spans[spans.length - 1];
  const fallbackMs = spans.length * 45 + 520;
  let cleared = false;

  const finish = () => {
    if (cleared) return;
    cleared = true;
    window.clearTimeout(fallbackTimer);
    el.classList.remove('is-waving');
    delete el.dataset.waving;
  };

  const fallbackTimer = window.setTimeout(finish, fallbackMs);
  lastSpan?.addEventListener('animationend', finish, { once: true });
}

/**
 * Splits `.wave-text` elements into per-character spans, plays the Laola wave
 * once on initial page load, and replays on hover via document-level delegation.
 */
export function initWaveText(): void {
  const initialElements = Array.from(document.querySelectorAll<HTMLElement>('.wave-text'));

  for (const el of initialElements) {
    prepareWaveElement(el);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.setTimeout(() => {
        requestAnimationFrame(() => triggerWave(el));
      }, 250);
    }
  }

  if (waveTextBound) return;
  waveTextBound = true;

  let activeTarget: HTMLElement | null = null;

  document.addEventListener('mouseover', (e) => {
    const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('.wave-text') ?? null;
    if (target === activeTarget) return;
    activeTarget = target;
    if (target) triggerWave(target);
  });
}
