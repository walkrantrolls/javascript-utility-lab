import {
  isArray, isBoolean, isFunction, isNull, isNumber, isObject, isPlainObject,
  isString, isSymbol, isUndefined,
} from '../../src/types/typeChecks/typeChecks.js';

const values = {
  true: true,
  false: false,
  number: 42,
  nan: NaN,
  null: null,
  undefined,
  string: 'hello',
  symbol: Symbol('id'),
  bigint: 42n,
  array: [1, 2],
  object: { name: 'Ada' },
  nullPrototype: Object.create(null),
  function: function example() {},
  date: new Date('2025-01-01T00:00:00Z'),
  boxed: new String('hello'),
};
const checks = {
  isBoolean, isNumber, isNull, isString, isSymbol, isUndefined,
  isArray, isFunction, isObject, isPlainObject,
};
const picker = document.querySelector('#value-picker');
const custom = document.querySelector('#custom-value');
const customWrap = document.querySelector('#custom-wrap');
const results = document.querySelector('#results');

function displayValue(value) {
  if (typeof value === 'string') return JSON.stringify(value);
  if (typeof value === 'bigint') return `${value}n`;
  if (value instanceof String) return `new String(${JSON.stringify(String(value))})`;
  if (value instanceof Date) return `new Date('${value.toISOString()}')`;
  if (typeof value === 'object' && value !== null) {
    if (Object.getPrototypeOf(value) === null) return 'Object.create(null)';
    return JSON.stringify(value);
  }
  return String(value);
}

function render() {
  const isCustom = picker.value === 'custom';
  customWrap.hidden = !isCustom;
  const value = isCustom ? custom.value : values[picker.value];
  document.querySelector('#value-display').textContent = displayValue(value);
  document.querySelector('#typeof-display').textContent = typeof value;
  results.replaceChildren();
  for (const [name, check] of Object.entries(checks)) {
    const row = document.createElement('div');
    const label = document.createElement('code');
    const result = document.createElement('strong');
    const matches = check(value);
    label.textContent = `${name}(value)`;
    result.textContent = String(matches);
    result.className = matches ? 'match' : 'no-match';
    row.append(label, result);
    results.append(row);
  }
}

picker.addEventListener('change', render);
custom.addEventListener('input', render);
render();
