import promiseAll from '../../../src/promises/promiseAll/promiseAll.js';

const delayed = (value, ms) => new Promise((resolve) => setTimeout(() => resolve(value), ms));

const dashboard = await promiseAll([
  delayed({ name: 'Ada' }, 300),
  delayed(['Welcome'], 100),
  delayed(['javascript'], 200),
]);

console.log(dashboard); // [{ name: 'Ada' }, ['Welcome'], ['javascript']]
