import { useState } from 'react';
import { Category } from '../types/budget';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Settings, Save } from 'lucide-react';
import { formatCurrency } from '../utils/budget-helpers';

interface BudgetSettingsProps {
  categories: Category[];
  onUpdateCategories: (categories: Category[]) => void;
}

export function BudgetSettings({ categories, onUpdateCategories }: BudgetSettingsProps) {
  const [budgets, setBudgets] = useState<Record<string, string>>(
    categories.reduce((acc, cat) => ({ ...acc, [cat.id]: cat.budget.toString() }), {})
  );

  const handleBudgetChange = (categoryId: string, value: string) => {
    setBudgets(prev => ({ ...prev, [categoryId]: value }));
  };

  const handleSave = () => {
    const updatedCategories = categories.map(cat => ({
      ...cat,
      budget: parseFloat(budgets[cat.id]) || 0,
    }));
    onUpdateCategories(updatedCategories);
  };

  const totalBudget = Object.values(budgets).reduce(
    (sum, val) => sum + (parseFloat(val) || 0),
    0
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="w-5 h-5" />
          Budget Settings
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-4">
          {categories.map(category => (
            <div key={category.id} className="space-y-2">
              <Label htmlFor={`budget-${category.id}`} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
                {category.name}
              </Label>
              <Input
                id={`budget-${category.id}`}
                type="number"
                step="0.01"
                value={budgets[category.id]}
                onChange={(e) => handleBudgetChange(category.id, e.target.value)}
                placeholder="0.00"
              />
            </div>
          ))}
        </div>

        <div className="pt-4 border-t">
          <div className="flex justify-between items-center mb-4">
            <span className="font-semibold">Total Monthly Budget:</span>
            <span className="text-xl font-bold">{formatCurrency(totalBudget)}</span>
          </div>
          <Button onClick={handleSave} className="w-full">
            <Save className="w-4 h-4 mr-2" />
            Save Budget Settings
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
