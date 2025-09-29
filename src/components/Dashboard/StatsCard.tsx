import { TrendingUp, TrendingDown, type LucideIcon } from 'lucide-react';
import { formatCurrency, formatNumber } from '../../lib/utils';

interface StatsCardProps {
  title: string;
  value: number;
  change?: number;
  changeType?: 'increase' | 'decrease';
  icon: LucideIcon;
  format?: 'currency' | 'number' | 'percentage';
}

export default function StatsCard({
  title,
  value,
  change,
  changeType,
  icon: Icon,
  format = 'number',
}: StatsCardProps) {
  const formatValue = (val: number) => {
    switch (format) {
      case 'currency':
        return formatCurrency(val);
      case 'percentage':
        return `${val}%`;
      default:
        return formatNumber(val);
    }
  };

  return (
    <div className="stats-card">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm font-medium text-slate-600">{title}</p>
            <div className="w-12 h-12 bg-brand-50 rounded-lg flex items-center justify-center">
              <Icon className="w-5 h-5 text-brand-600" />
            </div>
          </div>
          
          <div className="space-y-3">
            <p className="text-3xl font-bold text-slate-900">
              {formatValue(value)}
            </p>
            
            {change !== undefined && (
              <div className="flex items-center space-x-2">
                <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
                  changeType === 'increase'
                    ? 'bg-success-50 text-success-700'
                    : 'bg-error-50 text-error-700'
                }`}>
                  {changeType === 'increase' ? (
                    <TrendingUp className="w-3 h-3" />
                  ) : (
                    <TrendingDown className="w-3 h-3" />
                  )}
                  <span>{Math.abs(change)}%</span>
                </div>
                <span className="text-xs text-slate-500">vs last month</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}