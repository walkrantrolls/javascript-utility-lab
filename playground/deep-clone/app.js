import deepClone from '../../src/objects/deepClone/deepClone.js';
import { buildCloneSteps } from './trace.js';

const example = {
  profile: { name: 'Rae' },
  settings: { notifications: { email: true } },
  tags: ['news', 'updates'],
};

const sourceInput = document.querySelector('#source');
const status = document.querySelector('#status');
const mutate = document.querySelector('#mutate');
let original;
let draft;
let steps = [];
let stepIndex = 0;
let traceError = '';

function render() {
  document.querySelector('#original').textContent = JSON.stringify(original, null, 2);
  document.querySelector('#draft').textContent = JSON.stringify(draft, null, 2);
  mutate.disabled = typeof draft?.settings?.notifications?.email !== 'boolean';
}

function renderStep() {
  const current = steps[stepIndex - 1];
  const progress = document.querySelector('#step-progress');
  progress.max = Math.max(steps.length, 1);
  progress.value = stepIndex;
  document.querySelector('#step-count').textContent = 'Step ' + stepIndex + ' of ' + steps.length;
  document.querySelector('#step-title').textContent = current ? current.title : 'Ready to begin';
  document.querySelector('#step-description').textContent = traceError ||
    (current ? current.description : 'Select Next Step to visit the root value.');
  document.querySelector('#step-path').textContent = current ? current.path : '—';
  document.querySelector('#step-output').textContent = current ? current.output : 'No value copied yet.';
  document.querySelector('#next-step').disabled = stepIndex >= steps.length;
  document.querySelector('#restart-steps').disabled = steps.length === 0 || stepIndex === 0;
}

function resetSteps(value) {
  stepIndex = 0;
  traceError = '';
  try {
    steps = buildCloneSteps(value);
  } catch (error) {
    steps = [];
    traceError = error.message;
  }
  renderStep();
}

function createClone() {
  try {
    const value = JSON.parse(sourceInput.value);
    const copy = deepClone(value);
    original = value;
    draft = copy;
    render();
    resetSteps(value);
    status.textContent = 'Clone created.';
  } catch (error) {
    status.textContent = 'Unable to clone: ' + error.message;
  }
}

document.querySelector('#clone-form').addEventListener('submit', (event) => {
  event.preventDefault();
  createClone();
});

document.querySelector('#reset').addEventListener('click', () => {
  sourceInput.value = JSON.stringify(example, null, 2);
  createClone();
});

document.querySelector('#next-step').addEventListener('click', () => {
  if (stepIndex < steps.length) stepIndex++;
  renderStep();
});

document.querySelector('#restart-steps').addEventListener('click', () => {
  stepIndex = 0;
  renderStep();
});

mutate.addEventListener('click', () => {
  draft.settings.notifications.email = !draft.settings.notifications.email;
  render();
  status.textContent = 'Draft updated. The original is unchanged.';
});

sourceInput.value = JSON.stringify(example, null, 2);
createClone();
