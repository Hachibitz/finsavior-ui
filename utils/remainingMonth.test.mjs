import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { remainingMonth } from './remainingMonth.ts';

test('subtracts payments per card and excludes paid expenses without offsetting other cards', () => {
  const bills = [{ amount: 100, isPaid: false }, { amount: 50, isPaid: true }];
  const expenses = [{ amount: 200, cardId: '1' }, { amount: 80, cardId: '2' }];
  const payments = [{ amount: 250, cardId: '1' }, { amount: 30, cardId: '2' }];
  assert.equal(remainingMonth(bills, expenses, payments), 150);
});

test('does not subtract payments without a matching card', () => {
  assert.equal(remainingMonth([], [{ amount: 100, cardId: '1' }], [{ amount: 50, cardId: '' }]), 100);
});
