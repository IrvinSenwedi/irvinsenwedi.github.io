import '../styles/projects.css';
import { technologies } from '../data/technologies.js';

const icons = import.meta.glob('../../node_modules/devicon/icons/{flutter,dotnetcore,postgresql,supabase,python,firebase,dart,csharp,mapbox}/*-original.svg',
  { eager: true, query: '?url', import: 'default' });
const keys = new Map(technologies.map(([name, key]) => [name, key]));
keys.set('Dart', 'dart');
keys.set('C#', 'csharp');
keys.set('Mapbox', 'mapbox');

const section = document.querySelector('.projects');
const projects = Array.from(section.querySelectorAll('.project-row'));
const picker = document.createElement('nav');
picker.className = 'project-picker';
picker.setAttribute('aria-label', 'Select a project');
section.querySelector('h2').after(picker);
const stack = document.createElement('ul');
stack.className = 'project-tools';
stack.setAttribute('aria-label', 'Tech stack');
picker.after(stack);
const mobile = matchMedia('(max-width: 760px)');
const switcher = document.createElement('div');
switcher.className = 'project-switcher';
switcher.innerHTML = `
  <button aria-label="Previous project">←</button>
  <div aria-live="polite"><strong></strong><small></small></div>
  <button aria-label="Next project">→</button>`;
picker.before(switcher);
let current;

function stepProject(delta) {
  const index = (projects.indexOf(current) + delta + projects.length) % projects.length;
  select(projects[index]);
}

function swipe(element, step) {
  let start;
  element.addEventListener('pointerdown', event => {
    if (!event.isPrimary || !mobile.matches || event.target.closest('button, a')) return;
    start = event;
    element.setPointerCapture(event.pointerId);
  });
  element.addEventListener('pointercancel', () => { start = null; });
  element.addEventListener('pointerup', event => {
    if (!start || start.pointerId !== event.pointerId) return;
    const dx = event.clientX - start.clientX;
    const dy = event.clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) step(dx < 0 ? 1 : -1);
  });
}

switcher.firstElementChild.onclick = () => stepProject(-1);
switcher.lastElementChild.onclick = () => stepProject(1);
swipe(section, stepProject);

const gallery = document.createElement('dialog');
gallery.className = 'project-viewer';
gallery.setAttribute('aria-label', 'Project screenshots');
gallery.innerHTML = `
  <form method="dialog"><button class="close" aria-label="Close gallery">×</button></form>
  <img alt="">
  <div>
    <button aria-label="Previous screenshot">←</button>
    <span aria-live="polite"></span>
    <button aria-label="Next screenshot">→</button>
  </div>`;
document.body.append(gallery);
let slides;
let slide;
function stepSlide(delta) {
  slide = (slide + delta + slides.length) % slides.length;
  const image = slides[slide];
  const viewer = gallery.querySelector('img');
  viewer.src = image.src;
  viewer.alt = image.alt;
  gallery.querySelector('span').textContent = `${slide + 1} / ${slides.length} · ${image.closest('figure').querySelector('figcaption').textContent}`;
}
gallery.querySelector('div button:first-child').onclick = () => stepSlide(-1);
gallery.querySelector('div button:last-child').onclick = () => stepSlide(1);
gallery.onkeydown = event => {
  if (event.key === 'ArrowLeft') stepSlide(-1);
  if (event.key === 'ArrowRight') stepSlide(1);
};
swipe(gallery, stepSlide);
const openGallery = document.createElement('button');
openGallery.className = 'open-gallery';
openGallery.setAttribute('aria-haspopup', 'dialog');
openGallery.onclick = () => {
  slides = current.querySelectorAll('.project-gallery-grid img');
  slide = 0;
  stepSlide(0);
  gallery.showModal();
};
section.append(openGallery);
for (const project of projects) {
  const data = project.querySelector('[data-stack]');
  data.hidden = true;
  data.previousElementSibling.hidden = true;
}

function tool(name) {
  const item = document.createElement('li');
  item.dataset.tool = name;
  const key = keys.get(name);
  if (key) {
    const icon = new Image(20, 20);
    icon.alt = '';
    icon.src = icons[`../../node_modules/devicon/icons/${key}/${key}-original.svg`];
    item.append(icon);
  }
  item.append(name);
  return item;
}

const choices = projects.map(project => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = project.querySelector('h3').textContent;
  button.setAttribute('aria-controls', project.id);
  button.addEventListener('click', () => select(project));
  picker.append(button);
  return button;
});

export function select(project) {
  current = project;
  switcher.querySelector('strong').textContent = project.querySelector('h3').textContent;
  switcher.querySelector('small').textContent = `0${projects.indexOf(project) + 1} / 0${projects.length}`;
  if (mobile.matches) {
    const summary = project.querySelector('summary');
    openGallery.hidden = !summary;
    openGallery.textContent = summary?.textContent ?? '';
    project.querySelector('.project-media').after(picker, stack);
  } else {
    switcher.after(picker, stack);
  }
  const names = project.querySelector('[data-stack]').textContent.split(' · ');
  stack.replaceChildren(...names.map(tool));
  projects.forEach((panel, index) => {
    const selected = panel === project;
    panel.hidden = !selected;
    choices[index].setAttribute('aria-pressed', String(selected));
  });
}

function selectHashProject() {
  const matchingProject = projects.find(project => project.id === location.hash.slice(1));
  if (matchingProject) select(matchingProject);
}

mobile.addEventListener('change', () => {
  gallery.close();
  select(current);
});
select(mobile.matches ? projects[0] : document.getElementById('past-question-paper-app'));
selectHashProject();
window.addEventListener('hashchange', selectHashProject);
