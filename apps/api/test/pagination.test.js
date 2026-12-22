import test from 'node:test';
import assert from 'node:assert/strict';
import { parsePagination, toPage } from '../src/utils/pagination.js';

test('parsePagination uses safe defaults', () => {
  assert.deepEqual(parsePagination({}), { page: 1, limit: 10, skip: 0 });
});

test('parsePagination clamps invalid and excessive values', () => {
  assert.deepEqual(parsePagination({ page: '-3', limit: '1000' }), { page: 1, limit: 100, skip: 0 });
});

test('parsePagination calculates offset', () => {
  assert.deepEqual(parsePagination({ page: '3', limit: '20' }), { page: 3, limit: 20, skip: 40 });
});

test('toPage returns consistent pagination metadata', () => {
  assert.deepEqual(toPage(['a', 'b'], 21, 2, 10), {
    items: ['a', 'b'], pagination: { page: 2, limit: 10, total: 21, totalPages: 3 }
  });
});
