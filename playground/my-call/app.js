import '../../src/functions/myCall/myCall.js';

const form = document.querySelector('#call-form');
const receiverInput = document.querySelector('#receiver');
const prefixInput = document.querySelector('#prefix');
const suffixInput = document.querySelector('#suffix');

function greet(prefix, suffix) {
  return prefix + ' ' + (this?.name ?? 'guest') + suffix;
}

function run() {
  const receiver = { name: receiverInput.value };
  const prefix = prefixInput.value;
  const suffix = suffixInput.value;
  const direct = greet(prefix, suffix);
  const bound = greet.myCall(receiver, prefix, suffix);

  document.querySelector('#direct-code').textContent =
    'greet(' + JSON.stringify(prefix) + ', ' + JSON.stringify(suffix) + ')';
  document.querySelector('#bound-code').textContent =
    'greet.myCall(' + JSON.stringify(receiver) + ', ' +
    JSON.stringify(prefix) + ', ' + JSON.stringify(suffix) + ')';
  document.querySelector('#direct-result').textContent = direct;
  document.querySelector('#bound-result').textContent = bound;
  document.querySelector('#status').textContent = 'Both invocations completed.';
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  run();
});

document.querySelector('#reset').addEventListener('click', () => {
  form.reset();
  run();
});

run();
