import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const degreesPerMilestone = 265;
const clamp = gsap.utils.clamp(0, 1);
const ease = gsap.parseEase('power2.inOut');

export function mountWatch({ debug }) {
  const history = document.querySelector('.history');
  history.hidden = debug;
  if (debug) return;

  const dial = history.querySelector('.history-dial');
  const milestones = Array.from(history.querySelectorAll('.milestone'));
  const steps = milestones.length - 1;
  const setDial = position => dial.style.setProperty('--dial-angle', `${-position * degreesPerMilestone}deg`);

  gsap.matchMedia().add({
    motion: '(prefers-reduced-motion: no-preference) and (min-height: 501px)',
    carousel: '(min-width: 761px) and (min-height: 640px)',
  }, ({ conditions }) => {
    if (!conditions.motion) return;

    const carousel = conditions.carousel;
    if (carousel) {
      history.classList.add('history--carousel');
      history.style.setProperty('--history-height', `${100 + steps * 50}svh`);
    }

    const render = progress => {
      const position = progress * steps;
      if (!carousel) {
        setDial(position);
        return;
      }

      const current = Math.floor(position);
      const turn = ease(clamp((position - current - .27) / .54));
      const chapter = current + turn;
      setDial(chapter);

      milestones.forEach((entry, index) => {
        const offset = gsap.utils.clamp(-1, 1, index - chapter);
        const angle = offset * Math.PI / 2;
        gsap.set(entry, {
          x: (1 - Math.cos(angle)) * -76,
          y: Math.sin(angle) * 146,
          rotation: offset * -12,
          autoAlpha: clamp(1 - Math.abs(offset) * 2),
        });
      });
    };

    const trigger = ScrollTrigger.create({
      trigger: carousel ? history : milestones[0],
      endTrigger: carousel ? history : milestones.at(-1),
      start: 'top top',
      end: carousel ? 'bottom bottom' : 'center 39%',
      onUpdate: self => render(self.progress),
      onRefresh: self => render(self.progress),
    });
    render(trigger.progress);

    return () => {
      history.classList.remove('history--carousel');
      history.style.removeProperty('--history-height');
      dial.style.removeProperty('--dial-angle');
    };
  });
}

