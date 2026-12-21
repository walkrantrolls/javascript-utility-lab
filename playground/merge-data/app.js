import mergeData from '../../src/array/mergeData/mergeData.js';

const example = [
  { user: 8, duration: 50, equipment: ['bench'] },
  { user: 7, duration: 150, equipment: ['dumbbell'] },
  { user: 1, duration: 10, equipment: ['barbell'] },
  { user: 7, duration: 100, equipment: ['bike', 'kettlebell'] },
  { user: 7, duration: 200, equipment: ['bike'] },
  { user: 2, duration: 200, equipment: ['treadmill'] },
  { user: 2, duration: 200, equipment: ['bike'] },
];

const input = document.querySelector('#sessions');
const status = document.querySelector('#status');

function renderRows(selector, rows) {
  const list = document.querySelector(selector);
  list.replaceChildren();
  for (const row of rows) {
    const item = document.createElement('li');
    const heading = document.createElement('strong');
    heading.textContent = 'User ' + row.user + ' · ' + row.duration + ' min';
    const equipment = document.createElement('span');
    equipment.textContent = row.equipment.length ? row.equipment.join(', ') : 'No equipment';
    item.append(heading, equipment);
    list.append(item);
  }
}

function run() {
  try {
    const sessions = JSON.parse(input.value);
    if (!Array.isArray(sessions) || !sessions.every((session) =>
      session !== null && typeof session === 'object' &&
      Number.isFinite(session.user) && Number.isFinite(session.duration) &&
      Array.isArray(session.equipment) &&
      session.equipment.every((item) => typeof item === 'string')
    )) {
      throw new Error('Use an array of objects with numeric user and duration fields and a string equipment array.');
    }
    const result = mergeData(sessions);
    renderRows('#before', sessions);
    renderRows('#after', result);
    document.querySelector('#before-count').textContent = sessions.length + ' sessions';
    document.querySelector('#after-count').textContent = result.length + ' users';
    status.textContent = 'Merge complete.';
  } catch (error) {
    status.textContent = 'Unable to merge: ' + error.message;
  }
}

document.querySelector('#merge-form').addEventListener('submit', (event) => {
  event.preventDefault();
  run();
});

document.querySelector('#reset').addEventListener('click', () => {
  input.value = JSON.stringify(example, null, 2);
  run();
});

document.querySelector('#empty').addEventListener('click', () => {
  input.value = '[]';
  run();
});

input.value = JSON.stringify(example, null, 2);
run();
