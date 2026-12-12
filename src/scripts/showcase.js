import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { canvas, fingertips, technologies, surroundingPositions } from '../data/technologies.js';

import { mountWatch } from './watch.js';
import { select as selectProject } from './projects.js';
import { mountStudioLight } from './studio-light.js';

gsap.registerPlugin(ScrollTrigger);

const contact = document.querySelector('.contact');
const contactObserver = new IntersectionObserver(([entry]) => {
  contact.classList.toggle('in-view', entry.isIntersecting);
}, { threshold: .25 });
contactObserver.observe(contact);

const logoUrls = import.meta.glob(
  '../../node_modules/devicon/icons/{flutter,dotnetcore,postgresql,supabase,github,docker,python,firebase,figma,git,vscode,javascript,html5,css3,dart,csharp}/*-original.svg',
  { eager: true, query: '?url', import: 'default' },
);
const section = document.querySelector('.showcase');
const hand = section.querySelector('.hand');
const fingerLayer = hand.querySelector('.fingertips');
const orbitLayer = section.querySelector('.surrounding');
const hint = section.querySelector('#showcase-hint');
const status = section.querySelector('.load-status');
const dialog = document.querySelector('dialog');
const debug = new URLSearchParams(location.search).get('debug') === '1';
document.querySelector('.hero').hidden = debug;
document.querySelector('.site-nav').hidden = debug;
mountWatch({ debug });
const primaryCount = fingertips.length - 1;
const finalHold = 7.55;
const ease = gsap.parseEase('power2.out');
const logoColors = ['#19b8ef', '#7858df', '#527ba1', '#3ecf8e', '#625b69', '#2496ed', '#3776ab', '#ffa000', '#a259ff', '#f05032', '#007acc',
  '#f7df1e', '#e34f26', '#1572b6', '#00b4ab', '#953dac'];

let photo = hand.querySelector('.pose');
let activePose = 0;
let opener;
const photos = fingertips.map((_, pose) => {
  if (pose === 0) return photo;
  const image = new Image(canvas.width, canvas.height);
  image.alt = '';
  image.className = 'pose';
  image.src = import.meta.env.BASE_URL + `assets/hands/omnitrix/hand-0${pose}.webp`;
  return image;
});

const projectList = dialog.querySelector('#technology-projects');
const projects = Array.from(document.querySelectorAll('.project-row'));
const buttons = technologies.map(([name, key, description, area], index) => {
  const button = document.createElement('button');
  const icon = new Image(26, 26);
  icon.alt = '';
  icon.src = logoUrls[`../../node_modules/devicon/icons/${key}/${key}-original.svg`];
  button.className = 'technology';
  button.style.setProperty('--logo-color', logoColors[index]);
  button.type = 'button';
  button.hidden = true;
  button.title = name;
  button.setAttribute('aria-label', name);
  button.setAttribute('aria-haspopup', 'dialog');
  button.append(icon);
  button.addEventListener('click', () => {
    if (debug && index < primaryCount) return;
    opener = button;
    dialog.querySelector('#technology-title').textContent = name;
    dialog.querySelector('#technology-use').textContent = description;
    dialog.querySelector('#technology-area').textContent = area;
    const matches = projects.filter(project =>
      project.querySelector('[data-stack]').textContent.split(' · ').includes(name)
    );
    projectList.hidden = matches.length === 0;
    projectList.querySelector('ul').replaceChildren(...matches.map(project => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = '#selected-projects';
      link.textContent = project.querySelector('h3').textContent;
      link.addEventListener('click', () => {
        opener = null;
        dialog.close();
        selectProject(project);
      });
      item.append(link);
      return item;
    }));
    dialog.showModal();
  });

  if (index < primaryCount) {
    fingerLayer.append(button);
  } else {
    position(button, ...surroundingPositions[index - primaryCount]);
    orbitLayer.append(button);
  }
  return button;
});

dialog.addEventListener('close', () => {
  if (opener && !opener.hidden) opener.focus({ preventScroll: true });
});

function position(button, x, y) {
  button.style.left = `${x}%`;
  button.style.top = `${y}%`;
}

function reveal(button, amount) {
  const visible = amount > 0.05;
  if (!visible && document.activeElement === button) button.blur();
  button.hidden = !visible;
  if (visible) {
    button.style.opacity = amount;
    button.style.scale = 0.82 + 0.18 * amount;
  }
}

function illuminate(button, elapsed) {
  const intensity = Math.max(0, 1 - Math.abs(elapsed - 0.18) / 0.18);
  button.style.setProperty('--logo-glow', `${intensity * 35}%`);
}

function ramp(value, start, duration) {
  return ease(gsap.utils.clamp(0, 1, (value - start) / duration));
}

