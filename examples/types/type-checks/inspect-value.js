import { isNull, isNumber, isString } from '../../../src/types/typeChecks/typeChecks.js';

function describeInput(value) {
  if (isNull(value)) return 'No value supplied';
  if (isNumber(value)) return 'Numeric input';
  if (isString(value)) return 'Text input';
  return 'Unsupported input';
}

console.log(describeInput(42)); // Numeric input
console.log(describeInput('42')); // Text input
console.log(describeInput(null)); // No value supplied
