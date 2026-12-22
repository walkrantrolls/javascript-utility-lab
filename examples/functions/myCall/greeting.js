import '../../../src/functions/myCall/myCall.js';

function greet(prefix, punctuation) {
  return prefix + ' ' + this.name + punctuation;
}

console.log(greet.myCall({ name: 'Ada' }, 'Hello', '!'));
console.log(greet.myCall({ name: 'Ben' }, 'Hi', '.'));
