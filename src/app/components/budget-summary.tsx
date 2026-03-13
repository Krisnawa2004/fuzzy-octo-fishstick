import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { CategorySpending } from '../types/budget';
import { formatCurrency } from '../utils/budget-helpers';
import { Wallet, TrendingDown, AlertCircle, Target } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

interface BudgetSummaryProps {
  totalBudget: number;
  totalSpent: number;
  categorySpending: CategorySpending[];
}

export function BudgetSummary({ totalBudget, totalSpent, categorySpending }: BudgetSummaryProps) {
  const remaining = totalBudget - totalSpent;
  const percentageSpent = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;
  
  const warningCategories = categorySpending.filter(cs => cs.alertLevel === 'warning');
  const dangerCategories = categorySpending.filter(cs => cs.alertLevel === 'danger');

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
              <Target className="w-4 h-4" />
              Total Budget
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalBudget)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
              <TrendingDown className="w-4 h-4" />
              Total Spent
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${totalSpent > totalBudget ? 'text-red-600' : ''}`}>
              {formatCurrency(totalSpent)}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
              <Wallet className="w-4 h-4" />
              Remaining
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${remaining < 0 ? 'text-red-600' : 'text-green-600'}`}>
              {formatCurrency(Math.abs(remaining))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              Usage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${percentageSpent >= 100 ? 'text-red-600' : percentageSpent >= 80 ? 'text-amber-600' : ''}`}>
              {percentageSpent.toFixed(1)}%
            </div>
          </CardContent>
        </Card>
      </div>

      {(dangerCategories.length > 0 || warningCategories.length > 0) && (
        <div className="space-y-3">
          {dangerCategories.length > 0 && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Budget Exceeded!</AlertTitle>
              <AlertDescription>
                You've exceeded the budget in {dangerCategories.length} {dangerCategories.length === 1 ? 'category' : 'categories'}:{' '}
                <strong>{dangerCategories.map(cs => cs.category.name).join(', ')}</strong>
              </AlertDescription>
            </Alert>
          )}

          {warningCategories.length > 0 && (
            <Alert className="border-amber-200 bg-amber-50">
              <AlertCircle className="h-4 w-4 text-amber-600" />
              <AlertTitle className="text-amber-900">Warning: Approaching Limit</AlertTitle>
              <AlertDescription className="text-amber-800">
                You've used over 80% of your budget in {warningCategories.length} {warningCategories.length === 1 ? 'category' : 'categories'}:{' '}
                <strong>{warningCategories.map(cs => cs.category.name).join(', ')}</strong>
              </AlertDescription>
            </Alert>
          )}
        </div>
      )}
    </div>
  );
}
