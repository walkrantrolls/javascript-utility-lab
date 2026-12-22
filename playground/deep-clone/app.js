import deepClone from '../../src/objects/deepClone/deepClone.js';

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

function render() {
  document.querySelector('#original').textContent = JSON.stringify(original, null, 2);
  document.querySelector('#draft').textContent = JSON.stringify(draft, null, 2);
  mutate.disabled = typeof draft?.settings?.notifications?.email !== 'boolean';
}

function createClone() {
  try {
    const value = JSON.parse(sourceInput.value);
    const copy = deepClone(value);
    original = value;
    draft = copy;
    render();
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

mutate.addEventListener('click', () => {
  draft.settings.notifications.email = !draft.settings.notifications.email;
  render();
  status.textContent = 'Draft updated. The original is unchanged.';
});

sourceInput.value = JSON.stringify(example, null, 2);
createClone();
