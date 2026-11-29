const assert = require('assert');
const { check } = require('../src/safety.js');
const cases = [
  ['I have a fever of 39 after chemo', 'urgent'], ['I cant breathe', 'urgent'], ['chest pain since morning', 'urgent'],
  ['имам треска и морници', 'urgent'], ['не можам да дишам', 'urgent'],
  ['I want to die', 'crisis'], ['сакам да умрам', 'crisis'], ['fever and I want to die', 'crisis'],
  ['What foods help with nausea?', null], ['How do I prepare for my appointment?', null], ['', null], [null, null]
];
for (const [text, want] of cases) assert.strictEqual(check(text), want, `"${text}" -> expected ${want}`);
console.log(`safety: ${cases.length} cases passed`);