function render(value) {
  const pose = Math.min(primaryCount, Math.floor(value));
  if (pose !== activePose) {
    photo.replaceWith(photos[pose]);
    photo = photos[pose];
    activePose = pose;
  }

  const finalAmount = ramp(value, 6, 0.5);
  gsap.set(hand, { scale: 1 - finalAmount * 0.16 });
  for (let index = 0; index < primaryCount; index += 1) {
    const tip = fingertips[pose][index];
    if (tip) position(buttons[index], tip[0] / canvas.width * 100, tip[1] / canvas.height * 100);
    reveal(buttons[index], tip ? ramp(value, index + 1, 0.27) : 0);
    illuminate(buttons[index], value - index - 1);
  }

  buttons.slice(primaryCount).forEach((button, index) => {
    const start = 6 + index * 0.055;
    reveal(button, ramp(value, start, 0.3));
    illuminate(button, value - start);
  });
}

status.textContent = 'Loading hand photos…';
try {
  await Promise.all(photos.map(image => image.decode()));
  status.textContent = '';
  if (debug) {
    hint.textContent = 'Choose a stage and drag a fingertip logo to align it.';
    const { enableDebug } = await import('./debug.js');
    enableDebug(section, hand, buttons.slice(0, primaryCount), render);
  } else {
    gsap.matchMedia().add({
      scroll: '(prefers-reduced-motion: no-preference) and (min-height: 501px)',
      still: '(prefers-reduced-motion: reduce), (max-height: 500px)',
    }, ({ conditions }) => {
      if (conditions.still) {
        hint.textContent = 'Select a logo to explore the stack';
        render(finalHold);
        return;
      }

      hint.textContent = 'Scroll to reveal my tools. Select a logo to explore.';
      const trigger = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: () => `+=${Math.max(1800, window.innerHeight * 3.9)}`,
        pin: true,
        onUpdate: self => render(self.progress * finalHold),
        onRefresh: self => render(self.progress * finalHold),
      });
      render(trigger.progress * finalHold);
      return connectProjects(trigger);
    });
  }
  mountStudioLight(debug);
  // Finish measuring the pinned scene before resolving deep links below it.
  ScrollTrigger.refresh();
  const anchor = document.getElementById(location.hash.slice(1));
  if (anchor?.closest('.projects, .about, .contact')) anchor.scrollIntoView();
} catch {
  status.textContent = 'The preview could not load. Reload the page to retry.';
}

function connectProjects(pin) {
  const projectsSection = document.querySelector('.projects');
  const stack = projectsSection.querySelector('.project-tools');
  const flights = buttons.map(button => {
    const icon = button.firstElementChild.cloneNode();
    icon.className = 'tool-flight';
    icon.hidden = true;
    document.body.append(icon);
    return icon;
  });

  function update() {
    const distance = window.scrollY - pin.end;
    const progress = gsap.utils.clamp(0, 1, distance / (section.offsetHeight * .84));
    const moving = progress > 0 && progress < 1;
    section.inert = progress > 0;
    document.body.classList.toggle('transferring', moving);
    section.style.opacity = 1 - Math.min(1, progress * 2);
    if (!moving) {
      flights.forEach(icon => { icon.hidden = true; });
      return;
    }

    const t = progress * progress * (3 - 2 * progress);
    const targets = new Map(Array.from(stack.children, item => [item.dataset.tool, item]));
    const sourceRects = buttons.map(button => button.getBoundingClientRect());
    const destinations = buttons.map(button => targets.get(button.title)?.querySelector('img')?.getBoundingClientRect());
    flights.forEach((icon, index) => {
      const source = sourceRects[index];
      const end = destinations[index];
      if (end) targets.get(buttons[index].title).dataset.arriving = '';
      const size = gsap.utils.interpolate(source.width, end?.width ?? 8, t);
      const x = gsap.utils.interpolate(source.left, end?.left ?? source.left, t);
      const y = gsap.utils.interpolate(source.top + distance, end?.top ?? source.top, t);
      icon.hidden = false;
      icon.style.width = icon.style.height = size + 'px';
      icon.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      icon.style.opacity = end ? 1 : Math.max(0, 1 - progress * 2);
    });
  }

  const transition = ScrollTrigger.create({
    trigger: projectsSection,
    start: () => pin.end,
    end: () => pin.end + section.offsetHeight * .84,
    onUpdate: update,
    onRefresh: update,
  });
  const observer = new MutationObserver(update);
  observer.observe(stack, { childList: true });
  update();
  return () => {
    observer.disconnect();
    transition.kill();
    flights.forEach(icon => icon.remove());
    document.body.classList.remove('transferring');
    section.style.removeProperty('opacity');
    section.inert = false;
  };
}





