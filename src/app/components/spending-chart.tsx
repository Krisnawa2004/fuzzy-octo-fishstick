import { CategorySpending } from '../types/budget';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { formatCurrency } from '../utils/budget-helpers';
import { TrendingUp } from 'lucide-react';

interface SpendingChartProps {
  categorySpending: CategorySpending[];
}

export function SpendingChart({ categorySpending }: SpendingChartProps) {
  const chartData = categorySpending.map(cs => ({
    name: cs.category.name,
    budget: cs.category.budget,
    spent: cs.spent,
    color: cs.category.color,
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border rounded-lg shadow-lg p-3">
          <p className="font-semibold mb-2">{payload[0].payload.name}</p>
          <p className="text-sm">
            <span className="text-muted-foreground">Budget: </span>
            <span className="font-semibold">{formatCurrency(payload[0].payload.budget)}</span>
          </p>
          <p className="text-sm">
            <span className="text-muted-foreground">Spent: </span>
            <span className="font-semibold">{formatCurrency(payload[0].payload.spent)}</span>
          </p>
          <p className="text-sm">
            <span className="text-muted-foreground">Remaining: </span>
            <span className={payload[0].payload.spent > payload[0].payload.budget ? 'text-red-600' : 'text-green-600'}>
              {formatCurrency(payload[0].payload.budget - payload[0].payload.spent)}
            </span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          Spending Overview
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 12 }}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar dataKey="budget" fill="#94a3b8" name="Budget" />
            <Bar dataKey="spent" name="Spent">
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
