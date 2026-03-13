import { CategorySpending } from '../types/budget';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { formatCurrency } from '../utils/budget-helpers';
import {
  UtensilsCrossed,
  Car,
  ShoppingBag,
  Film,
  Receipt,
  Heart,
  AlertTriangle,
  CheckCircle2,
  XCircle,
} from 'lucide-react';

interface CategoryCardProps {
  categorySpending: CategorySpending;
}

const iconMap: Record<string, any> = {
  UtensilsCrossed,
  Car,
  ShoppingBag,
  Film,
  Receipt,
  Heart,
};

export function CategoryCard({ categorySpending }: CategoryCardProps) {
  const { category, spent, percentage, alertLevel } = categorySpending;
  const Icon = iconMap[category.icon] || Receipt;

  const remaining = Math.max(0, category.budget - spent);
  const isOverBudget = spent > category.budget;

  const alertConfig = {
    safe: {
      icon: CheckCircle2,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      badgeVariant: 'default' as const,
      badgeText: 'On Track',
    },
    warning: {
      icon: AlertTriangle,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-200',
      badgeVariant: 'secondary' as const,
      badgeText: 'Warning',
    },
    danger: {
      icon: XCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      badgeVariant: 'destructive' as const,
      badgeText: 'Over Budget',
    },
  };

  const config = alertConfig[alertLevel];
  const AlertIcon = config.icon;

  return (
    <Card className={`border-2 ${config.borderColor} ${config.bgColor}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div
              className="p-2 rounded-lg"
              style={{ backgroundColor: `${category.color}20` }}
            >
              <Icon className="w-5 h-5" style={{ color: category.color }} />
            </div>
            <div>
              <CardTitle className="text-lg">{category.name}</CardTitle>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant={config.badgeVariant} className="text-xs">
                  {config.badgeText}
                </Badge>
                <AlertIcon className={`w-4 h-4 ${config.color}`} />
              </div>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Spent</span>
            <span className={isOverBudget ? 'text-red-600' : ''}>
              {formatCurrency(spent)}
            </span>
          </div>
          <Progress
            value={Math.min(percentage, 100)}
            className="h-2"
            style={
              {
                '--progress-background': category.color,
              } as React.CSSProperties
            }
          />
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Budget</span>
            <span>{formatCurrency(category.budget)}</span>
          </div>
        </div>

        <div className="pt-2 border-t">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">
              {isOverBudget ? 'Over by' : 'Remaining'}
            </span>
            <span className={`${isOverBudget ? 'text-red-600' : 'text-green-600'}`}>
              {formatCurrency(Math.abs(remaining))}
            </span>
          </div>
          <div className="flex justify-between items-center mt-1">
            <span className="text-sm text-muted-foreground">Percentage</span>
            <span className={`${percentage >= 100 ? 'text-red-600' : ''}`}>
              {percentage.toFixed(1)}%
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
