const poses = [
  'Closed fist',
  'Index finger',
  'Index and middle fingers',
  'Three fingers',
  'Four fingers',
  'Open palm',
];

const frame = document.querySelector('.frame');
const input = document.querySelector('#pose');
const label = document.querySelector('output');
const status = document.querySelector('[role="status"]');
let visiblePhoto = frame.querySelector('img');

const photos = poses.map((_, index) => {
  if (index === 0) return visiblePhoto;

  const photo = new Image(760, 860);
  photo.alt = '';
  photo.src = import.meta.env.BASE_URL + `assets/hands/omnitrix/hand-0${index}.webp`;
  return photo;
});

input.addEventListener('input', () => {
  const index = Number(input.value);
  visiblePhoto.replaceWith(photos[index]);
  visiblePhoto = photos[index];
  label.value = poses[index];
  input.setAttribute('aria-valuetext', poses[index]);
});

try {
  await Promise.all(photos.map(photo => photo.decode()));
  input.disabled = false;
  status.textContent = '';
} catch {
  status.textContent = 'A hand photo could not load. Reload the preview to retry.';
}
