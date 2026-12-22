import EventEmitter from '../../src/events/eventEmitter/eventEmitter.js';

const examples = {
  doorbell: {
    event: 'ring',
    value: 'Visitor',
    countLabel: 'Rings',
    primary: (value) => 'Doorbell display updated for ' + value + '.',
    secondary: (value) => 'Phone notification sent for ' + value + '.',
  },
  cart: {
    event: 'itemAdded',
    value: 'Apple',
    countLabel: 'Items in cart',
    primary: (value) => value + ' added to the cart.',
    secondary: (value) => 'Receipt entry created for ' + value + '.',
  },
};

function setupExample(card, example) {
  const count = card.querySelector('[data-count]');
  const toggle = card.querySelector('[data-subscribe]');
  const state = card.querySelector('[data-state]');
  const log = card.querySelector('[data-log]');
  let emitter;
  let total;

  function write(message) {
    const entry = document.createElement('li');
    entry.textContent = message;
    log.append(entry);
  }

  function primaryListener(value) {
    total++;
    count.textContent = example.countLabel + ': ' + total;
    write(example.primary(value));
  }

  function secondaryListener(value) {
    write(example.secondary(value));
  }

  function reset() {
    emitter = new EventEmitter();
    total = 0;
    emitter.on(example.event, primaryListener);
    emitter.on(example.event, secondaryListener);
    toggle.checked = true;
    count.textContent = example.countLabel + ': 0';
    log.replaceChildren();
    state.textContent = 'Both listeners are subscribed.';
  }

  toggle.addEventListener('change', () => {
    if (toggle.checked) {
      emitter.on(example.event, secondaryListener);
      state.textContent = 'Both listeners are subscribed.';
    } else {
      emitter.off(example.event, secondaryListener);
      state.textContent = 'Only the first listener is subscribed.';
    }
  });

  card.querySelector('[data-emit]').addEventListener('click', () => {
    write('Event sent: ' + example.event + '("' + example.value + '")');
    emitter.emit(example.event, example.value);
  });

  card.querySelector('[data-reset]').addEventListener('click', reset);
  reset();
}

for (const card of document.querySelectorAll('[data-example]')) {
  setupExample(card, examples[card.dataset.example]);
}
