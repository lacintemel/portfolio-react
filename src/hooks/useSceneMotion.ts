import { useEffect } from 'react';

export function useSceneMotion(enabled: boolean) {
  useEffect(() => {
    if (!enabled || !window.matchMedia) return;
    const media = window.matchMedia(
      '(min-width: 801px) and (prefers-reduced-motion: no-preference)'
    );
    const hero = document.querySelector<HTMLElement>('.hero');
    const instrument = document.querySelector<HTMLElement>('.instrument');
    const entryNode = document.querySelector<HTMLElement>('.scope-node');
    const scenes = Array.from(document.querySelectorAll<HTMLElement>('.scene'));
    let frame = 0;
    function paint() {
      frame = 0;
      if (!media.matches || !hero || !instrument || !entryNode) return;
      const origin = instrument.getBoundingClientRect();
      const destination = entryNode.getBoundingClientRect();
      const distanceX =
        destination.left +
        destination.width / 2 -
        (origin.left + origin.width / 2);
      const distanceY =
        destination.top +
        destination.height / 2 -
        (origin.top + origin.height / 2);
      const progress = Math.min(
        1,
        Math.max(
          0,
          window.scrollY /
            Math.max(
              1,
              window.scrollY + destination.top - window.innerHeight * 0.42
            )
        )
      );
      hero.style.setProperty('--travel-x', `${progress * distanceX}px`);
      hero.style.setProperty('--travel-y', `${progress * distanceY}px`);
      hero.style.setProperty('--shrink', String(1 - progress * 0.96));
      hero.style.setProperty(
        '--visibility',
        String(Math.min(1, (1 - progress) * 3))
      );
      scenes.forEach((scene) => {
        const rect = scene.getBoundingClientRect();
        const p = Math.min(
          1,
          Math.max(
            0,
            (window.innerHeight - rect.top) /
              Math.min(window.innerHeight * 0.78, rect.height + 90)
          )
        );
        scene.style.setProperty('--scene-progress', String(p));
      });
    }
    function schedule() {
      if (media.matches && !frame) frame = requestAnimationFrame(paint);
    }
    paint();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    media.addEventListener('change', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      media.removeEventListener('change', schedule);
    };
  }, [enabled]);
}
