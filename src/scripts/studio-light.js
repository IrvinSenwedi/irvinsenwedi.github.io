import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function mountStudioLight(debug) {
  const backdrop = document.body;
  const setLight = progress => {
    backdrop.style.setProperty('--activation', `${progress * 100}%`);
    backdrop.style.setProperty('--studio-x', `${34 + 16 * progress}%`);
    backdrop.style.setProperty('--studio-mobile-x', `${24 + 26 * progress}%`);
    const watchOpacity = Math.max(0, Math.min(1, (0.69 - progress) / 0.34));
    backdrop.style.setProperty('--watch-exit-opacity', watchOpacity);
    backdrop.style.setProperty('--watch-exit-offset', (watchOpacity - 1) * 24 + 'svh');
    backdrop.style.setProperty('--studio-y', `${39 + 11 * progress}%`);
  };

  if (debug) {
    setLight(1);
    return;
  }

  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    const hero = document.querySelector('.hero');
    const dial = document.querySelector('.history-dial');
    const handoff = gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        start: 'bottom 86%',
        end: 'bottom 28%',
        scrub: true,
      },
    });
    handoff.to(hero.querySelector('.hero-line'), {
      scaleX: 0.06, opacity: 0, transformOrigin: '50% 50%', ease: 'none',
    }, 0);
    handoff.fromTo(dial, { '--dial-activation': 1 }, {
      '--dial-activation': 1.55, duration: 0.24, ease: 'power2.out',
    }, 0.38);
    handoff.to(dial, { '--dial-activation': 1, duration: 0.38, ease: 'power2.inOut' }, 0.62);

    const trigger = ScrollTrigger.create({
      trigger: document.querySelector('.history'),
      start: 'bottom 85%',
      end: 'bottom top',
      onUpdate: self => setLight(self.progress),
      onRefresh: self => setLight(self.progress),
    });
    setLight(trigger.progress);
    return () => setLight(0);
  });
}




