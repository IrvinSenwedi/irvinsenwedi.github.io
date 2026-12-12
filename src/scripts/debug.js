import { canvas, fingertips } from '../data/technologies.js';

export function enableDebug(section, hand, buttons, render) {
  section.dataset.debug = '';
  const controls = document.createElement('div');
  controls.className = 'debug-controls';
  controls.innerHTML = `
    <label for="debug-pose">Preview stage</label>
    <input id="debug-pose" type="range" min="0" max="6" value="0">
    <label for="debug-coordinates">Fingertip coordinates</label>
    <textarea id="debug-coordinates" readonly></textarea>
  `;
  section.append(controls);

  const slider = controls.querySelector('input');
  const coordinates = controls.querySelector('textarea');
  const update = () => {
    const stage = Number(slider.value);
    render(stage + 0.65);
    coordinates.value = JSON.stringify(fingertips[Math.min(5, stage)]);
  };

  slider.addEventListener('input', update);
  buttons.forEach((button, index) => {
    let start;
    button.addEventListener('pointerdown', event => {
      const stage = Math.min(5, Number(slider.value));
      start = { point: [...fingertips[stage][index]], x: event.clientX, y: event.clientY };
      button.setPointerCapture(event.pointerId);
    });
    button.addEventListener('pointermove', event => {
      if (!button.hasPointerCapture(event.pointerId) || !start) return;
      const stage = Math.min(5, Number(slider.value));
      const bounds = hand.getBoundingClientRect();
      const x = start.point[0] + (event.clientX - start.x) * canvas.width / bounds.width;
      const y = start.point[1] + (event.clientY - start.y) * canvas.height / bounds.height;
      fingertips[stage][index] = [
        Math.round(Math.max(0, Math.min(canvas.width, x))),
        Math.round(Math.max(0, Math.min(canvas.height, y))),
      ];
      update();
    });
    button.addEventListener('lostpointercapture', () => { start = undefined; });
  });
  update();
}
