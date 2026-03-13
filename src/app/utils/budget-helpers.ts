import { Category, Expense, CategorySpending } from '../types/budget';

export function calculateCategorySpending(
  categories: Category[],
  expenses: Expense[]
): CategorySpending[] {
  return categories.map(category => {
    const spent = expenses
      .filter(expense => expense.categoryId === category.id)
      .reduce((sum, expense) => sum + expense.amount, 0);

    const percentage = category.budget > 0 ? (spent / category.budget) * 100 : 0;

    let alertLevel: 'safe' | 'warning' | 'danger' = 'safe';
    if (percentage >= 100) {
      alertLevel = 'danger';
    } else if (percentage >= 80) {
      alertLevel = 'warning';
    }

    return {
      category,
      spent,
      percentage,
      alertLevel,
    };
  });
}

export function getTotalBudget(categories: Category[]): number {
  return categories.reduce((sum, cat) => sum + cat.budget, 0);
}

export function getTotalSpent(expenses: Expense[]): number {
  return expenses.reduce((sum, expense) => sum + expense.amount, 0);
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export const DEFAULT_CATEGORIES: Category[] = [
  { id: '1', name: 'Food & Dining', color: '#ef4444', icon: 'UtensilsCrossed', budget: 500 },
  { id: '2', name: 'Transportation', color: '#3b82f6', icon: 'Car', budget: 300 },
  { id: '3', name: 'Shopping', color: '#8b5cf6', icon: 'ShoppingBag', budget: 400 },
  { id: '4', name: 'Entertainment', color: '#ec4899', icon: 'Film', budget: 200 },
  { id: '5', name: 'Bills & Utilities', color: '#f59e0b', icon: 'Receipt', budget: 600 },
  { id: '6', name: 'Healthcare', color: '#10b981', icon: 'Heart', budget: 250 },
];
