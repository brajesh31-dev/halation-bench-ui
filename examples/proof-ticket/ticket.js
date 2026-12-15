import '../../registration-compare/registration-compare.js';
import '../../crop-mask/crop-mask.js';

const compare = document.querySelector('halation-compare');
const crop = document.querySelector('halation-crop');
const output = document.querySelector('#ticket');
const captions = {standard: 'Standard', cinema: 'Cinema', square: 'Square', portrait: 'Portrait'};
function render() {
  const text = `Registration ${compare.value}% · ${captions[crop.value] ?? crop.value} crop`;
  if (output.value !== text) output.value = text;
}
compare.addEventListener('halation-change', render);
crop.addEventListener('halation-crop-change', render);
document.querySelector('#restore').addEventListener('click', () => {
  // Restore both controls silently and update the host's summary once.
  compare.value = 50;
  crop.value = 'standard';
  render();
});
document.querySelector('#print').addEventListener('click', () => window.print());
render();
