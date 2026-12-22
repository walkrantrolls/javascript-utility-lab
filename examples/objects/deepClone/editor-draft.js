import deepClone from '../../../src/objects/deepClone/deepClone.js';

const saved = { profile: { name: 'Rae' }, settings: { email: true }, tags: ['news'] };
const draft = deepClone(saved);
draft.settings.email = false;
draft.tags.push('updates');

console.log('Saved:', saved);
console.log('Draft:', draft);
