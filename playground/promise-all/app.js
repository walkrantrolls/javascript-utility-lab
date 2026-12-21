import promiseAll from '../../src/promises/promiseAll/promiseAll.js';

const form = document.querySelector('#request-form');
const controls = document.querySelector('#controls');
const scenario = document.querySelector('#scenario');
const delayControls = document.querySelector('#delay-controls');
const requestsList = document.querySelector('#requests');
const status = document.querySelector('#result-status');
const result = document.querySelector('#result');
const timeline = document.querySelector('#timeline');

const dashboard = [
  { label: 'User details', delay: '#profile-delay', value: { name: 'Ada', id: 7 } },
  { label: 'Recent posts', delay: '#posts-delay', value: ['Welcome', 'Project update'] },
  { label: 'Tags', delay: '#tags-delay', value: ['javascript', 'frontend'] },
];

function updateControls() {
  const usesDelays = scenario.value === 'success' || scenario.value === 'failure';
  delayControls.hidden = !usesDelays;
  for (const input of delayControls.querySelectorAll('input')) input.disabled = !usesDelays;
}

function formatResults(values) {
  return '[\n' + values.map((value) =>
    '  ' + (value === undefined ? 'undefined' : JSON.stringify(value)),
  ).join(',\n') + '\n]';
}

function run() {
  controls.disabled = true;
  requestsList.replaceChildren();
  timeline.replaceChildren();
  status.textContent = 'Waiting for inputs…';
  result.textContent = 'Pending';
  const started = performance.now();
  const log = (message) => {
    const item = document.createElement('li');
    item.textContent = Math.round(performance.now() - started) + ' ms · ' + message;
    timeline.append(item);
  };

  let inputs;
  let labels;
  if (scenario.value === 'empty') {
    inputs = [];
    labels = [];
  } else if (scenario.value === 'sparse') {
    inputs = new Array(3);
    inputs[1] = ['Welcome', 'Project update'];
    inputs[2] = ['javascript', 'frontend'];
    labels = ['Empty slot', 'Recent posts', 'Tags'];
  } else {
    labels = dashboard.map((request) => request.label);
    inputs = dashboard.map((request, index) => {
      const delay = Number(document.querySelector(request.delay).value);
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          if (scenario.value === 'failure' && index === 1) reject(new Error('Recent posts failed'));
          else resolve(request.value);
        }, delay);
      });
    });
  }

  log('Started with ' + inputs.length + ' input positions');
  const badges = labels.map((label) => {
    const row = document.createElement('li');
    const name = document.createElement('span');
    const badge = document.createElement('b');
    name.textContent = label;
    badge.textContent = 'Pending';
    row.append(name, badge);
    requestsList.append(row);
    return badge;
  });

  const combined = promiseAll(inputs);
  Array.from(inputs).forEach((input, index) => {
    Promise.resolve(input).then(
      () => {
        badges[index].textContent = 'Fulfilled';
        badges[index].dataset.state = 'fulfilled';
        log(labels[index] + ' fulfilled');
      },
      () => {
        badges[index].textContent = 'Rejected';
        badges[index].dataset.state = 'rejected';
        log(labels[index] + ' rejected');
      },
    );
  });

  combined.then(
    (values) => {
      status.textContent = 'Combined promise fulfilled in input order.';
      result.textContent = values.length ? formatResults(values) : '[]';
      log('promiseAll fulfilled');
    },
    (error) => {
      status.textContent = 'Combined promise rejected. Remaining requests can still finish.';
      result.textContent = String(error);
      log('promiseAll rejected');
    },
  );

  // Keep the controls locked until all simulated work finishes, even after rejection.
  Promise.allSettled(inputs).then(() => { controls.disabled = false; });
}

scenario.addEventListener('change', updateControls);
form.addEventListener('submit', (event) => {
  event.preventDefault();
  run();
});
updateControls();
