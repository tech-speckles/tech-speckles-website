const map = document.querySelector('.map');
const caption = map.querySelector('figcaption p');
const steps = map.querySelector('.steps');
const instructions = [
  'Create a map showing London and Manchester.',
  'Add a route between the two cities.',
  caption.textContent
];

function changeStep(direction) {
  const index = (Number(map.dataset.step) - 1 + direction + instructions.length) % instructions.length;
  map.dataset.step = index + 1;
  caption.textContent = instructions[index];
}

steps.hidden = false;
steps.firstElementChild.addEventListener('click', () => changeStep(-1));
steps.lastElementChild.addEventListener('click', () => changeStep(1));
