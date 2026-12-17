import { isArray, isNull, isNumber, isPlainObject, isString } from '../../../src/types/typeChecks/typeChecks.js';

function describeInput(value) {
  if (isNull(value)) return 'No value supplied';
  if (isNumber(value)) return 'Numeric input';
  if (isString(value)) return 'Text input';
  if (isArray(value)) return 'List of values';
  if (isPlainObject(value)) return 'Record of fields';
  return 'Unsupported input';
}

console.log(describeInput(42)); // Numeric input
console.log(describeInput('42')); // Text input
console.log(describeInput(null)); // No value supplied
console.log(describeInput([1, 2])); // List of values
console.log(describeInput({ name: 'Ada' })); // Record of fields
