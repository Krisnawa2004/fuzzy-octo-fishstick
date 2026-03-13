export interface Category {
  id: string;
  name: string;
  color: string;
  icon: string;
  budget: number;
}

export interface Expense {
  id: string;
  categoryId: string;
  amount: number;
  description: string;
  date: string;
}

export interface CategorySpending {
  category: Category;
  spent: number;
  percentage: number;
  alertLevel: 'safe' | 'warning' | 'danger';
}
