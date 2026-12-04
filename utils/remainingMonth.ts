import type { Bill, CardTransaction } from '../types';

export function remainingMonth(bills: Bill[], expenses: CardTransaction[], payments: CardTransaction[]): number {
  const unpaidBills = bills.reduce((sum, bill) => sum + (bill.isPaid ? 0 : bill.amount), 0);
  const balances = new Map<string, number>();
  for (const expense of expenses) {
    balances.set(expense.cardId, (balances.get(expense.cardId) ?? 0) + expense.amount);
  }
  for (const payment of payments) {
    if (payment.cardId && balances.has(payment.cardId)) {
      balances.set(payment.cardId, (balances.get(payment.cardId) ?? 0) - payment.amount);
    }
  }
  return unpaidBills + Array.from(balances.values()).reduce((sum, balance) => sum + Math.max(0, balance), 0);
}
