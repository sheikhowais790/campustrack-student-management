import test from 'node:test';
import assert from 'node:assert/strict';
import { parseDateOnly } from '../src/utils/dateOnly.js';

test('parseDateOnly accepts a valid ISO calendar date', () => {
  assert.equal(parseDateOnly('2026-12-22').toISOString(), '2026-12-22T00:00:00.000Z');
});

test('parseDateOnly rejects impossible dates and non-ISO strings', () => {
  assert.equal(parseDateOnly('2026-02-31'), null);
  assert.equal(parseDateOnly('22-12-2026'), null);
  assert.equal(parseDateOnly(''), null);
});
